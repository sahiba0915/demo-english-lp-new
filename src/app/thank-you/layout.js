export const metadata = {
  title: "Thank You for Your Registration - Clapingo",
  description:
    "Thank you for registering with Clapingo! Your English learning journey starts now. Access your dashboard to book sessions and start improving your English communication skills.",
  robots: {
    index: false, // Thank you pages typically shouldn't be indexed
    follow: true,
  },
};

export default function ThankYouLayout({ children }) {
  return children;
}

