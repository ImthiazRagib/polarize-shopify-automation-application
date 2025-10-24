import { ResponsiveLine } from "@nivo/line";

const data = [
  {
    id: "japan",
    data: [
      {
        x: "Mon",
        y: 256,
      },
      {
        x: "Tue",
        y: 93,
      },
      {
        x: "Wed",
        y: 275,
      },
      {
        x: "Thur",
        y: 275,
      },
      {
        x: "Fri",
        y: 275,
      },
      {
        x: "Sat",
        y: 275,
      },
      {
        x: "Sun",
        y: 275,
      },
    ],
  },
  {
    id: "japan",
    data: [
      {
        x: "Mon",
        y: 256,
      },
      {
        x: "Tue",
        y: 93,
      },
      {
        x: "Wed",
        y: 275,
      },
      {
        x: "Thur",
        y: 275,
      },
      {
        x: "Fri",
        y: 275,
      },
      {
        x: "Sat",
        y: 275,
      },
      {
        x: "Sun",
        y: 275,
      },
    ],
  },
];

const NivoChart = () => (
  <ResponsiveLine
    data={data}
    margin={{ top: 50, right: 110, bottom: 50, left: 60 }}
    yScale={{
      type: "linear",
      min: "auto",
      max: "auto",
      stacked: true,
      reverse: false,
    }}
    axisBottom={{}}
    axisLeft={{}}
    pointSize={10}
    pointColor={{ theme: "background" }}
    pointBorderWidth={2}
    pointBorderColor={{ from: "seriesColor" }}
    pointLabelYOffset={-12}
    enableTouchCrosshair={true}
    useMesh={true}
  />
);

export default NivoChart;
