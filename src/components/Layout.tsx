import { Outlet } from "react-router-dom";
import NavbarLoginTab from "@/components/navbars/NavbarLoginTab";
import FooterSubscribeWordmark from "@/components/sections/footer/FooterSubscribeWordmark";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="default" data-card="filled" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarLoginTab
          brand="Legacy Grail"
          navItems={[
            {
              name: "Preservation",
              href: "#hero"
            },
            {
              name: "Security & Reach",
              href: "#metrics"
            },
            {
              name: "Family Stories",
              href: "#testimonial"
            },
            {
              name: "Plans",
              href: "#pricing"
            },
            {
              name: "FAQ",
              href: "#faq"
            }
          ]}
          primaryButton={{
            text: "Preserve Your Legacy",
            href: "#pricing"
          }}
          secondaryButton={{
            text: "Log in",
            href: "#"
          }}
        />
      </header>
      <main className="flex-grow" data-button="default" data-card="filled" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterSubscribeWordmark
          brand="Legacy Grail"
          description="Your name. Your story. Your legacy. Preserve family memories, history, and vital records securely across generations."
          subscribe={{
            placeholder: "Enter your family email",
            button: "Subscribe"
          }}
          columns={[
            {
              title: "Platform",
              links: [
                {
                  text: "Overview",
                  href: "#hero"
                },
                {
                  text: "Security & Care",
                  href: "#logos"
                },
                {
                  text: "Multilingual Support",
                  href: "#metrics"
                },
                {
                  text: "Plans & Pricing",
                  href: "#pricing"
                }
              ]
            },
            {
              title: "Preservation",
              links: [
                {
                  text: "Interactive Tree",
                  href: "#hero"
                },
                {
                  text: "Memory Vault",
                  href: "#faq"
                },
                {
                  text: "Digital Key Folder",
                  href: "#faq"
                },
                {
                  text: "When I Die Folder",
                  href: "#faq"
                }
              ]
            },
            {
              title: "Support",
              links: [
                {
                  text: "Help Center",
                  href: "#faq"
                },
                {
                  text: "Member Stories",
                  href: "#testimonial"
                },
                {
                  text: "Get in Touch",
                  href: "#contact"
                },
                {
                  text: "Email Support",
                  href: "mailto:support@legacygrail.com"
                }
              ]
            },
            {
              title: "Legal",
              links: [
                {
                  text: "Privacy Policy",
                  href: "#"
                },
                {
                  text: "Terms of Service",
                  href: "#"
                },
                {
                  text: "Data Security",
                  href: "#"
                }
              ]
            }
          ]}
          socials={[
            {
              text: "LinkedIn",
              href: "#"
            },
            {
              text: "Facebook",
              href: "#"
            },
            {
              text: "Instagram",
              href: "#"
            }
          ]}
          copyright="© 2026 Legacy Grail. All rights reserved."
          successText="Subscribed to Legacy Grail updates."
          sendingText="Sending..."
          errorText="Not sent, please try again."
        />
      </footer>
    </div>
  );
}
