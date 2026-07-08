import { render, screen } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import { describe, expect, it } from "vitest";
import { Hero } from "@/modules/landing/components/hero";
import messages from "@/locales/en.json";

function renderWithIntl(ui: React.ReactElement) {
  return render(
    <NextIntlClientProvider locale="en" messages={messages}>
      {ui}
    </NextIntlClientProvider>,
  );
}

describe("Hero", () => {
  it("renders the headline with the highlighted phrase", () => {
    renderWithIntl(<Hero />);
    expect(
      screen.getByRole("heading", {
        level: 1,
        name: /AI That Helps Governments Build Better Communities\./,
      }),
    ).toBeInTheDocument();
  });

  it("renders both call-to-action links", () => {
    renderWithIntl(<Hero />);
    expect(screen.getByRole("link", { name: /Launch Platform/ })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Watch Demo/ })).toBeInTheDocument();
  });

  it("exposes the dashboard preview as a labelled image", () => {
    renderWithIntl(<Hero />);
    expect(
      screen.getByRole("img", { name: /Product preview of the JanMitra AI governance dashboard/ }),
    ).toBeInTheDocument();
  });
});
