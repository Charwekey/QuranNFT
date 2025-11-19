import { useSuiClientQuery } from "@mysten/dapp-kit";
import { MintButton } from "@/components/MintButton";
import { TRACKER } from "@/lib/blockchain";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export function NftMint() {
  // Query the tracker to check mint status
  const { data: trackerData, isLoading } = useSuiClientQuery(
    "getObject",
    {
      id: TRACKER,
      options: {
        showContent: true,
      },
    },
    {
      refetchInterval: 5000,
    }
  );

  // Extract mint count and limit from tracker
  const mintCount =
    trackerData?.data?.content &&
    typeof trackerData.data.content === "object" &&
    "fields" in trackerData.data.content &&
    trackerData.data.content.fields &&
    typeof trackerData.data.content.fields === "object" &&
    "mint_count" in trackerData.data.content.fields
      ? Number(trackerData.data.content.fields.mint_count)
      : 0;

  const MINT_LIMIT = 28;

  const soldOut = mintCount >= MINT_LIMIT;

  // Extract minted addresses from tracker
  const mintedAddresses: string[] =
    trackerData?.data?.content &&
    typeof trackerData.data.content === "object" &&
    "fields" in trackerData.data.content &&
    trackerData.data.content.fields &&
    typeof trackerData.data.content.fields === "object" &&
    "minted_addresses" in trackerData.data.content.fields &&
    Array.isArray(trackerData.data.content.fields.minted_addresses)
      ? (trackerData.data.content.fields.minted_addresses as string[])
      : [];
  const theme = {
    light: "#E7F0FA",
    mid: "#7BA4D0",
    dark: "#2E5E99",
    accent: "#0b1220",
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center"
      style={{ background: `linear-gradient(180deg, ${theme.light}, #ffffff)` }}
    >
      <div className="w-full max-w-5xl p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {/* Left: Visual / Stats */}
          <div
            className="rounded-2xl overflow-hidden shadow-lg"
            style={{
              background: `linear-gradient(135deg, ${theme.mid}, ${theme.dark})`,
            }}
          >
            <div
              className="p-6 flex flex-col h-full justify-between"
              style={{ minHeight: 420 }}
            >
              <div className="flex justify-between items-start">
                <div>
                  <h2
                    className="text-3xl font-extrabold"
                    style={{ color: "#fff" }}
                  >
                    Islam🕋
                  </h2>
                  <p
                    className="mt-2 text-sm"
                    style={{ color: "rgba(255,255,255,0.9)" }}
                  >
                    Mint your exclusive Quran NFT
                  </p>
                </div>
                <div className="text-right">
                  <div
                    className="text-xs uppercase"
                    style={{ color: "rgba(255,255,255,0.8)" }}
                  >
                    Price
                  </div>
                  <div
                    className="mt-1 text-2xl font-bold"
                    style={{ color: "#fff" }}
                  >
                    0.1 SUI
                  </div>
                </div>
              </div>

              <div className="flex justify-center mt-6">
                <div
                  style={{ padding: 8, borderRadius: 14, background: "#fff" }}
                >
                  <img
                    src="https://i.postimg.cc/htFTZGcN/Quran.jpg"
                    alt="Quran NFT"
                    className="w-72 h-auto rounded-md object-cover block"
                  />
                </div>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-4">
                <div
                  className="p-3 rounded-md text-center"
                  style={{ background: "rgba(255,255,255,0.08)" }}
                >
                  <div
                    className="text-xs"
                    style={{ color: "rgba(255,255,255,0.85)" }}
                  >
                    Minted
                  </div>
                  <div className="text-xl font-bold" style={{ color: "#fff" }}>
                    {isLoading ? "..." : `${mintCount}`}
                  </div>
                </div>
                <div
                  className="p-3 rounded-md text-center"
                  style={{ background: "rgba(255,255,255,0.08)" }}
                >
                  <div
                    className="text-xs"
                    style={{ color: "rgba(255,255,255,0.85)" }}
                  >
                    Limit
                  </div>
                  <div className="text-xl font-bold" style={{ color: "#fff" }}>
                    {MINT_LIMIT}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Action and Addresses */}
          <div
            className="rounded-2xl p-6 shadow-md bg-white"
            style={{ border: `1px solid ${theme.mid}22` }}
          >
            <div className="flex flex-col h-full">
              <div>
                <h3
                  className="text-2xl font-bold"
                  style={{ color: theme.dark }}
                >
                  Mint Quran NFT
                </h3>
                <p className="mt-2 text-sm" style={{ color: theme.mid }}>
                  Limited edition. One per wallet.
                </p>
              </div>

              <div className="mt-6">
                <div className="mb-4">
                  <div className="text-sm text-muted-foreground">Status</div>
                  <div
                    className="text-lg font-semibold"
                    style={{ color: theme.accent }}
                  >
                    {isLoading
                      ? "Loading..."
                      : soldOut
                      ? "Sold Out"
                      : "Available"}
                  </div>
                </div>

                <div className="mb-6">
                  <MintButton soldOut={soldOut} />
                </div>

                {soldOut && (
                  <div
                    className="p-3 rounded-md"
                    style={{
                      background: `${theme.mid}22`,
                      border: `1px solid ${theme.mid}33`,
                    }}
                  >
                    <div
                      className="font-semibold"
                      style={{ color: theme.dark }}
                    >
                      All NFTs have been minted!
                    </div>
                    <div className="text-sm mt-1" style={{ color: theme.mid }}>
                      Thank you to everyone who minted.
                    </div>
                  </div>
                )}
              </div>

              {/* Minted addresses section */}
              {mintedAddresses.length > 0 && (
                <div className="mt-6">
                  <h4
                    className="text-lg font-semibold"
                    style={{ color: theme.dark }}
                  >
                    Minted Addresses ({mintedAddresses.length})
                  </h4>
                  <div className="mt-3 max-h-48 overflow-y-auto space-y-2">
                    {mintedAddresses.map((address, index) => (
                      <div
                        key={`${address}-${index}`}
                        className="flex items-center justify-between gap-2 p-2 rounded-md"
                        style={{
                          background: "#f7fbff",
                          border: `1px solid ${theme.mid}11`,
                        }}
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className="text-xs font-semibold"
                            style={{ color: theme.mid }}
                          >
                            #{index + 1}
                          </div>
                          <div
                            className="font-mono text-sm break-all"
                            style={{ color: theme.accent }}
                          >
                            {address}
                          </div>
                        </div>
                        <button
                          onClick={() => navigator.clipboard.writeText(address)}
                          className="text-sm px-3 py-1 rounded-md"
                          style={{
                            border: `1px solid ${theme.mid}22`,
                            color: theme.mid,
                            background: "transparent",
                          }}
                        >
                          Copy
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
