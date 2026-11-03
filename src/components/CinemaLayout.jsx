import StarField from "./StarField";
import Footer from "./Footer.jsx";

export default function CinemaLayout({ children }) {
  return (
    <div className="relative min-h-screen flex flex-col">
      <StarField /> 

      {/* Small screen stars */}
            <div className="flex justify-center gap-25 pt-10 lg:hidden">
                <span className="h-1 w-1 rounded-full bg-amber-200 animate-twinkle" />

                <span
                    className="mt-2 h-2 w-2 rounded-full bg-amber-200 animate-twinkle"
                    style={{ animationDelay: "1s" }}
                />

                <span
                    className="h-1 w-1 rounded-full bg-amber-200 animate-twinkle"
                    style={{ animationDelay: "2s" }}
                />

                <span
                    className="mt-3 h-1.5 w-1.5 rounded-full bg-amber-200 animate-twinkle"
                    style={{ animationDelay: "0.5s" }}
                />
            </div>   

      <main className="relative z-10 flex-1">
        {children}
      </main>

      <Footer />      
    </div>
  );
}