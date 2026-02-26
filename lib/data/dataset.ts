import Papa from "papaparse";
import { z } from "zod";

export type DataRow = {
  date?: string;
  temperature?: number;
  rainfall?: number;
  humidity?: number;
  [key: string]: string | number | undefined;
};

const ParsedRowSchema = z.record(
  z.string(),
  z.union([z.string(), z.number(), z.undefined()]),
);

export function parseCsv(text: string): DataRow[] {
  const result = Papa.parse<Record<string, string>>(text, {
    header: true,
    dynamicTyping: false,
    skipEmptyLines: true,
  });

  if (result.errors?.length) {
    const first = result.errors[0]!;
    throw new Error(`CSV parse error: ${first.message}`);
  }

  const rows: DataRow[] = [];
  for (const raw of result.data) {
    const obj: Record<string, string | number | undefined> = {};
    for (const [key, value] of Object.entries(raw)) {
      const trimmedKey = key.trim();
      const trimmedValue = typeof value === "string" ? value.trim() : value;

      if (trimmedValue === "" || trimmedValue == null) {
        obj[trimmedKey] = undefined;
        continue;
      }

      const asNumber = Number(trimmedValue);
      obj[trimmedKey] =
        Number.isFinite(asNumber) && trimmedValue !== ""
          ? asNumber
          : trimmedValue;
    }

    const validated = ParsedRowSchema.parse(obj);

    const date =
      typeof validated.date === "string" ? validated.date : undefined;
    const temperature =
      typeof validated.temperature === "number"
        ? validated.temperature
        : undefined;
    const rainfall =
      typeof validated.rainfall === "number" ? validated.rainfall : undefined;
    const humidity =
      typeof validated.humidity === "number" ? validated.humidity : undefined;

    rows.push({
      ...validated,
      date,
      temperature,
      rainfall,
      humidity,
    } as DataRow);
  }

  return rows;
}

export type NumericSummary = {
  count: number;
  min: number;
  max: number;
  mean: number;
};

export function summarizeNumeric(
  values: Array<number | undefined>,
): NumericSummary | null {
  const nums = values.filter(
    (v): v is number => typeof v === "number" && Number.isFinite(v),
  );
  if (!nums.length) return null;

  let min = nums[0]!;
  let max = nums[0]!;
  let sum = 0;

  for (const v of nums) {
    if (v < min) min = v;
    if (v > max) max = v;
    sum += v;
  }

  return {
    count: nums.length,
    min,
    max,
    mean: sum / nums.length,
  };
}
