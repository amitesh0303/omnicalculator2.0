import type { CalculatorMeta } from "./types";

import LoanEmiCalculator from "@/components/calculators/finance/LoanEmiCalculator";
import MortgageCalculator from "@/components/calculators/finance/MortgageCalculator";
import CompoundInterestCalculator from "@/components/calculators/finance/CompoundInterestCalculator";
import SimpleInterestCalculator from "@/components/calculators/finance/SimpleInterestCalculator";
import SipCalculator from "@/components/calculators/finance/SipCalculator";
import DiscountCalculator from "@/components/calculators/finance/DiscountCalculator";
import TipCalculator from "@/components/calculators/finance/TipCalculator";
import RoiCalculator from "@/components/calculators/finance/RoiCalculator";
import SalaryCalculator from "@/components/calculators/finance/SalaryCalculator";

import BmiCalculator from "@/components/calculators/health/BmiCalculator";
import BmrCalculator from "@/components/calculators/health/BmrCalculator";
import CalorieCalculator from "@/components/calculators/health/CalorieCalculator";
import BodyFatCalculator from "@/components/calculators/health/BodyFatCalculator";
import IdealWeightCalculator from "@/components/calculators/health/IdealWeightCalculator";
import AgeCalculator from "@/components/calculators/health/AgeCalculator";
import PregnancyCalculator from "@/components/calculators/health/PregnancyCalculator";

import PercentageCalculator from "@/components/calculators/math/PercentageCalculator";
import AverageCalculator from "@/components/calculators/math/AverageCalculator";
import GcdLcmCalculator from "@/components/calculators/math/GcdLcmCalculator";
import QuadraticCalculator from "@/components/calculators/math/QuadraticCalculator";
import StandardDeviationCalculator from "@/components/calculators/math/StandardDeviationCalculator";
import RatioCalculator from "@/components/calculators/math/RatioCalculator";

import UnitConverter from "@/components/calculators/everyday/UnitConverter";
import DateDifferenceCalculator from "@/components/calculators/everyday/DateDifferenceCalculator";
import TimeCalculator from "@/components/calculators/everyday/TimeCalculator";
import CurrencyConverter from "@/components/calculators/everyday/CurrencyConverter";
import FuelCostCalculator from "@/components/calculators/everyday/FuelCostCalculator";
import SpeedDistanceTimeCalculator from "@/components/calculators/everyday/SpeedDistanceTimeCalculator";
import GpaCalculator from "@/components/calculators/everyday/GpaCalculator";

export const calculators: CalculatorMeta[] = [
  // ───────────────────────── Finance ─────────────────────────
  {
    slug: "loan-emi-calculator",
    category: "finance",
    title: "Loan / EMI Calculator",
    seoTitle: "Loan EMI Calculator - Monthly Payment & Interest Estimator",
    description: "Calculate your monthly loan payment (EMI), total interest, and total cost for any personal, auto, or student loan.",
    keywords: ["loan calculator", "emi calculator", "monthly payment calculator", "loan interest calculator"],
    formula: [
      "EMI = P × r × (1 + r)^n / [(1 + r)^n − 1]",
      "Where P = loan principal, r = monthly interest rate (annual rate ÷ 12 ÷ 100), n = number of monthly payments (years × 12).",
    ],
    howTo: [
      "Enter the total loan amount you plan to borrow.",
      "Enter the annual interest rate (APR) offered by your lender.",
      "Enter the loan term in years.",
      "Your estimated monthly payment (EMI), total interest, and total repayment amount update instantly.",
    ],
    faq: [
      { q: "What is EMI?", a: "EMI stands for Equated Monthly Installment — a fixed payment amount a borrower pays a lender each month until the loan is fully repaid, covering both principal and interest." },
      { q: "Does a lower interest rate always mean a lower EMI?", a: "Generally yes, all else equal. A lower annual interest rate reduces the monthly rate used in the EMI formula, which lowers the monthly payment for the same loan amount and term." },
      { q: "Can I pay off my loan faster to save on interest?", a: "Yes. Making extra payments toward the principal reduces the outstanding balance faster, which reduces the total interest paid over the life of the loan." },
    ],
    Component: LoanEmiCalculator,
  },
  {
    slug: "mortgage-calculator",
    category: "finance",
    title: "Mortgage Calculator",
    seoTitle: "Mortgage Calculator - Estimate Monthly Home Payment",
    description: "Estimate your total monthly mortgage payment including principal, interest, property tax, home insurance, and HOA dues.",
    keywords: ["mortgage calculator", "home loan calculator", "monthly mortgage payment", "PITI calculator"],
    formula: [
      "Principal & Interest = L × r × (1+r)^n / [(1+r)^n − 1], where L = loan amount (home price − down payment).",
      "Total monthly payment = Principal & Interest + Property Tax/12 + Home Insurance/12 + HOA dues.",
    ],
    howTo: [
      "Enter the home price and your planned down payment.",
      "Enter the mortgage interest rate and loan term.",
      "Add estimated annual property tax rate, annual home insurance cost, and monthly HOA dues if applicable.",
      "Review your estimated total monthly payment breakdown.",
    ],
    faq: [
      { q: "What is PITI?", a: "PITI stands for Principal, Interest, Taxes, and Insurance — the four components typically included in a monthly mortgage payment." },
      { q: "How much should my down payment be?", a: "A larger down payment reduces your loan amount and monthly payment, and putting down 20% or more on a conventional loan can help you avoid private mortgage insurance (PMI)." },
      { q: "Does this include PMI?", a: "This calculator does not automatically add PMI. If your down payment is below 20%, factor in an estimated PMI cost separately for a more accurate total." },
    ],
    Component: MortgageCalculator,
  },
  {
    slug: "compound-interest-calculator",
    category: "finance",
    title: "Compound Interest Calculator",
    seoTitle: "Compound Interest Calculator - Investment Growth Estimator",
    description: "See how your savings or investments grow over time with compound interest and regular contributions.",
    keywords: ["compound interest calculator", "investment growth calculator", "savings calculator"],
    formula: [
      "A = P(1 + r/n)^(nt) for lump-sum compounding.",
      "With regular contributions, each period's balance = previous balance × (1 + rate per period) + contribution.",
    ],
    howTo: [
      "Enter your initial deposit and expected annual interest rate.",
      "Choose how often interest compounds (monthly, daily, etc.).",
      "Optionally add a regular contribution amount added at each compounding period.",
      "See your projected ending balance, total contributions, and interest earned.",
    ],
    faq: [
      { q: "What is compound interest?", a: "Compound interest is interest calculated on both the initial principal and the accumulated interest from previous periods, causing growth to accelerate over time." },
      { q: "How does compounding frequency affect growth?", a: "More frequent compounding (e.g., daily vs. annually) results in slightly higher returns because interest is calculated and added to the balance more often." },
      { q: "Is this calculator accurate for real investments?", a: "It provides a mathematical estimate assuming a constant rate of return. Real investments fluctuate, so use this as a planning tool rather than a guarantee." },
    ],
    Component: CompoundInterestCalculator,
  },
  {
    slug: "simple-interest-calculator",
    category: "finance",
    title: "Simple Interest Calculator",
    seoTitle: "Simple Interest Calculator - Quick Interest & Total Amount",
    description: "Quickly calculate simple interest earned or owed on a principal amount over a given time period.",
    keywords: ["simple interest calculator", "interest formula calculator"],
    formula: ["Simple Interest = P × r × t, where P = principal, r = annual interest rate (decimal), t = time in years.", "Total amount = P + Interest."],
    howTo: [
      "Enter the principal amount.",
      "Enter the annual interest rate.",
      "Enter the time period in years.",
      "View the total interest and final amount.",
    ],
    faq: [
      { q: "How is simple interest different from compound interest?", a: "Simple interest is calculated only on the original principal for the entire term, while compound interest is calculated on the principal plus previously accumulated interest." },
      { q: "Where is simple interest commonly used?", a: "It's common in short-term loans, certain bonds, and basic savings calculations where interest doesn't compound." },
    ],
    Component: SimpleInterestCalculator,
  },
  {
    slug: "sip-calculator",
    category: "finance",
    title: "SIP / Recurring Investment Calculator",
    seoTitle: "SIP Calculator - Systematic Investment Plan Returns Estimator",
    description: "Estimate the future value of your monthly systematic investment plan (SIP) or recurring investment contributions.",
    keywords: ["sip calculator", "recurring investment calculator", "systematic investment plan"],
    formula: [
      "FV = M × [(1 + r)^n − 1] / r × (1 + r), where M = monthly investment, r = monthly rate of return, n = number of months.",
    ],
    howTo: [
      "Enter how much you plan to invest each month.",
      "Enter the expected annual rate of return.",
      "Enter your investment horizon in years.",
      "View your estimated future value, total invested, and total gains.",
    ],
    faq: [
      { q: "What is a SIP?", a: "A Systematic Investment Plan (SIP) is a method of investing a fixed amount regularly (often monthly) into an investment vehicle such as a mutual fund." },
      { q: "Are SIP returns guaranteed?", a: "No. This calculator assumes a constant annual rate of return for illustration; actual investment returns vary and are not guaranteed." },
    ],
    Component: SipCalculator,
  },
  {
    slug: "discount-calculator",
    category: "finance",
    title: "Discount & Sale Price Calculator",
    seoTitle: "Discount Calculator - Sale Price & Savings Estimator",
    description: "Find the final sale price, amount saved, and tax on any discounted item in seconds.",
    keywords: ["discount calculator", "sale price calculator", "percent off calculator"],
    formula: ["Discount amount = Price × (Discount % / 100)", "Sale price = Price − Discount amount", "Final price = Sale price + (Sale price × Tax %)"],
    howTo: [
      "Enter the original price of the item.",
      "Enter the discount percentage.",
      "Optionally enter your local sales tax rate.",
      "View the amount you save and the final price you'll pay.",
    ],
    faq: [
      { q: "How do I calculate 20% off a price?", a: "Multiply the original price by 0.20 to get the discount amount, then subtract that from the original price to get the sale price." },
    ],
    Component: DiscountCalculator,
  },
  {
    slug: "tip-calculator",
    category: "finance",
    title: "Tip Calculator",
    seoTitle: "Tip Calculator - Split the Bill & Calculate Gratuity",
    description: "Calculate the tip amount and split the total bill evenly among any number of people.",
    keywords: ["tip calculator", "bill splitter", "gratuity calculator"],
    formula: ["Tip amount = Bill × (Tip % / 100)", "Total per person = (Bill + Tip amount) / Number of people"],
    howTo: [
      "Enter your total bill amount.",
      "Enter the tip percentage you'd like to leave.",
      "Enter the number of people splitting the bill.",
      "See the tip amount, total, and amount owed per person.",
    ],
    faq: [
      { q: "What is a standard tip percentage?", a: "In the United States, 15-20% of the pre-tax bill is a common tipping range for restaurant service, though customs vary by country and service quality." },
    ],
    Component: TipCalculator,
  },
  {
    slug: "roi-calculator",
    category: "finance",
    title: "ROI Calculator",
    seoTitle: "ROI Calculator - Return on Investment & Annualized Return",
    description: "Calculate the return on investment (ROI) and annualized return (CAGR) for any investment.",
    keywords: ["roi calculator", "return on investment calculator", "cagr calculator"],
    formula: ["ROI (%) = (Final Value − Initial Investment) / Initial Investment × 100", "Annualized ROI = [(Final / Initial)^(1/years) − 1] × 100"],
    howTo: [
      "Enter your initial investment amount.",
      "Enter the final (current) value of the investment.",
      "Enter how long you held the investment, in years.",
      "See your total ROI, net profit, and annualized return.",
    ],
    faq: [
      { q: "What's the difference between ROI and annualized ROI?", a: "ROI shows total return over the whole holding period, while annualized ROI (CAGR) expresses that return as an equivalent constant yearly growth rate, making it easier to compare investments held for different lengths of time." },
    ],
    Component: RoiCalculator,
  },
  {
    slug: "salary-calculator",
    category: "finance",
    title: "Salary / Take-Home Pay Calculator",
    seoTitle: "Salary Calculator - Take-Home Pay After Tax Estimator",
    description: "Convert your salary between hourly, weekly, monthly, and annual pay periods, and estimate take-home pay after tax.",
    keywords: ["salary calculator", "take home pay calculator", "paycheck calculator", "hourly to salary calculator"],
    formula: ["Annual gross is converted from your chosen pay period.", "Net pay = Annual gross × (1 − estimated tax rate), then divided across each pay period."],
    howTo: [
      "Enter your salary amount and select its pay period (hourly, weekly, monthly, or annual).",
      "Enter your estimated combined tax rate (federal + state + payroll).",
      "Enter your typical weekly hours if paid hourly.",
      "View your estimated take-home pay for every pay period.",
    ],
    faq: [
      { q: "Is this an exact paycheck calculation?", a: "No — this provides an estimate using a flat effective tax rate you specify. Actual withholding depends on your tax bracket, filing status, deductions, and local tax rules." },
    ],
    Component: SalaryCalculator,
  },

  // ───────────────────────── Health ─────────────────────────
  {
    slug: "bmi-calculator",
    category: "health",
    title: "BMI Calculator",
    seoTitle: "BMI Calculator - Body Mass Index Calculator (Metric & Imperial)",
    description: "Calculate your Body Mass Index (BMI) using metric or imperial units and see your weight category.",
    keywords: ["bmi calculator", "body mass index calculator", "weight calculator"],
    formula: ["BMI = weight (kg) / [height (m)]²", "Imperial: BMI = 703 × weight (lb) / [height (in)]²"],
    howTo: [
      "Choose metric or imperial units.",
      "Enter your height and weight.",
      "Your BMI and weight category (underweight, normal, overweight, obese) appear instantly.",
    ],
    faq: [
      { q: "Is BMI an accurate measure of health?", a: "BMI is a useful general screening tool but doesn't directly measure body fat and can be less accurate for athletes, older adults, or people with high muscle mass. Consult a healthcare provider for a complete assessment." },
      { q: "What is a healthy BMI range?", a: "For most adults, a BMI between 18.5 and 24.9 is generally considered a normal weight range, according to standard classifications." },
    ],
    Component: BmiCalculator,
  },
  {
    slug: "bmr-calculator",
    category: "health",
    title: "BMR Calculator",
    seoTitle: "BMR Calculator - Basal Metabolic Rate & Daily Calorie Needs",
    description: "Calculate your Basal Metabolic Rate (BMR) and estimated daily calorie needs (TDEE) based on your activity level.",
    keywords: ["bmr calculator", "basal metabolic rate calculator", "tdee calculator"],
    formula: [
      "Mifflin-St Jeor equation:",
      "Men: BMR = 10W + 6.25H − 5A + 5",
      "Women: BMR = 10W + 6.25H − 5A − 161",
      "(W = weight in kg, H = height in cm, A = age in years)",
      "TDEE = BMR × activity factor",
    ],
    howTo: [
      "Select your sex, then enter your age, height, and weight.",
      "Choose your typical activity level.",
      "View your BMR (calories burned at rest) and TDEE (total daily calories to maintain weight).",
    ],
    faq: [
      { q: "What is BMR?", a: "Basal Metabolic Rate is the number of calories your body needs to maintain basic physiological functions while at complete rest." },
      { q: "What's the difference between BMR and TDEE?", a: "BMR only accounts for resting energy needs, while TDEE (Total Daily Energy Expenditure) also factors in your activity level to estimate total daily calorie needs." },
    ],
    Component: BmrCalculator,
  },
  {
    slug: "calorie-calculator",
    category: "health",
    title: "Calorie Calculator",
    seoTitle: "Calorie Calculator - Daily Calorie Needs for Weight Loss or Gain",
    description: "Find out how many calories you need per day to lose, maintain, or gain weight based on your goals.",
    keywords: ["calorie calculator", "daily calorie intake calculator", "weight loss calculator"],
    formula: ["Maintenance calories (TDEE) are calculated via the Mifflin-St Jeor BMR formula × activity factor.", "Weight loss/gain targets adjust TDEE by ±500 or ±1000 kcal/day to target roughly 1-2 lb of change per week."],
    howTo: [
      "Enter your sex, age, height, weight, and activity level.",
      "Select your goal: lose, maintain, or gain weight.",
      "View your recommended daily calorie target.",
    ],
    faq: [
      { q: "How many calories should I cut to lose weight?", a: "A deficit of about 500 calories per day typically leads to roughly 1 pound of weight loss per week, since 3,500 calories is roughly equivalent to one pound of body fat." },
      { q: "Should I consult a doctor before starting a weight-loss plan?", a: "Yes, especially for significant dietary changes — a healthcare provider or registered dietitian can tailor recommendations to your individual health needs." },
    ],
    Component: CalorieCalculator,
  },
  {
    slug: "body-fat-calculator",
    category: "health",
    title: "Body Fat Percentage Calculator",
    seoTitle: "Body Fat Calculator - U.S. Navy Method Body Fat Percentage",
    description: "Estimate your body fat percentage using the U.S. Navy circumference method.",
    keywords: ["body fat calculator", "body fat percentage calculator", "navy body fat formula"],
    formula: [
      "Men: BF% = 495 / (1.0324 − 0.19077×log10(waist−neck) + 0.15456×log10(height)) − 450",
      "Women: BF% = 495 / (1.29579 − 0.35004×log10(waist+hip−neck) + 0.221×log10(height)) − 450",
    ],
    howTo: [
      "Select your sex.",
      "Measure and enter your neck, waist (and hip, for females) circumference in centimeters, plus your height.",
      "View your estimated body fat percentage.",
    ],
    faq: [
      { q: "How accurate is the Navy body fat method?", a: "It's a widely-used estimation method with reasonable accuracy for most people, but it's less precise than clinical methods like DEXA scans or hydrostatic weighing." },
    ],
    Component: BodyFatCalculator,
  },
  {
    slug: "ideal-weight-calculator",
    category: "health",
    title: "Ideal Weight Calculator",
    seoTitle: "Ideal Weight Calculator - Devine, Robinson, Miller & Hamwi Formulas",
    description: "Estimate your ideal body weight using four popular medical formulas: Devine, Robinson, Miller, and Hamwi.",
    keywords: ["ideal weight calculator", "ideal body weight calculator"],
    formula: [
      "Devine: Men = 50 + 2.3 × (height in inches − 60); Women = 45.5 + 2.3 × (height in inches − 60)",
      "Similar linear formulas are used for Robinson, Miller, and Hamwi with different constants.",
    ],
    howTo: [
      "Select your sex.",
      "Enter your height in centimeters.",
      "Compare ideal weight estimates from four established formulas.",
    ],
    faq: [
      { q: "Why do the formulas give different results?", a: "Each formula was developed from different population studies and datasets, so results vary slightly. They're best used as a general reference range rather than a strict target." },
    ],
    Component: IdealWeightCalculator,
  },
  {
    slug: "age-calculator",
    category: "health",
    title: "Age Calculator",
    seoTitle: "Age Calculator - Calculate Exact Age in Years, Months & Days",
    description: "Calculate your exact age (or age on any date) in years, months, days, weeks, and total days.",
    keywords: ["age calculator", "date of birth calculator", "how old am i"],
    formula: ["Age is calculated by finding the calendar difference in years, months, and days between the birth date and target date."],
    howTo: [
      "Enter your date of birth.",
      "Enter the date you want to calculate your age on (defaults to today).",
      "View your exact age broken down by years, months, days, weeks, and total days.",
    ],
    faq: [
      { q: "Can I calculate my age on a future date?", a: "Yes, simply set the target date to any future date to see how old you will be at that time." },
    ],
    Component: AgeCalculator,
  },
  {
    slug: "pregnancy-due-date-calculator",
    category: "health",
    title: "Pregnancy Due Date Calculator",
    seoTitle: "Pregnancy Due Date Calculator - Estimate Your Due Date",
    description: "Estimate your pregnancy due date and current gestational age based on your last menstrual period (LMP).",
    keywords: ["pregnancy calculator", "due date calculator", "pregnancy due date calculator"],
    formula: ["Naegele's rule: Due date = first day of last menstrual period (LMP) + 280 days (40 weeks)."],
    howTo: [
      "Enter the first day of your last menstrual period.",
      "View your estimated due date, current gestational age, trimester, and estimated conception date.",
    ],
    faq: [
      { q: "How accurate is this due date estimate?", a: "Naegele's rule provides a general estimate assuming a regular 28-day cycle. Only about 5% of babies are born exactly on their due date — your healthcare provider may adjust this based on ultrasound measurements." },
      { q: "Is this a substitute for medical advice?", a: "No. Always consult an OB-GYN or midwife for accurate pregnancy dating and prenatal care." },
    ],
    Component: PregnancyCalculator,
  },

  // ───────────────────────── Math ─────────────────────────
  {
    slug: "percentage-calculator",
    category: "math",
    title: "Percentage Calculator",
    seoTitle: "Percentage Calculator - Percent Of, Percentage Change & More",
    description: "Calculate what X% of Y is, or find the percentage change (increase/decrease) between two numbers.",
    keywords: ["percentage calculator", "percent calculator", "percentage change calculator"],
    formula: ["X% of Y = (X / 100) × Y", "Percentage change = (New − Old) / |Old| × 100"],
    howTo: [
      "Use the first section to find what X percent of a number Y is.",
      "Use the second section to find the percentage increase or decrease between two values.",
    ],
    faq: [
      { q: "How do I calculate a percentage increase?", a: "Subtract the original value from the new value, divide by the original value, then multiply by 100. A positive result is a percentage increase; negative is a decrease." },
    ],
    Component: PercentageCalculator,
  },
  {
    slug: "average-calculator",
    category: "math",
    title: "Average Calculator",
    seoTitle: "Average Calculator - Mean, Median, Min & Max of a Data Set",
    description: "Instantly calculate the mean (average), median, sum, minimum, and maximum of any list of numbers.",
    keywords: ["average calculator", "mean calculator", "median calculator"],
    formula: ["Mean = Sum of all values / Count of values", "Median = the middle value when sorted (or average of two middle values for an even count)"],
    howTo: [
      "Enter a list of numbers separated by commas or spaces.",
      "View the mean, median, sum, count, minimum, and maximum instantly.",
    ],
    faq: [
      { q: "What's the difference between mean and median?", a: "The mean is the sum divided by the count; the median is the middle value of the sorted data. The median is less affected by outliers than the mean." },
    ],
    Component: AverageCalculator,
  },
  {
    slug: "gcd-lcm-calculator",
    category: "math",
    title: "GCD & LCM Calculator",
    seoTitle: "GCD and LCM Calculator - Greatest Common Divisor & Least Common Multiple",
    description: "Find the Greatest Common Divisor (GCD) and Least Common Multiple (LCM) of two or more whole numbers.",
    keywords: ["gcd calculator", "lcm calculator", "greatest common divisor", "least common multiple"],
    formula: ["GCD is found using the Euclidean algorithm.", "LCM(a,b) = |a × b| / GCD(a,b)"],
    howTo: [
      "Enter two or more whole numbers separated by commas or spaces.",
      "View the GCD and LCM of the entered numbers.",
    ],
    faq: [
      { q: "What is the GCD used for?", a: "GCD is commonly used to simplify fractions and solve problems involving common factors." },
      { q: "What is the LCM used for?", a: "LCM is often used to find a common denominator when adding or subtracting fractions, or to solve scheduling/cycle problems." },
    ],
    Component: GcdLcmCalculator,
  },
  {
    slug: "quadratic-equation-calculator",
    category: "math",
    title: "Quadratic Equation Solver",
    seoTitle: "Quadratic Equation Calculator - Solve ax² + bx + c = 0",
    description: "Solve any quadratic equation of the form ax² + bx + c = 0 and find its real or complex roots.",
    keywords: ["quadratic equation calculator", "quadratic formula calculator"],
    formula: ["x = [−b ± √(b² − 4ac)] / 2a", "Discriminant Δ = b² − 4ac determines the nature of the roots."],
    howTo: [
      "Enter the coefficients a, b, and c from your equation ax² + bx + c = 0.",
      "View the roots — two real roots, one repeated root, or two complex roots depending on the discriminant.",
    ],
    faq: [
      { q: "What happens when the discriminant is negative?", a: "A negative discriminant means the equation has no real roots — instead, it has two complex conjugate roots." },
    ],
    Component: QuadraticCalculator,
  },
  {
    slug: "standard-deviation-calculator",
    category: "math",
    title: "Standard Deviation Calculator",
    seoTitle: "Standard Deviation Calculator - Population & Sample Variance",
    description: "Calculate the standard deviation, variance, and mean of a data set for both population and sample data.",
    keywords: ["standard deviation calculator", "variance calculator"],
    formula: ["Population variance = Σ(x − mean)² / N", "Sample variance = Σ(x − mean)² / (n − 1)", "Standard deviation = √variance"],
    howTo: [
      "Enter your data set, separated by commas or spaces.",
      "Choose whether your data represents a full population or a sample.",
      "View the standard deviation, variance, and mean.",
    ],
    faq: [
      { q: "When should I use sample vs. population standard deviation?", a: "Use population standard deviation when your data includes every member of the group you're studying. Use sample standard deviation when your data is a subset used to estimate a larger population's characteristics." },
    ],
    Component: StandardDeviationCalculator,
  },
  {
    slug: "ratio-calculator",
    category: "math",
    title: "Ratio Calculator",
    seoTitle: "Ratio Calculator - Simplify Ratios & Solve Proportions",
    description: "Simplify any ratio to its lowest terms and solve proportions (A:B = C:D) by finding a missing value.",
    keywords: ["ratio calculator", "proportion calculator", "simplify ratio"],
    formula: ["Simplified ratio A:B = (A ÷ GCD(A,B)) : (B ÷ GCD(A,B))", "Proportion: A/B = C/D, solve for the missing term by cross-multiplication."],
    howTo: [
      "Enter values for A and B to simplify that ratio.",
      "Optionally enter C or D (leave one blank) to solve the proportion A:B = C:D.",
    ],
    faq: [
      { q: "How do I simplify a ratio?", a: "Divide both numbers in the ratio by their greatest common divisor (GCD) to express the ratio in its simplest whole-number form." },
    ],
    Component: RatioCalculator,
  },

  // ───────────────────────── Everyday ─────────────────────────
  {
    slug: "unit-converter",
    category: "everyday",
    title: "Unit Converter",
    seoTitle: "Unit Converter - Length, Weight, Temperature & Volume",
    description: "Convert between common units of length, weight, temperature, and volume instantly.",
    keywords: ["unit converter", "length converter", "weight converter", "temperature converter"],
    formula: [
      "Length/weight/volume conversions use fixed multipliers relative to a base unit (meters, kilograms, liters).",
      "Temperature conversions use the standard Celsius/Fahrenheit/Kelvin formulas.",
    ],
    howTo: [
      "Select a category: length, weight, temperature, or volume.",
      "Choose the unit you're converting from and to.",
      "Enter a value to see the converted result instantly.",
    ],
    faq: [
      { q: "How do I convert Celsius to Fahrenheit?", a: "Multiply the Celsius value by 9/5, then add 32. For example, 20°C × 9/5 + 32 = 68°F." },
    ],
    Component: UnitConverter,
  },
  {
    slug: "date-difference-calculator",
    category: "everyday",
    title: "Date Difference Calculator",
    seoTitle: "Date Difference Calculator - Days Between Two Dates",
    description: "Calculate the exact number of years, months, days, and weeks between any two dates.",
    keywords: ["date difference calculator", "days between dates calculator", "date calculator"],
    formula: ["The difference is computed by comparing calendar years, months, and days between the two dates, then converting to total days/weeks/hours."],
    howTo: [
      "Enter a start date and an end date.",
      "View the difference broken down into years, months, and days, plus total days, weeks, and hours.",
    ],
    faq: [
      { q: "Can I calculate the number of days until a future event?", a: "Yes — enter today's date as the start date and the event date as the end date to see the countdown in days." },
    ],
    Component: DateDifferenceCalculator,
  },
  {
    slug: "time-calculator",
    category: "everyday",
    title: "Time Calculator",
    seoTitle: "Time Calculator - Add or Subtract Hours, Minutes & Seconds",
    description: "Add or subtract two time durations given in hours, minutes, and seconds.",
    keywords: ["time calculator", "add time calculator", "time duration calculator"],
    formula: ["Convert both times to total seconds, add or subtract, then convert back to hours, minutes, and seconds."],
    howTo: [
      "Enter the first time duration in hours, minutes, and seconds.",
      "Choose to add or subtract.",
      "Enter the second time duration.",
      "View the resulting total.",
    ],
    faq: [
      { q: "What happens if subtraction results in a negative time?", a: "The calculator will show the absolute value of the result with a negative sign, indicating the second duration was longer than the first." },
    ],
    Component: TimeCalculator,
  },
  {
    slug: "currency-converter",
    category: "everyday",
    title: "Currency Converter",
    seoTitle: "Currency Converter - Convert Between World Currencies",
    description: "Convert amounts between major world currencies using reference exchange rates, or enter your own live rate.",
    keywords: ["currency converter", "exchange rate calculator", "currency calculator"],
    formula: ["Converted amount = Amount × (rate of source currency in USD / rate of target currency in USD), or a custom rate if provided."],
    howTo: [
      "Enter the amount you want to convert.",
      "Select the source and target currencies.",
      "Optionally enter a custom, up-to-date exchange rate for precise results.",
    ],
    faq: [
      { q: "Are the exchange rates live?", a: "No, the built-in rates are static reference values for illustration. For accurate, current conversions, enter today's rate from your bank or a financial data provider in the custom rate field." },
    ],
    Component: CurrencyConverter,
  },
  {
    slug: "fuel-cost-calculator",
    category: "everyday",
    title: "Fuel Cost Calculator",
    seoTitle: "Fuel Cost Calculator - Trip Gas Cost Estimator",
    description: "Estimate how much fuel you'll need and how much it will cost for any road trip.",
    keywords: ["fuel cost calculator", "gas cost calculator", "trip cost calculator"],
    formula: ["Fuel needed = Distance / Fuel efficiency (mpg)", "Total cost = Fuel needed × Price per gallon"],
    howTo: [
      "Enter your trip distance in miles.",
      "Enter your vehicle's fuel efficiency in miles per gallon.",
      "Enter the current price per gallon.",
      "View your estimated total fuel cost and cost per mile.",
    ],
    faq: [
      { q: "How can I reduce fuel costs on a trip?", a: "Maintaining steady speeds, keeping tires properly inflated, reducing excess weight, and avoiding aggressive acceleration can all improve fuel efficiency." },
    ],
    Component: FuelCostCalculator,
  },
  {
    slug: "speed-distance-time-calculator",
    category: "everyday",
    title: "Speed, Distance & Time Calculator",
    seoTitle: "Speed Distance Time Calculator - Solve for Any Variable",
    description: "Solve for speed, distance, or time when you know the other two values.",
    keywords: ["speed distance time calculator", "distance calculator", "speed calculator"],
    formula: ["Speed = Distance / Time", "Distance = Speed × Time", "Time = Distance / Speed"],
    howTo: [
      "Choose which value you want to solve for: time, distance, or speed.",
      "Enter the two known values.",
      "View the calculated result.",
    ],
    faq: [
      { q: "What units should I use?", a: "The calculator is unit-agnostic — just make sure your speed, distance, and time units are consistent with each other (e.g., miles and hours, or kilometers and hours)." },
    ],
    Component: SpeedDistanceTimeCalculator,
  },
  {
    slug: "gpa-calculator",
    category: "everyday",
    title: "GPA Calculator",
    seoTitle: "GPA Calculator - Calculate Your Grade Point Average",
    description: "Calculate your GPA on a 4.0 scale from your course letter grades and credit hours.",
    keywords: ["gpa calculator", "grade point average calculator", "college gpa calculator"],
    formula: ["GPA = Σ(grade points × credits) / Σ(credits)", "Standard 4.0 scale: A=4.0, B=3.0, C=2.0, D=1.0, F=0.0 (with +/- adjustments)."],
    howTo: [
      "Add each course with its letter grade and credit hours.",
      "Add or remove courses as needed.",
      "View your calculated GPA on a 4.0 scale.",
    ],
    faq: [
      { q: "Does this match my school's exact GPA scale?", a: "This uses a standard 4.0 scale with common +/- adjustments. Some schools use slightly different scales, so check with your registrar for official calculations." },
    ],
    Component: GpaCalculator,
  },
];

export function getCalculator(slug: string): CalculatorMeta | undefined {
  return calculators.find((c) => c.slug === slug);
}

export function getCalculatorsByCategory(category: string): CalculatorMeta[] {
  return calculators.filter((c) => c.category === category);
}
