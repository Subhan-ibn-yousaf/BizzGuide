"use client";

import { useMemo, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function EarningCalculator() {
  const [clients, setClients] = useState(5);
  const [avgPrice, setAvgPrice] = useState(150);
  const [expenses, setExpenses] = useState(200);

  const { gross, net } = useMemo(() => {
    const grossRevenue = clients * avgPrice;
    const netIncome = grossRevenue - expenses;
    return { gross: grossRevenue, net: netIncome };
  }, [clients, avgPrice, expenses]);

  const chartData = [
    { name: "Gross", value: Math.max(gross, 0) },
    { name: "Expenses", value: expenses },
    { name: "Net", value: net },
  ];

  return (
    <Card className="overflow-hidden">
      <CardHeader>
        <CardTitle>Hypothetical income calculator</CardTitle>
        <p className="text-sm text-text/70">
          Example values only—not BizSkills student earnings. Adjust inputs to model freelance or
          commission scenarios.
        </p>
      </CardHeader>
      <CardContent className="grid gap-8 lg:grid-cols-2">
        <div className="space-y-4">
          <div>
            <Label htmlFor="clients">Clients or conversions per month</Label>
            <Input
              id="clients"
              type="number"
              min={0}
              value={clients}
              onChange={(e) => setClients(Number(e.target.value) || 0)}
            />
          </div>
          <div>
            <Label htmlFor="price">Average service price or commission (USD)</Label>
            <Input
              id="price"
              type="number"
              min={0}
              value={avgPrice}
              onChange={(e) => setAvgPrice(Number(e.target.value) || 0)}
            />
          </div>
          <div>
            <Label htmlFor="expenses">Monthly expenses (USD)</Label>
            <Input
              id="expenses"
              type="number"
              min={0}
              value={expenses}
              onChange={(e) => setExpenses(Number(e.target.value) || 0)}
            />
          </div>
          <EarningResults gross={gross} expenses={expenses} net={net} />
        </div>
        <div className="h-64 w-full rounded-2xl bg-muted/50 p-2">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(16,43,53,0.08)" />
              <XAxis dataKey="name" tick={{ fill: "#172A2E", fontSize: 12 }} />
              <YAxis tick={{ fill: "#172A2E", fontSize: 12 }} />
              <Tooltip />
              <Bar dataKey="value" fill="#164E52" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
      <div className="border-t border-warning/30 bg-warning/10 px-6 py-4 text-sm text-text/80">
        Earnings are not guaranteed. Your results depend on skills, demand, effort, expenses and other
        factors.
      </div>
    </Card>
  );
}

function EarningResults({
  gross,
  expenses,
  net,
}: {
  gross: number;
  expenses: number;
  net: number;
}) {
  return (
    <dl className="grid grid-cols-3 gap-3 rounded-2xl bg-primary/5 p-4 text-center">
      <div>
        <dt className="text-xs uppercase text-text/55">Gross</dt>
        <dd className="text-lg font-bold text-primary">${gross.toLocaleString()}</dd>
      </div>
      <div>
        <dt className="text-xs uppercase text-text/55">Expenses</dt>
        <dd className="text-lg font-bold text-primary">${expenses.toLocaleString()}</dd>
      </div>
      <div>
        <dt className="text-xs uppercase text-text/55">Net</dt>
        <dd className={`text-lg font-bold ${net >= 0 ? "text-secondary" : "text-danger"}`}>
          ${net.toLocaleString()}
        </dd>
      </div>
    </dl>
  );
}