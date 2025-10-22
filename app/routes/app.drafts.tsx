import CollapsibleList from "app/components/CollapibleList";

interface arrType {
  title: string;
  destination: string;
  supplier: string;
  variants: number;
  prodcutSrc: string;
}
export default function AdditionalPage() {
  const arr = [
    {
      title: "asad",
      destination: "amazaon",
      supplier: "Aliexpress",
      variants: 3,
      prodcutSrc: "www.google.com",
    },
  ];
  return (
    <s-page heading="Drafts" inlineSize="large">
      {arr.map((pro: arrType, i: number) => (
        <CollapsibleList key={i} product={pro} />
      ))}
    </s-page>
  );
}
