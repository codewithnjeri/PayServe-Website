import type { Metadata } from "next";
import Link from "next/link";
import { ProductDetail, ProductPhoto } from "@/components/product-detail";
import { faqs } from "@/lib/site";

export const metadata: Metadata = {
  title: "PayServe Collect: Invoice Reminder Software (SMS, WhatsApp, Email)",
  description: "Payment reminder software that follows up every invoice by SMS, WhatsApp and email, with an M-Pesa Pay now link, and stops when customers pay.",
  alternates: { canonical: "/invoicing/collect" },
};

export default function CollectPage() {
  return (
    <ProductDetail
      path="/invoicing/collect"
      crumb={<><Link href="/invoicing" className="hover:underline">Products</Link> / PayServe Collect</>}
      title={<>Reminders your customers <em className="font-serif italic text-accent-600">actually see.</em></>}
      intro="PayServe Collect follows every invoice by SMS, WhatsApp and email, before, on and after the due date, and makes paying a single tap. You stop chasing; it stops the moment they pay."
      visual={<ProductPhoto src="/images/solutions/ontime-phone.jpg" alt="A PayServe Collect reminder on WhatsApp with a Pay now button, on a phone in a customer's hand" position="object-[center_30%]" />}
      demoHref="/book-demo"
      featuresTitle="Everything Collect does for you"
      stepsTitle="How every invoice gets followed through"
      faqTitle="Questions about reminders"
      features={[
        { title: "SMS, WhatsApp and email", text: "Reminders reach customers on the channels they read, before, on and after every due date." },
        { title: "Friendly first, then firm", text: "The tone moves from a friendly nudge to a firm reminder as an invoice gets later." },
        { title: "Stops when they pay", text: "The moment a payment is matched to the invoice, the reminders stop. No awkward messages to customers who have paid." },
        { title: "One-tap payment", text: "Every reminder carries a Pay now link that opens an M-Pesa prompt on the customer's phone." },
        { title: "Your schedule", text: "Choose when reminders go out and how often, per customer group." },
        { title: "Full reminder history", text: "See every reminder sent, on which channel and when, for every invoice." },
      ]}
      steps={[
        { title: "Before the due date", text: "A friendly reminder goes out a few days before payment is due." },
        { title: "On the due date", text: "A second reminder, with the Pay now link, on the day itself." },
        { title: "If it is late", text: "Firmer follow-ups go out on your schedule until the invoice is paid." },
        { title: "Paid, and it stops", text: "The payment is matched, a receipt is sent, and the reminders stop." },
      ]}
      related={[
        { title: "Invoicing and Billing", text: "Every invoice issued through KRA eTIMS and sent on time.", href: "/invoicing/billing" },
        { title: "Payments and Collections", text: "Let PayServe collect and match payments, so reminders stop on their own.", href: "/invoicing/collections" },
        { title: "Rent Collection", text: "Collect for tenants: rent, service charge and levies.", href: "/real-estate/rent-collection" },
      ]}
      guide={{ href: "/blog/get-paid-on-time-kenya", label: "Read: 7 habits to get paid on time" }}
      faqs={[
        { q: "Which channels do reminders go out on?", a: "SMS, WhatsApp and email. You choose which channels to use for each customer group." },
        { q: "Will customers who have paid still get reminders?", a: "No. Reminders stop as soon as a payment is matched to the invoice." },
        faqs.billManager,
        faqs.collect,
      ]}
      cta={{ title: "Stop chasing. Let PayServe Collect follow up.", text: "Book a demo and we will set up a reminder schedule that fits your customers." }}
    />
  );
}
