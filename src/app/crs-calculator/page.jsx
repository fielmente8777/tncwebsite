import CrsCalculator from "@/components/tools/CrsCalculator";

export default function Page() {
  return (
    <main>
      <iframe
        id="crs-calculator"
        title="TNC Main Inside"
        src="/crs-calculator.html"
        className="md:h-[1750px] h-[1000px]"
        style={{
          minWidth: "100%",
          maxWidth: "100%",
          border: "none",
        }}
      />
      {/* <CrsCalculator /> */}
    </main>
  );
}
