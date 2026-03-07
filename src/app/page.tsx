
import PortfolioContainer from "@/components/PortfolioContainer";
import { fetchPortfolioData } from "@/lib/api";

export default async function Home() {
  let data;
  try {
    data = await fetchPortfolioData();
  } catch (err) {
    console.error("Error fetching portfolio data:", err);
    return (
      <div className="min-h-screen flex items-center justify-center p-10 text-center">
        <div>
          <h1 className="text-2xl font-bold mb-4">Connection Failed</h1>
          <p className="text-muted-foreground">We couldn't reach the backend server. Please try again later.</p>
        </div>
      </div>
    );
  }

  return <PortfolioContainer data={data} />;
}
