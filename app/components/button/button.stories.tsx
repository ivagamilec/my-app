import { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Button } from "./button";

const meta = {
  title: "Components/Button",
  component: Button,
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Basic: Story = {
  args: {
    variant: "primary",
    size: "lg",
    disabled: false,
  },
  render: (args) => (
    <Button variant={args.variant} size={args.size} disabled={args.disabled}>
      Button
    </Button>
  ),
};
