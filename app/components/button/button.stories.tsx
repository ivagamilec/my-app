import { Button } from "./button";

export default {
  title: "Components/Button",
  component: Button,
};

export const Basic = {
  render: (args) => (
    <Button variant={args.variant} size={args.size}>
      Klikiti klik
    </Button>
  ),
};
