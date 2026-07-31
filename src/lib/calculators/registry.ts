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
import RetirementCalculator from "@/components/calculators/finance/RetirementCalculator";
import InflationCalculator from "@/components/calculators/finance/InflationCalculator";
import BreakEvenCalculator from "@/components/calculators/finance/BreakEvenCalculator";
import CreditCardPayoffCalculator from "@/components/calculators/finance/CreditCardPayoffCalculator";

import BmiCalculator from "@/components/calculators/health/BmiCalculator";
import BmrCalculator from "@/components/calculators/health/BmrCalculator";
import CalorieCalculator from "@/components/calculators/health/CalorieCalculator";
import BodyFatCalculator from "@/components/calculators/health/BodyFatCalculator";
import IdealWeightCalculator from "@/components/calculators/health/IdealWeightCalculator";
import AgeCalculator from "@/components/calculators/health/AgeCalculator";
import PregnancyCalculator from "@/components/calculators/health/PregnancyCalculator";
import SleepCalculator from "@/components/calculators/health/SleepCalculator";
import WaterIntakeCalculator from "@/components/calculators/health/WaterIntakeCalculator";
import MacroCalculator from "@/components/calculators/health/MacroCalculator";
import HeartRateZoneCalculator from "@/components/calculators/health/HeartRateZoneCalculator";

import PercentageCalculator from "@/components/calculators/math/PercentageCalculator";
import AverageCalculator from "@/components/calculators/math/AverageCalculator";
import GcdLcmCalculator from "@/components/calculators/math/GcdLcmCalculator";
import QuadraticCalculator from "@/components/calculators/math/QuadraticCalculator";
import StandardDeviationCalculator from "@/components/calculators/math/StandardDeviationCalculator";
import RatioCalculator from "@/components/calculators/math/RatioCalculator";
import FactorialCalculator from "@/components/calculators/math/FactorialCalculator";
import ScientificNotationCalculator from "@/components/calculators/math/ScientificNotationCalculator";
import LogarithmCalculator from "@/components/calculators/math/LogarithmCalculator";
import PermutationCombinationCalculator from "@/components/calculators/math/PermutationCombinationCalculator";

import UnitConverter from "@/components/calculators/everyday/UnitConverter";
import DateDifferenceCalculator from "@/components/calculators/everyday/DateDifferenceCalculator";
import TimeCalculator from "@/components/calculators/everyday/TimeCalculator";
import CurrencyConverter from "@/components/calculators/everyday/CurrencyConverter";
import FuelCostCalculator from "@/components/calculators/everyday/FuelCostCalculator";
import SpeedDistanceTimeCalculator from "@/components/calculators/everyday/SpeedDistanceTimeCalculator";
import GpaCalculator from "@/components/calculators/everyday/GpaCalculator";
import PaceCalculator from "@/components/calculators/everyday/PaceCalculator";
import TypingSpeedCalculator from "@/components/calculators/everyday/TypingSpeedCalculator";
import AreaCalculator from "@/components/calculators/everyday/AreaCalculator";
import ElectricityBillCalculator from "@/components/calculators/everyday/ElectricityBillCalculator";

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

  // ───────────────────────── NEW: Finance (continued) ─────────────────────────
  {
    slug: "retirement-calculator",
    category: "finance",
    title: "Retirement Calculator",
    seoTitle: "Retirement Calculator - Savings & Income Projection",
    description: "Project how much your retirement savings will grow and estimate your retirement income based on contributions, returns, and withdrawal rate.",
    keywords: ["retirement calculator", "retirement savings calculator", "401k calculator"],
    formula: ["Balance grows each month: balance = balance × (1 + monthlyReturn) + monthlyContribution.", "Retirement income = Final balance × Safe withdrawal rate (e.g. 4%)."],
    howTo: [
      "Enter your current age and target retirement age.",
      "Enter your current savings balance and planned monthly contribution.",
      "Set your expected annual investment return and safe withdrawal rate.",
      "View your projected nest egg and estimated annual/monthly retirement income.",
    ],
    faq: [
      { q: "What is the 4% rule?", a: "The 4% rule is a guideline suggesting that retirees can withdraw 4% of their portfolio in the first year of retirement, adjusting for inflation annually, with a high probability of not outliving their money over 30 years." },
      { q: "Are the projections guaranteed?", a: "No — this assumes a constant annual return, which doesn't reflect real-world market volatility. Use this as a planning tool and consult a financial advisor." },
    ],
    Component: RetirementCalculator,
  },
  {
    slug: "inflation-calculator",
    category: "finance",
    title: "Inflation Calculator",
    seoTitle: "Inflation Calculator - Future Purchasing Power Estimator",
    description: "See how inflation erodes purchasing power over time and what today's money will be worth in the future.",
    keywords: ["inflation calculator", "purchasing power calculator", "future value of money"],
    formula: ["Future cost = Current amount × (1 + inflation rate)^years", "Purchasing power = Current amount / (1 + inflation rate)^years"],
    howTo: [
      "Enter a current dollar amount.",
      "Enter the expected annual inflation rate.",
      "Enter the number of years into the future.",
      "View how much more that item will cost and what your money will feel like in today's terms.",
    ],
    faq: [
      { q: "What is a typical inflation rate?", a: "Historically, many developed economies have averaged 2-3% annual inflation, though rates can vary significantly year to year." },
    ],
    Component: InflationCalculator,
  },
  {
    slug: "break-even-calculator",
    category: "finance",
    title: "Break-Even Calculator",
    seoTitle: "Break-Even Calculator - Find Your Break-Even Point",
    description: "Calculate how many units you need to sell to cover your fixed and variable costs and start making a profit.",
    keywords: ["break even calculator", "break even analysis", "contribution margin calculator"],
    formula: ["Break-even units = Fixed costs / (Price per unit − Variable cost per unit)", "Contribution margin = Price − Variable cost"],
    howTo: [
      "Enter your total fixed costs (rent, salaries, etc.).",
      "Enter the selling price per unit.",
      "Enter the variable cost per unit (materials, shipping, etc.).",
      "View the break-even point in units and revenue.",
    ],
    faq: [
      { q: "What are fixed vs. variable costs?", a: "Fixed costs stay the same regardless of output (rent, insurance). Variable costs change with production volume (materials, packaging, shipping per unit)." },
    ],
    Component: BreakEvenCalculator,
  },
  {
    slug: "credit-card-payoff-calculator",
    category: "finance",
    title: "Credit Card Payoff Calculator",
    seoTitle: "Credit Card Payoff Calculator - How Long to Pay Off Debt",
    description: "Find out how long it will take to pay off your credit card balance and how much interest you'll pay.",
    keywords: ["credit card payoff calculator", "debt payoff calculator", "credit card interest calculator"],
    formula: ["Each month: interest = balance × (APR/12), then balance = balance + interest − payment.", "Repeat until balance reaches zero."],
    howTo: [
      "Enter your current credit card balance.",
      "Enter the annual interest rate (APR) on your card.",
      "Enter how much you plan to pay each month.",
      "View the payoff timeline and total interest cost.",
    ],
    faq: [
      { q: "What if my payment is less than the monthly interest?", a: "Your balance will never decrease — you'll need to increase your monthly payment above the amount of interest accruing each month." },
      { q: "How can I pay off credit card debt faster?", a: "Pay more than the minimum, consider balance transfer cards with lower APR, and avoid adding new charges while paying down the balance." },
    ],
    Component: CreditCardPayoffCalculator,
  },

  // ───────────────────────── NEW: Health (continued) ─────────────────────────
  {
    slug: "sleep-calculator",
    category: "health",
    title: "Sleep Cycle Calculator",
    seoTitle: "Sleep Calculator - Find the Best Bedtime & Wake Time",
    description: "Calculate your ideal bedtime or wake-up time based on 90-minute sleep cycles to wake feeling refreshed.",
    keywords: ["sleep calculator", "sleep cycle calculator", "bedtime calculator"],
    formula: ["Sleep cycle ≈ 90 minutes. Ideal sleep = 4-6 complete cycles (6-9 hours).", "Bedtime = Wake time − (cycles × 90 min) − 15 min fall-asleep time."],
    howTo: [
      "Choose whether you want to find your ideal bedtime or wake-up time.",
      "Enter the time you know (wake time or bedtime) in 24-hour format.",
      "View recommended times for 4, 5, and 6 sleep cycles.",
    ],
    faq: [
      { q: "Why do I feel groggy some mornings?", a: "Waking in the middle of a sleep cycle (especially deep sleep) can cause grogginess. Timing your alarm to the end of a cycle — which this calculator helps with — can help you wake more alert." },
      { q: "Is 6 hours of sleep enough?", a: "Most adults need 7-9 hours. While 4-5 cycles (6-7.5 hours) may work for some, consistently sleeping less than 7 hours is associated with health risks. Consult a healthcare provider for personalized advice." },
    ],
    Component: SleepCalculator,
  },
  {
    slug: "water-intake-calculator",
    category: "health",
    title: "Water Intake Calculator",
    seoTitle: "Water Intake Calculator - Daily Hydration Needs",
    description: "Calculate how much water you should drink per day based on your weight, activity level, and climate.",
    keywords: ["water intake calculator", "hydration calculator", "daily water calculator"],
    formula: ["Base intake ≈ 35ml per kg of body weight.", "Adjusted for activity level (0.9x to 1.5x) and climate (0.9x to 1.3x)."],
    howTo: [
      "Enter your body weight in kilograms.",
      "Select your typical daily activity level.",
      "Select your climate.",
      "View your recommended daily water intake in liters, cups, and fluid ounces.",
    ],
    faq: [
      { q: "Does coffee count toward water intake?", a: "Moderate coffee/tea consumption does contribute to hydration, though water and non-caffeinated beverages are preferable for the bulk of your intake." },
      { q: "Are these recommendations personalized?", a: "This is a general estimate. Individual needs vary based on health conditions, medications, pregnancy, and other factors. Consult a healthcare provider for personalized hydration advice." },
    ],
    Component: WaterIntakeCalculator,
  },
  {
    slug: "macro-calculator",
    category: "health",
    title: "Macro Calculator",
    seoTitle: "Macro Calculator - Daily Protein, Carbs & Fat Targets",
    description: "Calculate your ideal daily macronutrient targets (protein, carbs, and fat) based on your body stats, activity, and goals.",
    keywords: ["macro calculator", "macronutrient calculator", "protein calculator", "iifym calculator"],
    formula: ["Calories from Mifflin-St Jeor BMR × activity factor, adjusted for goal.", "Macros split by chosen ratio: Protein/Carbs = calories × ratio / 4; Fat = calories × ratio / 9."],
    howTo: [
      "Enter your sex, age, height, weight, and activity level.",
      "Choose your goal (lose, maintain, or gain weight).",
      "Choose a macro split style (balanced, low-carb, high-protein, or keto).",
      "View your daily calorie and macronutrient targets in grams.",
    ],
    faq: [
      { q: "What is IIFYM?", a: "IIFYM (If It Fits Your Macros) is a flexible dieting approach where you track macronutrient grams rather than restricting specific foods, allowing dietary freedom within your targets." },
      { q: "Should I adjust macros on rest days?", a: "Some people slightly reduce carbs on rest days and increase them on training days. For most people starting out, consistent daily macros are simpler and effective." },
    ],
    Component: MacroCalculator,
  },
  {
    slug: "heart-rate-zone-calculator",
    category: "health",
    title: "Heart Rate Zone Calculator",
    seoTitle: "Heart Rate Zone Calculator - Training Zones by Age & Resting HR",
    description: "Calculate your five heart rate training zones using the Karvonen method for more effective cardio workouts.",
    keywords: ["heart rate zone calculator", "training zone calculator", "karvonen formula calculator"],
    formula: ["Max HR = 220 − age.", "Heart rate reserve (HRR) = Max HR − Resting HR.", "Zone target = HRR × zone percentage + Resting HR (Karvonen method)."],
    howTo: [
      "Enter your age.",
      "Enter your resting heart rate (measure first thing in the morning).",
      "View your estimated max heart rate and five personalized training zones.",
    ],
    faq: [
      { q: "Why use the Karvonen method instead of simple percentages?", a: "The Karvonen method factors in your resting heart rate, making zones more personalized than simply taking a percentage of max HR. It's especially useful for people with unusually high or low resting heart rates." },
      { q: "Which zone should I train in?", a: "Zone 2 (fat burn) is ideal for building aerobic endurance. Zone 3-4 (cardio/threshold) improves cardiovascular fitness. Zone 5 is for short, intense intervals. A mix of zones is recommended for overall fitness." },
    ],
    Component: HeartRateZoneCalculator,
  },

  // ───────────────────────── NEW: Math (continued) ─────────────────────────
  {
    slug: "factorial-calculator",
    category: "math",
    title: "Factorial Calculator",
    seoTitle: "Factorial Calculator - Calculate n! Instantly",
    description: "Calculate the factorial of any number (n!) along with related permutations and combinations.",
    keywords: ["factorial calculator", "n factorial calculator", "permutations and combinations"],
    formula: ["n! = n × (n−1) × (n−2) × … × 2 × 1", "0! = 1 by definition."],
    howTo: [
      "Enter a non-negative integer (0 to 170).",
      "View the factorial, plus a sample permutation and combination calculation.",
    ],
    faq: [
      { q: "Why is the max 170?", a: "JavaScript's floating-point numbers can't precisely represent values larger than 170! (which exceeds Number.MAX_VALUE). For larger factorials, specialized big-integer libraries are needed." },
      { q: "What is 0! (zero factorial)?", a: "0! = 1 by definition. This convention is consistent with combinatorial identities like C(n,0) = 1." },
    ],
    Component: FactorialCalculator,
  },
  {
    slug: "scientific-notation-calculator",
    category: "math",
    title: "Scientific Notation Converter",
    seoTitle: "Scientific Notation Calculator - Convert Numbers to Scientific & Engineering Notation",
    description: "Convert any number to scientific notation, E notation, and engineering notation instantly.",
    keywords: ["scientific notation calculator", "scientific notation converter", "engineering notation"],
    formula: ["Scientific notation: a × 10^n, where 1 ≤ |a| < 10.", "Engineering notation: a × 10^n, where n is a multiple of 3."],
    howTo: [
      "Enter any number (including decimals and very large/small numbers).",
      "View the number expressed in scientific notation, E notation, and engineering notation.",
    ],
    faq: [
      { q: "What is E notation?", a: "E notation (e.g. 1.23e+5) is a compact way to write scientific notation in computer programs and calculators, where 'e' means '× 10 to the power of'." },
    ],
    Component: ScientificNotationCalculator,
  },
  {
    slug: "logarithm-calculator",
    category: "math",
    title: "Logarithm Calculator",
    seoTitle: "Logarithm Calculator - Log Base N, ln, log₁₀, log₂",
    description: "Calculate the logarithm of any positive number for any base, plus natural log (ln), log base 10, and log base 2.",
    keywords: ["logarithm calculator", "log calculator", "natural log calculator", "log base 2"],
    formula: ["log_b(x) = ln(x) / ln(b)", "ln(x) = log_e(x), where e ≈ 2.71828"],
    howTo: [
      "Enter the value (x) you want to take the logarithm of.",
      "Enter the base (b) for your logarithm.",
      "View the result for your custom base, plus ln, log₁₀, and log₂.",
    ],
    faq: [
      { q: "What is a natural logarithm?", a: "The natural logarithm (ln) uses the mathematical constant e ≈ 2.71828 as its base. It appears naturally in calculus, compound interest, and exponential growth/decay." },
    ],
    Component: LogarithmCalculator,
  },
  {
    slug: "permutation-combination-calculator",
    category: "math",
    title: "Permutation & Combination Calculator",
    seoTitle: "Permutation and Combination Calculator - nPr and nCr",
    description: "Calculate the number of permutations (nPr) and combinations (nCr) for choosing r items from n items.",
    keywords: ["permutation calculator", "combination calculator", "nPr nCr calculator"],
    formula: ["P(n,r) = n! / (n−r)! — order matters", "C(n,r) = n! / [r! × (n−r)!] — order doesn't matter"],
    howTo: [
      "Enter the total number of items (n).",
      "Enter how many items you're choosing (r).",
      "View the number of permutations (order matters) and combinations (order doesn't matter).",
    ],
    faq: [
      { q: "When do I use permutations vs. combinations?", a: "Use permutations when the order of selection matters (e.g. ranking, passwords, arrangements). Use combinations when order doesn't matter (e.g. choosing a committee, lottery numbers)." },
    ],
    Component: PermutationCombinationCalculator,
  },

  // ───────────────────────── NEW: Everyday (continued) ─────────────────────────
  {
    slug: "pace-calculator",
    category: "everyday",
    title: "Running Pace Calculator",
    seoTitle: "Pace Calculator - Running Pace, Speed & Finish Time",
    description: "Calculate your running pace, finish time, or distance from the other two values — for any race or training run.",
    keywords: ["pace calculator", "running pace calculator", "race time calculator"],
    formula: ["Pace = Time / Distance", "Time = Distance × Pace", "Speed = Distance / Time"],
    howTo: [
      "Choose what you want to solve for: pace, time, or distance.",
      "Select your preferred unit (km or miles).",
      "Enter the known values.",
      "View your calculated pace, finish time, or distance.",
    ],
    faq: [
      { q: "What is a good running pace for beginners?", a: "A comfortable conversational pace is typically 6:00-7:30 min/km (10:00-12:00 min/mile) for new runners. The best pace is one you can sustain while building endurance." },
    ],
    Component: PaceCalculator,
  },
  {
    slug: "typing-speed-calculator",
    category: "everyday",
    title: "Typing Speed Test",
    seoTitle: "Typing Speed Test - Check Your WPM & Accuracy",
    description: "Test your typing speed in words per minute (WPM) and measure your accuracy with a quick typing challenge.",
    keywords: ["typing speed test", "wpm test", "typing test online", "words per minute test"],
    formula: ["WPM = Total words typed / Time in minutes.", "Accuracy = Correct characters / Total characters × 100%."],
    howTo: [
      "Read the sample text displayed on screen.",
      "Start typing it as fast and accurately as you can in the text box.",
      "When you reach the end of the text, your WPM, accuracy, and time are displayed.",
      "Click 'Try again' to retake the test.",
    ],
    faq: [
      { q: "What is a good typing speed?", a: "The average typing speed is around 40-45 WPM. Professional typists average 65-75 WPM, and fast typists can exceed 100 WPM." },
      { q: "How can I improve my typing speed?", a: "Practice regularly, learn proper finger placement (touch typing), avoid looking at the keyboard, and focus on accuracy first — speed follows naturally." },
    ],
    Component: TypingSpeedCalculator,
  },
  {
    slug: "area-calculator",
    category: "everyday",
    title: "Area & Perimeter Calculator",
    seoTitle: "Area Calculator - Rectangle, Circle, Triangle & More Shapes",
    description: "Calculate the area and perimeter of common shapes: rectangle, square, circle, triangle, trapezoid, and ellipse.",
    keywords: ["area calculator", "perimeter calculator", "circle area calculator", "triangle area calculator"],
    formula: ["Rectangle: A = length × width", "Circle: A = πr²", "Triangle: A = ½ × base × height", "Trapezoid: A = ½(base1 + base2) × height"],
    howTo: [
      "Select a shape from the dropdown.",
      "Enter the required dimensions.",
      "View the area and perimeter/circumference.",
    ],
    faq: [
      { q: "What units does this use?", a: "The calculator is unit-agnostic — enter dimensions in any consistent unit (cm, meters, feet, etc.) and the result will be in the corresponding square units for area and linear units for perimeter." },
    ],
    Component: AreaCalculator,
  },
  {
    slug: "electricity-bill-calculator",
    category: "everyday",
    title: "Electricity Cost Calculator",
    seoTitle: "Electricity Bill Calculator - Appliance Energy Cost Estimator",
    description: "Estimate how much an appliance costs to run based on its wattage, hours of use, and your electricity rate.",
    keywords: ["electricity cost calculator", "energy cost calculator", "electricity bill calculator", "kwh calculator"],
    formula: ["Energy (kWh) = Watts × Hours × Days / 1000", "Cost = kWh × Rate per kWh"],
    howTo: [
      "Enter the appliance's power consumption in watts (check the label or manual).",
      "Enter how many hours per day you use it.",
      "Enter the number of days.",
      "Enter your electricity rate (found on your utility bill).",
      "View the total energy used and cost.",
    ],
    faq: [
      { q: "Where do I find my electricity rate?", a: "Check your utility bill — it's usually listed as a cost per kWh (kilowatt-hour). In the US, average residential rates are around $0.10-$0.16/kWh, but vary significantly by state and provider." },
      { q: "How can I reduce my electricity bill?", a: "Use energy-efficient appliances (look for Energy Star ratings), unplug devices when not in use, switch to LED bulbs, and adjust thermostat settings." },
    ],
    Component: ElectricityBillCalculator,
  },
];

export function getCalculator(slug: string): CalculatorMeta | undefined {
  return calculators.find((c) => c.slug === slug);
}

export function getCalculatorsByCategory(category: string): CalculatorMeta[] {
  return calculators.filter((c) => c.category === category);
}
