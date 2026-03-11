
"use client";

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { submitRegistration } from '@/lib/api';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage, FormDescription } from '@/components/ui/form';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Loader2, Upload, CreditCard } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const formSchema = z.object({
  name: z.string().min(2, "Nama wajib diisi"),
  email: z.string().email("Format email tidak valid"),
  phone: z.string().min(10, "Nomor telepon minimal 10 digit").refine((val) => val.startsWith("+"), {
    message: "Harus diawali kode negara (contoh: +62)",
  }),
  subject: z.string().min(5, "Tuliskan subjek pendaftaran"),
  message: z.string().min(10, "Berikan pesan yang lebih detail"),
  amount: z.coerce.number().min(10000, "Minimal pembayaran adalah 10,000"),
  photo: z.string().optional(),
  photoName: z.string().optional(),
});

interface RegistrationFormProps {
  onClose?: () => void;
}

export default function RegistrationForm({ onClose }: RegistrationFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "+62",
      subject: "",
      message: "",
      amount: 50000,
      photoName: "",
    }
  });

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        toast({
          variant: "destructive",
          title: "File Terlalu Besar",
          description: "Maksimal ukuran foto adalah 5MB.",
        });
        return;
      }

      const reader = new FileReader();
      reader.onloadend = () => {
        const base64 = reader.result as string;
        setPhotoPreview(base64);
        form.setValue('photo', base64);
        form.setValue('photoName', file.name);
      };
      reader.readAsDataURL(file);
    }
  };

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    console.log("🚀 Memulai proses pendaftaran...", values);
    setIsSubmitting(true);
    
    try {
      const response = await submitRegistration(values);
      console.log("📥 Respon Backend:", response);

      if (response.success && response.snap_token) {
        const snap = (window as any).snap;
        if (snap) {
          console.log("💳 Membuka Midtrans Snap...");
          snap.pay(response.snap_token, {
            onSuccess: function(result: any) {
              console.log("✅ Pembayaran Berhasil:", result);
              toast({ title: "Pembayaran Berhasil", description: "Pendaftaran Anda telah sukses dan tersinkron." });
              onClose?.();
            },
            onPending: function(result: any) {
              console.log("⏳ Pembayaran Tertunda:", result);
              toast({ title: "Menunggu Pembayaran", description: "Silakan selesaikan pembayaran sesuai instruksi." });
              onClose?.();
            },
            onError: function(result: any) {
              console.error("❌ Pembayaran Gagal:", result);
              toast({ variant: "destructive", title: "Pembayaran Gagal", description: "Transaksi dibatalkan atau gagal." });
              setIsSubmitting(false);
            },
            onClose: function() {
              console.log("🚪 Popup Snap ditutup.");
              setIsSubmitting(false);
            }
          });
        } else {
          throw new Error("Layanan pembayaran (Snap.js) belum siap. Silakan muat ulang halaman.");
        }
      } else {
        throw new Error(response.message || "Gagal mendapatkan akses pembayaran dari server.");
      }
    } catch (err: any) {
      console.error("🔥 Error saat submit:", err);
      toast({
        variant: "destructive",
        title: "Gagal Mengirim Form",
        description: err.message || "Terjadi gangguan koneksi ke server.",
      });
      setIsSubmitting(false);
    }
  };

  return (
    <Card className="border-none shadow-none overflow-hidden bg-white relative">
      <CardHeader className="bg-primary text-primary-foreground p-8 md:p-10 text-center relative">
        <CardTitle className="text-2xl md:text-3xl mb-2 font-headline">Bergabung dengan Kami</CardTitle>
        <CardDescription className="text-primary-foreground/80">
          Lengkapi data di bawah untuk mendapatkan akses pembayaran.
        </CardDescription>
      </CardHeader>
      <CardContent className="p-6 md:p-10">
        <Form {...form}>
          <form 
            onSubmit={(e) => {
              console.log("Kirim formulir diklik");
              form.handleSubmit(onSubmit, (errors) => {
                console.error("Validasi gagal:", errors);
                toast({
                  variant: "destructive",
                  title: "Data Tidak Valid",
                  description: "Mohon periksa kembali inputan Anda.",
                });
              })(e);
            }} 
            className="space-y-6"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Nama Lengkap</FormLabel>
                    <FormControl>
                      <Input placeholder="Nama Anda" {...field} className="h-11" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Alamat Email</FormLabel>
                    <FormControl>
                      <Input type="email" placeholder="email@contoh.com" {...field} className="h-11" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormField
                control={form.control}
                name="phone"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Nomor WhatsApp</FormLabel>
                    <FormControl>
                      <Input placeholder="+62 8..." {...field} className="h-11" />
                    </FormControl>
                    <FormDescription className="text-[10px]">Gunakan format kode negara (contoh: +62)</FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="amount"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Biaya Pendaftaran (IDR)</FormLabel>
                    <FormControl>
                      <div className="relative">
                        <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <Input type="number" {...field} className="pl-10 h-11" />
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="space-y-4">
              <FormLabel>Pesan & Detail Pendaftaran</FormLabel>
              <FormField
                control={form.control}
                name="subject"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <Input placeholder="Subjek pendaftaran" {...field} className="h-11" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control}
                name="message"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <Textarea 
                        placeholder="Alasan Anda bergabung atau detail proyek..." 
                        className="min-h-[120px]" 
                        {...field} 
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="space-y-3">
              <FormLabel>Foto Profil (Opsional)</FormLabel>
              <div className="flex items-center gap-4">
                <div className="relative w-16 h-16 rounded-full bg-muted border-2 border-dashed border-muted-foreground/30 flex items-center justify-center overflow-hidden shrink-0">
                  {photoPreview ? (
                    <img src={photoPreview} alt="Preview" className="w-full h-full object-cover" />
                  ) : (
                    <Upload className="w-6 h-6 text-muted-foreground/30" />
                  )}
                  <input 
                    type="file" 
                    accept="image/*" 
                    onChange={onFileChange} 
                    className="absolute inset-0 opacity-0 cursor-pointer" 
                  />
                </div>
                <div className="text-xs text-muted-foreground">
                  <p className="font-medium text-foreground">Klik untuk unggah foto</p>
                  <p>Format JPG/PNG, maksimal 5MB.</p>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-3 pt-4">
              <Button 
                type="submit" 
                className="w-full h-12 text-base font-bold shadow-lg shadow-primary/20"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Menghubungkan Midtrans...
                  </>
                ) : (
                  "Selesaikan & Bayar Sekarang"
                )}
              </Button>
              
              <Button 
                type="button"
                variant="outline" 
                className="w-full h-12 text-muted-foreground border-dashed"
                onClick={onClose}
                disabled={isSubmitting}
              >
                Tutup
              </Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
