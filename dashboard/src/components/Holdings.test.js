import { render, screen, waitFor } from "@testing-library/react";
import axios from "axios";
import Holdings from "./Holdings";

jest.mock("axios");

jest.mock("./VerticalGraph", () => ({
  VerticalGraph: () => <div data-testid="graph" />,
}));

describe("Holdings", () => {
  it("shows fallback holdings when the API request fails", async () => {
    axios.get.mockRejectedValueOnce(new Error("network error"));

    render(<Holdings />);

    await waitFor(() => {
      expect(screen.getByText(/Holdings \(13\)/i)).toBeInTheDocument();
    });

    expect(screen.getByText("BHARTIARTL")).toBeInTheDocument();
  });
});
