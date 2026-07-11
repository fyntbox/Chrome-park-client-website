"use client";

import { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Card from "@/components/ui/Card";
import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";
import Button from "@/components/ui/Button";
import Dropdown from "@/components/ui/Dropdown";
import FadeUp from "@/components/animations/FadeUp";
import { Mail, Phone, MapPin, Clock, CheckCircle2 } from "lucide-react";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().min(10, "Phone number must be at least 10 digits"),
  program: z.string().min(1, "Please select a program"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export default function ContactPage() {
  const [isSuccess, setIsSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      program: "",
      message: "",
    },
  });

  const onSubmit = async (data: ContactFormValues) => {
    // Mocking API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    console.log("Form Submitted:", data);
    setIsSuccess(true);
    reset();
  };

  return (
    <div className="space-y-16">
      {/* Page Header */}
      <section className="bg-gradient-to-b from-[#0b3c5d]/5 to-transparent py-16">
        <Container className="text-center space-y-4">
          <FadeUp>
            <h1 className="text-4xl md:text-5xl font-extrabold text-primary-text">
              Contact Us
            </h1>
          </FadeUp>
          <FadeUp delay={0.1}>
            <p className="text-base md:text-lg text-secondary-text max-w-2xl mx-auto leading-relaxed">
              Have questions about registration, scheduling, or collaborations? Send us a message or visit our lab space.
            </p>
          </FadeUp>
        </Container>
      </section>

      {/* Main Grid: Info + Form */}
      <section className="pb-24">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Column: Contact details & Map */}
            <div className="lg:col-span-5 space-y-8 text-left">
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-primary-text">Get in Touch</h2>
                <p className="text-sm text-secondary-text leading-relaxed">
                  Our laboratories are open for visits during working hours. Please feel free to call or write to us for any information.
                </p>
              </div>

              {/* Info Items */}
              <div className="space-y-4 text-sm text-secondary-text">
                <Card hoverable={false} className="flex gap-4 p-5 bg-white border border-border-custom ">
                  <MapPin className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-primary-text mb-1">Our Location</h4>
                    <p className="leading-relaxed">Chromopark Research Centre, Science Park Avenue, India</p>
                  </div>
                </Card>

                <Card hoverable={false} className="flex gap-4 p-5 bg-white border border-border-custom ">
                  <Phone className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-primary-text mb-1">Call Us</h4>
                    <p className="leading-relaxed">+91 98765 43210</p>
                  </div>
                </Card>

                <Card hoverable={false} className="flex gap-4 p-5 bg-white border border-border-custom ">
                  <Mail className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-primary-text mb-1">Email</h4>
                    <p className="leading-relaxed">info@chromopark.org</p>
                  </div>
                </Card>

                <Card hoverable={false} className="flex gap-4 p-5 bg-white border border-border-custom ">
                  <Clock className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-primary-text mb-1">Working Hours</h4>
                    <p className="leading-relaxed">Monday – Saturday: 9:00 AM – 5:30 PM</p>
                    <p className="leading-relaxed">Sunday: Closed</p>
                  </div>
                </Card>
              </div>

              {/* Google Maps Embed Mockup (Stylized representation) */}
              <div className="w-full h-64 rounded-md overflow-hidden border border-border-custom  relative">
                <iframe
                  title="Chromopark Map"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3151.835434509374!2d144.9537353153403!3d-37.81627977975171!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ad65d4c2b349649%3A0xb6899234e561db11!2sMelbourne%20VIC%2C%20Australia!5e0!3m2!1sen!2sin!4v1625482312015!5m2!1sen!2sin"
                  className="w-full h-full border-0"
                  allowFullScreen
                  loading="lazy"
                />
              </div>
            </div>

            {/* Right Column: Contact Form */}
            <div className="lg:col-span-7 bg-white p-8 rounded-md border border-border-custom  text-left">
              {isSuccess ? (
                <div className="py-16 text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-accent/15 text-accent flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <h3 className="text-2xl font-bold text-primary-text">Inquiry Submitted!</h3>
                  <p className="text-sm text-secondary-text max-w-sm mx-auto leading-relaxed">
                    Thank you for reaching out. A scientific coordinator will contact you via email or phone within 24 hours.
                  </p>
                  <div className="pt-4">
                    <Button onClick={() => setIsSuccess(false)} variant="outline" size="sm">
                      Send Another Message
                    </Button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                  <h2 className="text-2xl font-bold text-primary-text mb-4">Send us a Message</h2>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <Input
                      label="Full Name"
                      placeholder="John Doe"
                      error={errors.name?.message}
                      {...register("name")}
                    />
                    <Input
                      label="Email Address"
                      placeholder="john@example.com"
                      error={errors.email?.message}
                      {...register("email")}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <Input
                      label="Phone Number"
                      placeholder="+91 98765 43210"
                      error={errors.phone?.message}
                      {...register("phone")}
                    />
                    <Controller
                      name="program"
                      control={control}
                      render={({ field }) => (
                        <Dropdown
                          label="Select Program of Interest"
                          options={[
                            { value: "internship", label: "Scientific Internship" },
                            { value: "project", label: "Academic Research Project" },
                            { value: "training", label: "Instrumentation Training" },
                            { value: "workshop", label: "Skill Workshop" },
                            { value: "other", label: "General Inquiry" },
                          ]}
                          value={field.value}
                          onChange={field.onChange}
                          error={errors.program?.message}
                        />
                      )}
                    />
                  </div>

                  <Textarea
                    label="Your Message"
                    placeholder="Describe your research project goals, desired scheduling times, or questions here..."
                    error={errors.message?.message}
                    {...register("message")}
                  />

                  <div>
                    <Button type="submit" variant="secondary" size="lg" className="w-full" disabled={isSubmitting} sweep>
                      {isSubmitting ? "Submitting Inquiry..." : "Submit Inquiry"}
                    </Button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
