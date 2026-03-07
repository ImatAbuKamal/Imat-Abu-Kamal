
"use client";

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { suggestRegistrationFormContent } from '@/ai/flows/registration-form-content-suggestion';
import { submitRegistration, updatePaymentStatus } from '@/lib/api';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage, FormDescription } from '@/components/ui/form';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Sparkles, Loader2, Upload, CreditCard } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const formSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email"),
  phone: z.string().regex(/^\+[1-9]\d{0,2}[\s-]?\(?\d{1,4}\)?[\s-]?\d{1,4}[\s-]?\d{1,4}[\s-]?\d{1,9}$/, "Must start with country code (e.g. +62)"),
  subject: z.string().min(5, "Please provide a subject"),
  message: z.string().min(10, "Please provide a more detailed message"),
  amount: z.coerce.number().min(10000, "Minimum amount is 10,000"),
  photo: z.string().optional(),
  originalFileName: z.string().optional(),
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
      originalFileName: "",
    }
  });

  const handleSuggest = async () => {
    const purpose = "Joining NexFolio community and workshop";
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
        title: "AI Suggestions Applied",
        description: "We've refined your form content for a better impression.",
      });
    } catch (err) {
      toast({
        variant: "destructive",
        title: "AI Assistant Busy",
        description: "Could not generate suggestions right now.",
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
        form.setValue('originalFileName', file.name);
      };
      reader.readAsDataURL(file);
    }
  };

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    setIsSubmitting(true);
    try {
      const response = await submitRegistration(values);

      if (response.success && response.snap_token) {
        // @ts-ignore
        if (window.snap) {
          // @ts-ignore
          window.snap.pay(response.snap_token, {
            onSuccess: async function(result: any) {
              if (response.order_id) {
                await updatePaymentStatus(response.order_id, 'success', result);
              }
              toast({ title: "Payment Successful", description: "Your registration is confirmed!" });
              onClose?.();
            },
            onPending: async function(result: any) {
              if (response.order_id) {
                await updatePaymentStatus(response.order_id, 'pending', result);
              }
              toast({ title: "Payment Pending", description: "Please complete your payment." });
            },
            onError: async function(result: any) {
              if (response.order_id) {
                await updatePaymentStatus(response.order_id, 'failed', result);
              }
              toast({ variant: "destructive", title: "Payment Failed", description: "Please try again." });
            }
          });
        }
      } else {
        throw new Error(response.message || "Unknown error");
      }
    } catch (err: any) {
      toast({
        variant: "destructive",
        title: "Registration Failed",
        description: err.message || "An unexpected error occurred.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card className="border-none shadow-none overflow-hidden bg-white relative">
      <CardHeader className="bg-primary text-primary-foreground p-8 md:p-12 text-center relative">
        <CardTitle className="text-3xl md:text-4xl mb-4 font-headline">Join Our Community</CardTitle>
        <CardDescription className="text-primary-foreground/80 text-lg">
          Register today to access exclusive resources and connect with top-tier professionals.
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
                    <FormLabel>Full Name</FormLabel>
                    <FormControl>
                      <Input placeholder="John Doe" {...field} className="bg-background/50 h-12" />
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
                    <FormLabel>Email Address</FormLabel>
                    <FormControl>
                      <Input type="email" placeholder="john@example.com" {...field} className="bg-background/50 h-12" />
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
                    <FormLabel>Phone Number</FormLabel>
                    <FormControl>
                      <Input placeholder="+62 812..." {...field} className="bg-background/50 h-12" />
                    </FormControl>
                    <FormDescription>Include country code (e.g., +62)</FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="amount"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Registration Fee (IDR)</FormLabel>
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
                <FormLabel>Message Details</FormLabel>
                <Button 
                  type="button" 
                  variant="outline" 
                  size="sm" 
                  onClick={handleSuggest}
                  disabled={isSuggesting}
                  className="text-primary border-primary/20 hover:bg-primary/5 gap-2"
                >
                  {isSuggesting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4 text-secondary" />}
                  Use AI Assistant
                </Button>
              </div>
              
              <FormField
                control={form.control}
                name="subject"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <Input placeholder="Subject of registration" {...field} className="bg-background/50 h-12" />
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
                        placeholder="Tell us why you'd like to join..." 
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
              <FormLabel>Profile Photo (Optional)</FormLabel>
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
                  <p className="font-medium text-foreground">Upload a professional photo</p>
                  <p>JPG or PNG, max 5MB.</p>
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
                    Processing...
                  </>
                ) : (
                  "Complete Registration & Pay"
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
                  Close
                </Button>
              )}
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
