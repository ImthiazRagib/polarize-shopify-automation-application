// interface arrType {
//   id: number;
//   title: string;
//   destination: string;
//   supplier: string;
//   variants: number;
//   prodcutSrc: string;

import CollapseList from "app/components/CollapseList";

// }
export default function AdditionalPage() {
  // const arr = [
  //   {
  //     id: 1,
  //     title: "asad",
  //     destination: "amazaon",
  //     supplier: "Aliexpress",
  //     variants: 3,
  //     prodcutSrc: "www.google.com",
  //   },
  // ];
  return (
    <s-page heading="Drafts" inlineSize="large">
      {/* {arr.map((pro: arrType, i: number) => ( */}
      <CollapseList />

      {/* ))} */}
    </s-page>
  );
}
