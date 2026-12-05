import HeroFluidDashboard from "@/components/sections/hero/HeroFluidDashboard";
import PricingFluidPlans from "@/components/sections/pricing/PricingFluidPlans";
import MetricsSparkTiles from "@/components/sections/metrics/MetricsSparkTiles";
import TestimonialGlassSlider from "@/components/sections/testimonial/TestimonialGlassSlider";
import FaqStickyAccordion from "@/components/sections/faq/FaqStickyAccordion";
import SocialProofLogoRow from "@/components/sections/social-proof/SocialProofLogoRow";
import ContactFluidForm from "@/components/sections/contact/ContactFluidForm";

export default function HomePage() {
  return (
    <>
      <div id="hero" data-webild-section="HeroFluidDashboard" data-webild-section-id="HeroFluidDashboard-1" data-section="hero">
        <HeroFluidDashboard
          tag="Multilingual Family Vault"
          title="Your name. Your story. Your legacy."
          mutedTitle="Preserve your family history."
          description="Securely store family memories, vital documents, heritage timelines, and financial assets across generations in one private space."
          primaryButton={{
            text: "Begin your legacy",
            href: "#contact"
          }}
          secondaryButton={{
            text: "Explore features",
            href: "#metrics"
          }}
          variant="overview"
          dashboard={{
            appName: "Legacy Grail",
            menuLabel: "Menu",
            navItems: [
              {
                label: "Family Tree",
                icon: "users"
              },
              {
                label: "Vault",
                icon: "folder"
              },
              {
                label: "When I Die",
                icon: "file"
              },
              {
                label: "Finances",
                icon: "wallet"
              },
              {
                label: "Memories",
                icon: "star"
              },
              {
                label: "Languages",
                icon: "globe"
              }
            ],
            activeIndex: 0,
            generalLabel: "Account",
            generalItems: [
              {
                label: "Settings",
                icon: "settings"
              },
              {
                label: "Help Center",
                icon: "help"
              }
            ],
            pageTitle: "The Graham Legacy",
            greeting: "Welcome, Callum",
            subline: "Your family tree and records are preserved.",
            stats: [
              {
                label: "Preserved Records",
                value: "1,420",
                delta: "+12%",
                points: [
                  4,
                  6,
                  8,
                  9,
                  12,
                  14,
                  18,
                  22
                ]
              },
              {
                label: "Languages Active",
                value: "11",
                delta: "100%",
                points: [
                  1,
                  3,
                  5,
                  7,
                  9,
                  10,
                  11,
                  11
                ]
              }
            ],
            chart: {
              title: "Archived Memories",
              legend: [
                "Photos",
                "Documents"
              ],
              bars: [
                {
                  label: "2021",
                  value: 120,
                  target: 200
                },
                {
                  label: "2022",
                  value: 240,
                  target: 300
                },
                {
                  label: "2023",
                  value: 450,
                  target: 500
                },
                {
                  label: "2024",
                  value: 780,
                  target: 800
                },
                {
                  label: "2025",
                  value: 1100,
                  target: 1200
                },
                {
                  label: "2026",
                  value: 1420,
                  target: 1500
                }
              ]
            },
            table: {
              title: "Recent Vault Items",
              columns: [
                "Record Title",
                "Added Date"
              ],
              rows: [
                {
                  title: "1952 Property Deed",
                  meta: "Deed & Asset",
                  value: "Oct 12, 2025"
                },
                {
                  title: "Grandpa Audio Story",
                  meta: "Voice Record",
                  value: "Nov 04, 2025"
                },
                {
                  title: "Will & Codicil File",
                  meta: "When I Die",
                  value: "Jan 18, 2026"
                }
              ]
            },
            promo: {
              title: "11 Languages Ready",
              text: "Preserve family stories in original native tongues.",
              progress: 1,
              button: {
                text: "Manage Access",
                href: "#faq"
              }
            }
          }}
          introDelay={0.2}
        />
      </div>

      <div id="pricing" data-webild-section="PricingFluidPlans" data-webild-section-id="PricingFluidPlans-1" data-section="pricing">
        <PricingFluidPlans
          label="Preservation Plans"
          title="Honour your story with secure family plans."
          mutedTitle="secure family plans."
          description="Store documents, record memories, and share family history across generations with private, encrypted spaces."
          items={[
            {
              name: "Heirloom",
              price: "Free",
              period: "/forever",
              description: "Essential family tree builder and memory storage for individual storytellers.",
              features: [
                "Interactive family tree",
                "Up to 50 private records",
                "Multilingual interface",
                "Personal story vault"
              ],
              button: {
                text: "Begin free space",
                href: "#contact"
              },
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-woman-reading-outdoors_23-2149176305.jpg",
              imageAlt: "Close up woman reading outdoors"
            },
            {
              name: "Heritage",
              price: "R149",
              period: "/month",
              description: "Complete vault for growing families to preserve letters, voice and documents.",
              features: [
                "Unlimited tree members",
                "When I Die vault folder",
                "Audio and video memories",
                "Custom permission roles",
                "Audit log of all edits"
              ],
              button: {
                text: "Start heritage space",
                href: "#contact"
              },
              imageSrc: "https://img.b2bpic.net/free-photo/side-view-family-reading-comics-together_23-2150503197.jpg",
              imageAlt: "Side view family reading comics together"
            },
            {
              name: "Legacy",
              price: "R399",
              period: "/month",
              description: "Comprehensive multi-family space with digital key security and priority care.",
              features: [
                "Multiple private spaces",
                "Digital keys locked folder",
                "Asset and finance registry",
                "Guardian child profiles",
                "Dedicated legacy advisor",
                "Full historical export"
              ],
              button: {
                text: "Create legacy space",
                href: "#contact"
              },
              imageSrc: "https://img.b2bpic.net/free-photo/modern-senior-couple-holding-board-template_23-2148001756.jpg",
              imageAlt: "Modern senior couple holding board template"
            }
          ]}
        />
      </div>

      <div id="metrics" data-webild-section="MetricsSparkTiles" data-webild-section-id="MetricsSparkTiles-1" data-section="metrics">
        <MetricsSparkTiles
          tag="Built for heritage"
          title="Keeping histories safe"
          mutedTitle="across generations."
          description="Organisational records and wishes do not replace a valid will, trust, or beneficiary nomination."
          items={[
            {
              value: 11,
              label: "Supported SA languages"
            },
            {
              value: 100,
              suffix: "%",
              label: "Encrypted private family vaults"
            },
            {
              value: 0,
              label: "Lost family records"
            },
            {
              value: 100,
              suffix: "%",
              label: "Private memory retention"
            }
          ]}
          feature={{
            variant: "ring",
            label: "Protected family memories",
            value: 100,
            suffix: "%",
            delta: "+100%",
            points: [
              70,
              78,
              85,
              90,
              96,
              100
            ]
          }}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialGlassSlider" data-webild-section-id="TestimonialGlassSlider-1" data-section="testimonial">
        <TestimonialGlassSlider
          label="Member stories"
          title="Preserved by those who care most"
          mutedTitle="who care most"
          description="Families use Legacy Grail to bridge generations, store memories in multiple languages, and secure critical records for the future."
          items={[
            {
              quote: "Having our family history available in both English and isiZulu brought our distant relatives closer together.",
              name: "Callum Graham",
              role: "Family historian",
              metric: "11 languages",
              imageSrc: "https://img.b2bpic.net/free-photo/grandparent-learning-use-technology_23-2149402604.jpg",
              imageAlt: "Grandparent learning to use technology"
            },
            {
              quote: "Your family can't claim what they can't find. Legacy Grail solved that exact problem for my household.",
              name: "Chloe Patel",
              role: "Estate planner",
              metric: "Private vault",
              imageSrc: "https://img.b2bpic.net/free-photo/smiling-creative-woman-holds-pen-notebook-looks-thoughtful-works-from-home-with-laptop-kitche_1258-183142.jpg",
              imageAlt: "Smiling creative woman holds pen and notebook looks thoughtful works from home with laptop in kitche"
            },
            {
              quote: "The digital keys and locked folders give me complete control over who sees our legal files.",
              name: "Liam Barnes",
              role: "Legacy account owner",
              metric: "Key control",
              imageSrc: "https://img.b2bpic.net/free-photo/handsome-casual-man-sitting-couch-having-coffee_158595-1321.jpg",
              imageAlt: "Handsome casual man sitting on couch having coffee"
            },
            {
              quote: "Recording sentimental belongings with personal notes ensured my grandchildren know the real stories.",
              name: "Katie Brooks",
              role: "Matriarch",
              metric: "Heirlooms",
              imageSrc: "https://img.b2bpic.net/free-photo/granny-reading-from-book_52683-114849.jpg",
              imageAlt: "Granny reading from a book"
            },
            {
              quote: "Setting up child profiles under guardian control was seamless and gave us complete peace of mind.",
              name: "Kevin Okafor",
              role: "Guardian",
              metric: "Child profiles",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-young-attractive-family-with-little-baby-son-posing-beautiful-autumn-pine-forest-sunny-day-handsome-man-his-pretty-brunette-wife_1328-3903.jpg",
              imageAlt: "Portrait of young attractive family with little baby son, posing in beautiful autumn pine forest at sunny day. Handsome man and  his pretty brunette wife"
            }
          ]}
        />
      </div>

      <div id="faq" data-webild-section="FaqStickyAccordion" data-webild-section-id="FaqStickyAccordion-1" data-section="faq">
        <FaqStickyAccordion
          label="Clear answers"
          title="Before you set up your space"
          mutedTitle="your space."
          description="Essential details about how your family space operates."
          items={[
            {
              question: "Is my data truly private?",
              answer: "Yes. Private storage permissions are enforced strictly. Admins manage membership without automatic access to your private files."
            },
            {
              question: "Can I invite extended family and stepfamilies?",
              answer: "Yes. Our platform supports parents, siblings, adoption, stepfamilies, and multi-surname spaces under custom naming."
            },
            {
              question: "Does this replace a formal legal will?",
              answer: "No. Organisational records and wishes do not replace a valid will, trust or beneficiary nomination."
            },
            {
              question: "How does language selection work?",
              answer: "Choose from 11 languages including English, isiZulu, isiXhosa, and Afrikaans. Your selection translates the interface while preserving original document names."
            },
            {
              question: "What are Digital Keys folders?",
              answer: "Digital Keys is a separately encrypted folder for phone and recovery instructions with fresh authentication that never inherits ordinary family sharing."
            },
            {
              question: "How do financial records work?",
              answer: "Record bank accounts, policies, and assets safely. These records help family discovery, while legal entitlement depends on formal account terms."
            }
          ]}
          contactCard={{
            title: "Need further assistance?",
            description: "Reach our dedicated legacy support team for guidance.",
            button: {
              text: "Get in touch",
              href: "#contact"
            },
            imageSrc: "https://img.b2bpic.net/free-photo/smoke-antique-notebook-ink-pen_23-2147775700.jpg",
            imageAlt: "Smoke over antique notebook and ink pen"
          }}
        />
      </div>

      <div id="logos" data-webild-section="SocialProofLogoRow" data-webild-section-id="SocialProofLogoRow-1" data-section="logos">
        <SocialProofLogoRow
          title="Designed with security and archival care"
          names={[
            "AES Vaults",
            "256-bit Key",
            "Audit Log",
            "Safe Access",
            "11 Languages",
            "Private Tree",
            "Auto Locks",
            "Family Sync",
            "Data Shield",
            "Zero Access",
            "Legal Proof",
            "Secure Vault"
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactFluidForm" data-webild-section-id="ContactFluidForm-1" data-section="contact">
        <ContactFluidForm
          tag="Start today"
          title="Begin your family space today"
          mutedTitle="space today"
          nameLabel="Your name"
          emailLabel="Email address"
          companyLabel="Family surname"
          messageLabel="Your message"
          submitText="Send inquiry"
          variant="calendar"
          avatars={[
            {
              imageSrc: "https://img.b2bpic.net/free-photo/expressive-senior-female-posing-indoor_344912-1403.jpg",
              imageAlt: "Expressive senior female posing indoor",
              initials: "CP"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/young-man-listening-music-headphones-using-smartphone-outdoor-hipster-portrait_1296-728.jpg",
              imageAlt: "Young man listening music in headphones, using smartphone, outdoor hipster portrait",
              initials: "CG"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/woman-smiling_1187-1107.jpg",
              imageAlt: "Woman smiling ",
              initials: "KB"
            }
          ]}
          note="Replies within two hours"
          successText="Message sent, thank you"
          sendingText="Sending..."
          errorText="Not sent, please try again"
          placeholders={{
            name: "Callum Graham",
            company: "The Graham Legacy",
            message: "Tell us how we can help preserve your family history..."
          }}
        />
      </div>
    </>
  );
}
