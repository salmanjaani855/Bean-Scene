import Link from "next/link";
import { seedData } from "@/lib/seed";
import Product from "@/models/Product";
import Navbar from "@/components/Navbar";
import MenuCard from "@/components/MenuCard";
import Testimonials from "@/components/Testimonials";
import SubscribeForm from "@/components/SubscribeForm";
import ScrollReveal from "@/components/ScrollReveal";

const features = [
  { icon: "icon-beans.png", title: "Supreme Beans", text: "Beans that provides great taste" },
  { icon: "icon-quality.png", title: "High Quality", text: "We provide the highest quality" },
  { icon: "icon-cup.png", title: "Extraordinary", text: "Coffee like you have never tasted" },
  { icon: "icon-price.png", title: "Affordable Price", text: "Our Coffee prices are easy to afford" },
];

// ✅ Load the menu straight from MongoDB (server component, no API call needed)
async function getMenu() {
  try {
    await seedData();
    const products = await Product.find().sort({ createdAt: 1 }).lean();
    // _id is an ObjectId; client components need plain strings
    return products.map((p) => ({ _id: p._id.toString(), name: p.name, description: p.description, price: p.price, image: p.image }));
  } catch (error) {
    console.log("Could not load menu ❌", error.message);
    return [];
  }
}

export default async function Home() {
  const menu = await getMenu();

  return (
    <>
      {/* Hero */}
      <header className="hero" id="home">
        <Navbar />
        <div className="hero-content container">
          <p className="hero-kicker">We’ve got your morning covered with</p>
          <h1 className="hero-title">Coffee</h1>
          <p className="hero-text">It is best to start your day with a cup of coffee. Discover the best flavours coffee you will ever have. We provide the best for our customers.</p>
          <Link href="#menu" className="btn">Order Now</Link>
        </div>
      </header>

      <main>
        {/* Discover */}
        <section className="discover" id="about">
          <div className="container discover-grid">
            <div className="discover-text reveal">
              <h2 className="section-title">Discover the best coffee</h2>
              <p>Bean Scene is a coffee shop that provides you with quality coffee that helps boost your productivity and helps build your mood. Having a cup of coffee is good, but having a cup of real coffee is greater. There is no doubt that you will enjoy this coffee more than others you have ever tasted.</p>
              <Link href="#menu" className="btn">Learn More</Link>
            </div>
            <img className="discover-img reveal reveal-right" src="/images/beans-cup.jpg" alt="Coffee beans arranged in the shape of a cup" />
          </div>
          <img className="splash splash-discover" src="/images/splash.png" alt="" aria-hidden="true" />
        </section>

        {/* Menu */}
        <section className="menu" id="menu">
          <div className="container">
            <h2 className="section-title center reveal">Enjoy a new blend of coffee style</h2>
            <p className="section-sub reveal">Explore all flavours of coffee with us. There is always a new cup worth experiencing</p>
            {menu.length === 0 ? (
              <p className="empty-text">The menu could not be loaded. Check that MongoDB is running and MONGODB_URI is set.</p>
            ) : (
              <div className="menu-grid">
                {menu.map((product) => (
                  <MenuCard key={product._id} product={product} />
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Why different */}
        <section className="why">
          <img className="splash splash-why" src="/images/splash.png" alt="" aria-hidden="true" />
          <div className="container">
            <h2 className="section-title center reveal">Why are we different?</h2>
            <p className="section-sub reveal">We don’t just make your coffee, we make your day!</p>
            <div className="why-grid">
              {features.map((f, i) => (
                <div key={f.title} className={`why-card reveal ${i === 0 ? "active" : ""}`}>
                  <img src={`/images/${f.icon}`} alt="" />
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                </div>
              ))}
            </div>
            <div className="why-cta reveal">
              <p>Great ideas start with great coffee, Lets help you achieve that</p>
              <h3>Get started today.</h3>
              <Link href="/signup" className="btn">Join Us</Link>
            </div>
          </div>
        </section>

        {/* Offer banner */}
        <section className="offer">
          <div className="container offer-inner">
            <div className="offer-text reveal">
              <h2>Get a chance to have an Amazing morning</h2>
              <p>New here? Use code <strong className="offer-code">WELCOME10</strong> at checkout and get 10% off your first order.</p>
              <Link href="#menu" className="btn">Order Now</Link>
            </div>
          </div>
          <img className="offer-beans" src="/images/beans-corner.png" alt="" aria-hidden="true" />
          <img className="offer-cup" src="/images/coffee-cup.png" alt="Take-away coffee cup" />
        </section>

        <Testimonials />
        <SubscribeForm />
      </main>

      <ScrollReveal />
    </>
  );
}
