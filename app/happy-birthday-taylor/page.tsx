import BirthdayIntro from "@/components/BirthdayIntro";

export const metadata = {
  title: "A Little Surprise",
  robots: {
    index: false,
    follow: false,
  },
};

export default function BirthdaySurprise() {
  return (
    <>
      <BirthdayIntro />
    </>
    
  );
}