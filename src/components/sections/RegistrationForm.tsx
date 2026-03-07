
"use client";

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { suggestRegistrationFormContent } from '@/ai/flows/registration-form-content-suggestion';
import { submitRegistration } from '@/lib/api';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage, FormDescription } from '@/components/ui/form';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Sparkles, Loader2, Upload, CreditCard } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const formSchema = z.object({
  name: z.string().min(2, "Nama wajib diisi"),
  email: z.string().email("Format email tidak valid"),
  phone: z.string().regex(/^\+[1-9]\d{0,2}[\s-]?\(?\d{1,4}\)?[\s-]?\d{1,4}[\s-]?\d{1,4}[\s-]?\d{1,9}$/, "Harus diawali kode negara (contoh: +62)"),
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
  const [isSuggesting, setIsSuggesting] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
      amount: 50000,
      photoName: "",
    }
  });

  const handleSuggest = async () => {
    const purpose = "Pendaftaran komunitas NexFolio dan workshop";
    const { name, email, phone, subject, message } = form.getValues();
    
    setIsSuggesting(true);
    try {
      const suggestions = await suggestRegistrationFormContent({
        registrationPurpose: purpose,
        userName: name,
        userEmail: email,
        userPhone: phone,
        currentSubject: subject,
        currentMessage: message,
      });
      
      form.setValue('subject', suggestions.suggestedSubject);
      form.setValue('message', suggestions.suggestedMessage);
      toast({
        title: "Saran AI Diterapkan",
        description: "Isi form Anda telah disempurnakan oleh asisten AI.",
      });
    } catch (err) {
      toast({
        variant: "destructive",
        title: "Asisten AI Sibuk",
        description: "Gagal membuat saran saat ini.",
      });
    } finally {
      setIsSuggesting(false);
    }
  };

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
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
    setIsSubmitting(true);
    try {
      const response = await submitRegistration(values);

      if (response.success && response.snap_token) {
        const snap = (window as any).snap;
        if (snap) {
          snap.pay(response.snap_token, {
            onSuccess: function(result: any) {
              toast({ title: "Pembayaran Berhasil", description: "Status pendaftaran Anda akan segera diperbarui!" });
              onClose?.();
            },
            onPending: function(result: any) {
              toast({ title: "Pembayaran Tertunda", description: "Silakan selesaikan pembayaran sesuai instruksi." });
            },
            onError: function(result: any) {
              toast({ variant: "destructive", title: "Pembayaran Gagal", description: "Transaksi tidak dapat dilanjutkan." });
            },
            onClose: function() {
              toast({ description: "Popup pembayaran ditutup." });
            }
          });
        } else {
          toast({
            variant: "destructive",
            title: "Snap Script Belum Siap",
            description: "Gagal memuat sistem pembayaran Midtrans. Harap muat ulang halaman.",
          });
        }
      } else {
        throw new Error(response.message || "Gagal mendapatkan token pembayaran dari server");
      }
    } catch (err: any) {
      toast({
        variant: "destructive",
        title: "Pendaftaran Gagal",
        description: err.message || "Terjadi kesalahan yang tidak terduga.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card className="border-none shadow-none overflow-hidden bg-white relative">
      <CardHeader className="bg-primary text-primary-foreground p-8 md:p-12 text-center relative">
        <CardTitle className="text-3xl md:text-4xl mb-4 font-headline">Bergabung dengan Kami</CardTitle>
        <CardDescription className="text-primary-foreground/80 text-lg">
          Daftar sekarang untuk mendapatkan akses eksklusif dan terhubung dengan para profesional.
        </CardDescription>
      </CardHeader>
      <CardContent className="p-8 md:p-12">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Nama Lengkap</FormLabel>
                    <FormControl>
                      <Input placeholder="Nama Anda" {...field} className="bg-background/50 h-12" />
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
                      <Input type="email" placeholder="email@contoh.com" {...field} className="bg-background/50 h-12" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <FormField
                control={form.control}
                name="phone"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Nomor WhatsApp</FormLabel>
                    <FormControl>
                      <Input placeholder="+62 812..." {...field} className="bg-background/50 h-12" />
                    </FormControl>
                    <FormDescription>Gunakan kode negara (misal: +62)</FormDescription>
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
                        <Input type="number" {...field} className="pl-10 bg-background/50 h-12" />
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <FormLabel>Pesan & Detail</FormLabel>
                <Button 
                  type="button" 
                  variant="outline" 
                  size="sm" 
                  onClick={handleSuggest}
                  disabled={isSuggesting}
                  className="text-primary border-primary/20 hover:bg-primary/5 gap-2"
                >
                  {isSuggesting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4 text-secondary" />}
                  Gunakan AI
                </Button>
              </div>
              
              <FormField
                control={form.control}
                name="subject"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <Input placeholder="Subjek pendaftaran" {...field} className="bg-background/50 h-12" />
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
                        placeholder="Alasan Anda bergabung..." 
                        className="min-h-[120px] bg-background/50" 
                        {...field} 
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="space-y-4">
              <FormLabel>Foto Profil (Opsional)</FormLabel>
              <div className="flex items-center gap-6">
                <div className="relative w-24 h-24 rounded-full bg-muted border-2 border-dashed border-muted-foreground/30 flex items-center justify-center overflow-hidden shrink-0">
                  {photoPreview ? (
                    <img src={photoPreview} alt="Preview" className="w-full h-full object-cover" />
                  ) : (
                    <Upload className="w-8 h-8 text-muted-foreground/30" />
                  )}
                  <input 
                    type="file" 
                    accept="image/*" 
                    onChange={onFileChange} 
                    className="absolute inset-0 opacity-0 cursor-pointer" 
                  />
                </div>
                <div className="text-sm text-muted-foreground">
                  <p className="font-medium text-foreground">Unggah foto profesional</p>
                  <p>JPG atau PNG, maks 5MB.</p>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-4 pt-4">
              <Button 
                type="submit" 
                className="w-full bg-primary hover:bg-primary/90 text-lg h-14 rounded-xl shadow-lg shadow-primary/20 font-bold"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Memproses...
                  </>
                ) : (
                  "Selesaikan & Bayar Sekarang"
                )}
              </Button>
              
              {onClose && (
                <Button 
                  type="button"
                  variant="outline" 
                  className="w-full text-muted-foreground hover:text-foreground h-14 rounded-xl border-dashed border-2"
                  onClick={onClose}
                  disabled={isSubmitting}
                >
                  Tutup
                </Button>
              )}
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
