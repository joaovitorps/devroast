"use client";

import { Badge, BadgeDot, BadgeContent } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { CodeBlock } from "@/components/ui/code-block";
import {
  DiffLine,
  DiffLinePrefix,
  DiffLineCode,
} from "@/components/ui/diff-line";
import { ScoreRing } from "@/components/ui/score-ring";
import {
  TableRow,
  TableRowRank,
  TableRowScore,
  TableRowCode,
  TableRowLanguage,
} from "@/components/ui/table-row";
import { Toggle } from "@/components/ui/toggle";
import { useState } from "react";

export default function ComponentsPage() {
  const [toggleState, setToggleState] = useState(false);

  return (
    <main className="min-h-screen bg-bg-page text-text-primary font-mono">
      <div className="max-w-6xl mx-auto px-8 py-16">
        {/* Header */}
        <div className="mb-16">
          <h1 className="text-3xl font-bold mb-2">UI Components</h1>
          <p className="text-text-secondary">
            Component showcase and documentation
          </p>
        </div>

        {/* Button Component Section */}
        <section className="mb-20">
          <div className="mb-8">
            <h2 className="text-2xl font-bold mb-2">Button Component</h2>
            <p className="text-text-secondary mb-4">
              Versatile button component with variants matching Pencil MCP
              design
            </p>
          </div>

          {/* Variants */}
          <div className="mb-12 p-8 bg-bg-surface border border-border-primary">
            <h3 className="text-lg font-bold mb-6">Variants</h3>
            <div className="flex flex-wrap gap-4">
              <Button variant="primary">Primary Button</Button>
              <Button variant="secondary">Secondary Button</Button>
              <Button variant="link">Link Button</Button>
            </div>
          </div>

          {/* Sizes */}
          <div className="mb-12 p-8 bg-bg-surface border border-border-primary">
            <h3 className="text-lg font-bold mb-6">Sizes</h3>
            <div className="flex flex-wrap gap-4 items-center">
              <Button size="sm" variant="primary">
                Small
              </Button>
              <Button size="default" variant="primary">
                Default
              </Button>
              <Button size="md" variant="primary">
                Medium
              </Button>
              <Button size="lg" variant="primary">
                Large
              </Button>
            </div>
          </div>

          {/* States */}
          <div className="mb-12 p-8 bg-bg-surface border border-border-primary">
            <h3 className="text-lg font-bold mb-6">States</h3>
            <div className="flex flex-wrap gap-4">
              <Button variant="primary">Normal</Button>
              <Button variant="primary" disabled>
                Disabled
              </Button>
            </div>
          </div>
        </section>

        {/* Badge Component Section */}
        <section className="mb-20">
          <div className="mb-8">
            <h2 className="text-2xl font-bold mb-2">Badge Component</h2>
            <p className="text-text-secondary mb-4">
              Status indicator with colored dot and label
            </p>
          </div>

          <div className="p-8 bg-bg-surface border border-border-primary">
            <h3 className="text-lg font-bold mb-6">Variants</h3>
            <div className="flex flex-wrap gap-6">
              <Badge variant="critical">
                <BadgeDot />
                <BadgeContent>critical</BadgeContent>
              </Badge>
              <Badge variant="warning">
                <BadgeDot />
                <BadgeContent>warning</BadgeContent>
              </Badge>
              <Badge variant="good">
                <BadgeDot />
                <BadgeContent>good</BadgeContent>
              </Badge>
              <Badge variant="needs_serious_help">
                <BadgeDot />
                <BadgeContent>needs_serious_help</BadgeContent>
              </Badge>
            </div>

            <div className="mt-8">
              <h4 className="text-base font-bold mb-4">Without Dot</h4>
              <div className="flex flex-wrap gap-6">
                <Badge variant="critical">
                  <BadgeContent>critical</BadgeContent>
                </Badge>
                <Badge variant="good">
                  <BadgeContent>good</BadgeContent>
                </Badge>
              </div>
            </div>
          </div>
        </section>

        {/* Card Component Section */}
        <section className="mb-20">
          <div className="mb-8">
            <h2 className="text-2xl font-bold mb-2">Card Component</h2>
            <p className="text-text-secondary mb-4">
              Analysis card with header, title, and description
            </p>
          </div>

          <div className="p-8 bg-bg-surface border border-border-primary space-y-4">
            <h3 className="text-lg font-bold mb-6">Variants</h3>
            <div className="space-y-4 max-w-2xl">
              <Card variant="critical">
                <CardHeader />
                <CardTitle>using var instead of const/let</CardTitle>
                <CardDescription>
                  the var keyword is function-scoped rather than block-scoped,
                  which can lead to unexpected behavior and bugs. modern
                  javascript uses const for immutable bindings and let for
                  mutable ones.
                </CardDescription>
              </Card>
              <Card variant="warning">
                <CardHeader />
                <CardTitle>Missing null checks</CardTitle>
                <CardDescription>
                  accessing properties on potentially null or undefined values
                  without checking can cause runtime errors. always validate
                  data before using it.
                </CardDescription>
              </Card>
              <Card variant="good">
                <CardHeader />
                <CardTitle>Proper error handling</CardTitle>
                <CardDescription>
                  using try-catch blocks and error boundaries ensures graceful
                  error handling and better user experience when something goes
                  wrong.
                </CardDescription>
              </Card>
              <Card variant="needs_serious_help">
                <CardHeader />
                <CardTitle>Infinite loop detected</CardTitle>
                <CardDescription>
                  this loop never terminates because the exit condition is never
                  met. ensure all loops have proper termination conditions to
                  prevent freezing the application.
                </CardDescription>
              </Card>
            </div>
          </div>
        </section>

        {/* Toggle Component Section */}
        <section className="mb-20">
          <div className="mb-8">
            <h2 className="text-2xl font-bold mb-2">Toggle Component</h2>
            <p className="text-text-secondary mb-4">
              Switch component for boolean states using base-ui
            </p>
          </div>

          <div className="p-8 bg-bg-surface border border-border-primary">
            <div className="space-y-6">
              <div>
                <h4 className="text-base font-bold mb-4">States</h4>
                <div className="flex gap-8">
                  <Toggle
                    checked={false}
                    onChange={checked => console.log(checked)}
                  />
                  <Toggle
                    checked={true}
                    onChange={checked => console.log(checked)}
                  />
                </div>
              </div>

              <div>
                <h4 className="text-base font-bold mb-4">With Label</h4>
                <Toggle
                  checked={toggleState}
                  onChange={setToggleState}
                  label="roast mode"
                />
                <p className="text-text-secondary text-sm mt-2">
                  State: {toggleState ? "ON" : "OFF"}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* DiffLine Component Section */}
        <section className="mb-20">
          <div className="mb-8">
            <h2 className="text-2xl font-bold mb-2">DiffLine Component</h2>
            <p className="text-text-secondary mb-4">
              Display diff hunks for code changes
            </p>
          </div>

          <div className="bg-bg-surface border border-border-primary">
            <h3 className="text-lg font-bold p-8 pb-4">Types</h3>
            <div className="space-y-0">
              <DiffLine type="removed">
                <DiffLinePrefix />
                <DiffLineCode>var total = 0;</DiffLineCode>
              </DiffLine>
              <DiffLine type="added">
                <DiffLinePrefix />
                <DiffLineCode>const total = 0;</DiffLineCode>
              </DiffLine>
              <DiffLine type="context">
                <DiffLinePrefix />
                <DiffLineCode>
                  {"for (let i = 0; i < items.length; i++) {"}
                </DiffLineCode>
              </DiffLine>
              <DiffLine type="removed">
                <DiffLinePrefix />
                <DiffLineCode> total = total + items[i];</DiffLineCode>
              </DiffLine>
              <DiffLine type="added">
                <DiffLinePrefix />
                <DiffLineCode> total += items[i];</DiffLineCode>
              </DiffLine>
            </div>
          </div>
        </section>

        {/* TableRow Component Section */}
        <section className="mb-20">
          <div className="mb-8">
            <h2 className="text-2xl font-bold mb-2">TableRow Component</h2>
            <p className="text-text-secondary mb-4">
              Leaderboard/table row with rank, score, code preview, and language
            </p>
          </div>

          <div className="bg-bg-surface border border-border-primary">
            <div className="border-b border-border-primary px-5 py-4 font-bold text-sm flex gap-6">
              <span className="w-10">Rank</span>
              <span className="w-15">Score</span>
              <span className="flex-1">Code Preview</span>
              <span className="w-24 text-right">Language</span>
            </div>
            <TableRow scoreColor="accent-red">
              <TableRowRank>1</TableRowRank>
              <TableRowScore>2.1</TableRowScore>
              <TableRowCode>
                {"function calculateTotal(items) { var total = 0; ..."}
              </TableRowCode>
              <TableRowLanguage>javascript</TableRowLanguage>
            </TableRow>
            <TableRow scoreColor="accent-green">
              <TableRowRank>2</TableRowRank>
              <TableRowScore>7.5</TableRowScore>
              <TableRowCode>{"const multiply = (a, b) => a * b;"}</TableRowCode>
              <TableRowLanguage>typescript</TableRowLanguage>
            </TableRow>
            <TableRow scoreColor="accent-amber">
              <TableRowRank>3</TableRowRank>
              <TableRowScore>4.8</TableRowScore>
              <TableRowCode>
                {"def process_data(items): return sum(items)"}
              </TableRowCode>
              <TableRowLanguage>python</TableRowLanguage>
            </TableRow>
          </div>
        </section>

        {/* CodeBlock Component Section */}
        <section className="mb-20">
          <div className="mb-8">
            <h2 className="text-2xl font-bold mb-2">CodeBlock Component</h2>
            <p className="text-text-secondary mb-4">
              Code display with line numbers (Server Component)
            </p>
          </div>

          <div className="space-y-6">
            <CodeBlockShowcase />
          </div>
        </section>

        {/* ScoreRing Component Section */}
        <section className="mb-20">
          <div className="mb-8">
            <h2 className="text-2xl font-bold mb-2">ScoreRing Component</h2>
            <p className="text-text-secondary mb-4">
              Circular score visualization with gradient ring
            </p>
          </div>

          <div className="p-8 bg-bg-surface border border-border-primary">
            <h3 className="text-lg font-bold mb-8">Score Variants</h3>
            <div className="flex flex-wrap gap-12">
              <div>
                <ScoreRing score={2.1} max={10} />
                <p className="text-text-secondary text-sm text-center mt-2">
                  Score: 2.1/10
                </p>
              </div>
              <div>
                <ScoreRing score={5.5} max={10} />
                <p className="text-text-secondary text-sm text-center mt-2">
                  Score: 5.5/10
                </p>
              </div>
              <div>
                <ScoreRing score={8.9} max={10} />
                <p className="text-text-secondary text-sm text-center mt-2">
                  Score: 8.9/10
                </p>
              </div>
              <div>
                <ScoreRing score={3.5} max={10} />
                <p className="text-text-secondary text-sm text-center mt-2">
                  Score: 3.5/10
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <div className="border-t border-border-primary pt-8 text-text-secondary text-sm">
          <p>
            See{" "}
            <code className="bg-bg-elevated px-2 py-1">
              src/components/ui/AGENTS.md
            </code>{" "}
            for detailed implementation guidelines
          </p>
        </div>
      </div>
    </main>
  );
}

function CodeBlockShowcase() {
  const codeExample = `function calculateTotal(items) {
  var total = 0;
  for (let i = 0; i < items.length; i++) {
    total = total + items[i];
  }
  return total;
}`;

  return (
    <div className="space-y-4">
      <CodeBlock
        code={codeExample}
        language="javascript"
        fileName="calculate.js"
      />
      <div className="text-text-secondary text-sm p-4 bg-bg-surface border border-border-primary">
        <p>
          <strong>Note:</strong> CodeBlock is a server component. It renders on
          the server and does not require client-side hydration. Use it for
          static code display.
        </p>
      </div>
    </div>
  );
}
