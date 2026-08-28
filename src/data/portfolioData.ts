import { ProjectItem, ExperienceItem, EducationItem, SkillCategory, ContactInfo } from '../types';

export const personalInfo: ContactInfo = {
  name: "AL Mamun Rony",
  title: "Data Analyst",
  location: "Khulna, Bangladesh",
  phone: "+8801943245672",
  email: "almamunrony3@gmail.com",
  linkedinUrl: "https://www.linkedin.com/in/al-mamun-rony-74070a249/",
  portfolioUrl: "https://docs.google.com/spreadsheets/d/1g-e2Y4ao-e4c7KcXDYhpGBbvXkuZySds/edit?usp=drive_link",
  githubUrl: "https://github.com",
};

export const heroData = {
  headline: "AL MAMUN RONY",
  role: "DATA ANALYST",
  tagline: "Turning Data into Actionable Insights.",
  positioning: "Business Analyst | Reporting Analyst | Business Intelligence | Technical Support",
  bioSummary: "I transform raw business, transactional, and operational data into structured information, dynamic interactive dashboards, and strategic business intelligence that empower leadership to make confident, data-driven decisions.",
  coreTechnologies: [
    "Excel",
    "Power Query",
    "Power BI",
    "DAX",
    "SQL",
    "Data Visualization",
    "Business Analytics",
    "MySQL",
    "Pivot Tables"
  ]
};

export const aboutData = {
  headline: "Bridging Analytical Precision with Real-World Business Context",
  paragraphs: [
    "I am a Data Analyst with a rigorous foundation in accounting, business operations, and technical support. My core strength lies in translating complex, unstructured data into clean models, interactive dashboards, and actionable business insights.",
    "Having managed business operations and field-level technical data collection, I understand that data doesn't exist in a vacuum—every metric reflects real transactions, operational workflows, customer behavior, and financial reality.",
    "Whether it's building comprehensive Power BI reports with custom DAX calculations, crafting multi-table SQL queries, or automating spreadsheet transformations with Power Query, I focus on delivering accuracy, clarity, and genuine business value."
  ],
  pillars: [
    {
      title: "Data & Business Analytics",
      description: "Extracting transaction trends, profitability metrics, customer segmentation, and KPI tracking to guide executive decision-making."
    },
    {
      title: "BI & Dashboard Architecture",
      description: "Designing intuitive Power BI & Excel dashboards with dynamic slicers, automated data models, and drill-down visuals."
    },
    {
      title: "Data Integrity & Cleaning",
      description: "Detecting data quality anomalies, standardizing inconsistent records, and maintaining clean ETL pipelines with Power Query and SQL."
    },
    {
      title: "Operational & Field Intelligence",
      description: "Leveraging field data monitoring (mWater, HOBO) and 10 years of business operations management to ensure practical analytical relevance."
    }
  ]
};

export const skillCategories: SkillCategory[] = [
  {
    category: "DATA ANALYTICS",
    iconName: "BarChart3",
    description: "Core analytical methodologies for extracting business value from raw datasets.",
    skills: [
      { name: "Data Analysis", highlight: true, description: "Uncovering patterns, variance, and business drivers" },
      { name: "Data Cleaning", highlight: true, description: "Handling whitespace, typos, duplicates, and missing records" },
      { name: "Data Transformation", highlight: true, description: "Structuring raw transactions for analytical readiness" },
      { name: "Data Visualization", highlight: true, description: "Crafting clear visual stories and charts" },
      { name: "KPI Reporting", highlight: true, description: "Tracking revenue, margin, volume, and performance indicators" },
      { name: "Business Analytics", highlight: true, description: "Connecting numerical trends with strategic business outcomes" }
    ]
  },
  {
    category: "BI & VISUALIZATION",
    iconName: "PieChart",
    description: "Business intelligence tools and calculation engines for dynamic reporting.",
    skills: [
      { name: "Power BI", highlight: true, description: "Interactive report design, relations, and publication" },
      { name: "DAX", highlight: true, description: "Measures, calculated columns, time intelligence, and filtering" },
      { name: "Dashboard Development", highlight: true, description: "Multi-perspective interactive executive dashboards" },
      { name: "Power Pivot", highlight: false, description: "Relational data modeling and high-volume analysis" },
      { name: "Pivot Tables & Charts", highlight: false, description: "Multi-dimensional aggregation and breakdown analysis" }
    ]
  },
  {
    category: "DATA & QUERY",
    iconName: "Database",
    description: "Database querying, data modeling, and automated ETL pipelines.",
    skills: [
      { name: "SQL", highlight: true, description: "Writing structured queries, JOINs, subqueries, and aggregations" },
      { name: "SQL Workbench / MySQL", highlight: true, description: "Database schema exploration, testing, and query execution" },
      { name: "Power Query", highlight: true, description: "Automating data extraction, transformation, and load (ETL)" },
      { name: "Data Modeling", highlight: false, description: "Primary and foreign key relationships, star schemas" }
    ]
  },
  {
    category: "OPERATIONS & TECHNICAL",
    iconName: "Settings",
    description: "Hands-on operational, accounting, and field data monitoring capabilities.",
    skills: [
      { name: "Technical Support", highlight: true, description: "Troubleshooting, sensor reconfiguration, and hardware monitoring" },
      { name: "Data Collection & Monitoring", highlight: true, description: "Field-level data capture using mWater and HOBO software" },
      { name: "Business Operations", highlight: false, description: "Inventory management, vendor relations, and logistics" },
      { name: "Accounting & Financial Records", highlight: false, description: "Cost structures, gross margin calculations, and book balancing" },
      { name: "Reporting & Documentation", highlight: false, description: "Technical observations and formal summary reporting" },
      { name: "Customer Communication", highlight: false, description: "Stakeholder updates and cross-functional team coordination" }
    ]
  }
];

export const experienceData: ExperienceItem[] = [
  {
    title: "Assistant Technical Support Officer",
    organization: "HYSAWA – Magenta Sensor Project",
    projectOrDivision: "Magenta Sensor Project",
    duration: "Aug, 2025 – Present",
    isCurrent: true,
    type: "Technical Support & Data",
    responsibilities: [
      "Conduct regular field visits to monitor sensor status, hardware stability, and field-level operational conditions.",
      "Collect, validate, and review field-level observational data using specialized software tools (mWater and HOBO).",
      "Support monthly data collection workflows, ongoing monitoring schedules, analytical reporting, sensor reconfiguration, and technical troubleshooting.",
      "Analyze field information and telemetry to identify operational bottlenecks and communicate findings clearly to team members and project leads.",
      "Maintain detailed technical observations, maintenance logs, and comprehensive project documentation."
    ],
    dataAnalystConnection: "Directly reinforces core data analyst capabilities: hands-on field data capture, verifying data integrity at the source, resolving data pipeline inconsistencies, and translating technical observations into structured reports for management.",
    toolsAndMethods: ["mWater", "HOBO Software", "Sensor Data Monitoring", "Field Reporting", "Troubleshooting", "Technical Documentation"]
  },
  {
    title: "Manager – Private Farm / Business Operations",
    organization: "Private Farm / Rice Import Business",
    projectOrDivision: "Agricultural Operations & Import Supply Chain",
    duration: "2015 – 2025",
    isCurrent: false,
    type: "Business Operations & Management",
    responsibilities: [
      "Managed day-to-day business and operational activities, encompassing operational records, inventory tracking, labor scheduling, customer accounts, and supplier coordination.",
      "Supported financial and operational decision-making by maintaining rigorous business logs, sales records, cost tracking, and periodic performance reporting.",
      "Coordinated agricultural and import business logistics in a practical, fast-paced field and market environment."
    ],
    dataAnalystConnection: "Provides deep commercial intuition and domain expertise in supply chain, inventory turnover, cost of goods sold, profit margins, and the real-world business context behind numbers.",
    toolsAndMethods: ["Business Record Keeping", "Inventory Management", "Financial Reporting", "Supplier Coordination", "Operational Cost Analysis"]
  }
];

export const projectsData: ProjectItem[] = [
  {
    id: "smartmart-sales-analytics",
    title: "SmartMart Sales Analytics",
    category: "Excel",
    role: "Junior Data Analyst",
    period: "January 1, 2026 – July 31, 2026",
    shortDescription: "End-to-end transactional sales analysis across 1,202 electronics sales records in Bangladesh, uncovering regional revenue concentration and resolving data quality discrepancies.",
    businessProblem: "The business required a structured analytical view of its electronics transactions across regions (Dhaka, Chattogram, Khulna, Rajshahi, Sylhet, Barishal) to identify revenue drivers, product category demand, segment performance, and profitability while rigorously resolving dirty data without altering the raw records.",
    datasetInfo: {
      size: "1,202 sales records (3,071 total units sold)",
      sourceOrType: "Transactional Electronics Sales Data (Bangladesh)",
      fields: ["Order ID", "Order Date", "Region", "Salesperson", "Product", "Category", "Quantity", "Unit Price", "Discount", "Customer Type", "Revenue", "Cost"]
    },
    dataPreparation: [
      "Preserved the raw data worksheet intact and created an isolated staging/query layer.",
      "Identified and corrected regional spelling discrepancies (e.g., standardizing 'Dhakka' into 'Dhaka').",
      "Trimmed erroneous whitespace variations (e.g., standardizing 'Retail ' to 'Retail').",
      "Handled null values and verified calculated fields for Revenue, Total Cost, and Gross Margin."
    ],
    toolsUsed: ["Microsoft Excel", "Power Query", "Pivot Tables", "Pivot Charts", "Data Cleaning", "Data Validation", "Business Reporting"],
    keyAnalysis: [
      "Regional Revenue Analysis: Evaluated revenue across Dhaka, Chattogram, Khulna, Rajshahi, Sylhet, and Barishal.",
      "Category & Product Performance: Assessed 19 products across 7 product categories.",
      "Customer Segmentation: Analyzed transactional volume and revenue across Retail, Wholesale, and Corporate segments.",
      "Financial Metrics: Calculated gross margin and comparative revenue vs. cost distribution."
    ],
    keyInsights: [
      "Dhaka generated the highest revenue among all listed regions, followed by Chattogram and Khulna.",
      "At the product category level, Laptops generated the highest total revenue, followed by Mobile phones and Refrigerators.",
      "Retail customers represented the largest customer segment by transaction volume, followed by Wholesale and Corporate.",
      "Total dataset volume amounted to BDT 128.93M in revenue, BDT 111.19M in cost, generating BDT 17.74M in calculated gross profit."
    ],
    businessValue: [
      "Enables executive leadership to prioritize high-performing regions and top-margin product categories.",
      "Provides actionable customer segment visibility for targeted inventory and marketing strategies.",
      "Demonstrates enterprise-grade data hygiene and automated spreadsheet reporting."
    ],
    skillsDemonstrated: [
      "Data Cleaning & Hygiene",
      "Pivot Table Modeling",
      "Whitespace & Inconsistency Handling",
      "Financial KPI Computation",
      "Business Reporting"
    ],
    metrics: [
      { label: "Total Revenue", value: "BDT 128.93M", detail: "Across 1,202 records" },
      { label: "Gross Profit", value: "BDT 17.74M", detail: "Calculated margin" },
      { label: "Units Sold", value: "3,071 Units", detail: "19 products, 7 categories" },
      { label: "Top Region", value: "Dhaka", detail: "Followed by Chattogram & Khulna" }
    ],
    links: {
      sheetLink: "https://docs.google.com/spreadsheets/d/1g-e2Y4ao-e4c7KcXDYhpGBbvXkuZySds/edit?usp=drive_link",
      github: "https://github.com"
    }
  },
  {
    id: "sql-sales-customer-analytics",
    title: "SQL Sales & Customer Analytics",
    category: "SQL",
    role: "SQL / Data Analytics Project",
    period: "2026",
    shortDescription: "Relational database analysis using MySQL to connect customer, product, and sales tables, extracting top customer contributions, regional concentrations, and monthly revenue trends.",
    businessProblem: "The organization needed a robust relational analytical framework to join siloed customer records, product catalogs, and transactional order tables to answer strategic questions regarding sales trends, regional distribution, and top customer value.",
    datasetInfo: {
      sourceOrType: "Relational Database (`company_db` in MySQL)",
      tables: [
        "Customers (customer_id, customer_name)",
        "Product (product_id, product_name, category)",
        "Sales (order_id, customer, region, product, quantity, sales_amount, order_date)"
      ]
    },
    dataPreparation: [
      "Designed normalized database schema in MySQL (`company_db`).",
      "Configured Primary Keys and Foreign Key constraints to maintain relational integrity.",
      "Optimized query execution paths and refactored nested subqueries for simplified aggregation."
    ],
    toolsUsed: ["MySQL", "SQL Workbench", "Relational Database", "Multi-table JOINs", "Subqueries", "GROUP BY & HAVING", "Aggregations", "Data Modeling"],
    keyAnalysis: [
      "Multi-Table Consolidation: Used INNER and LEFT JOINs to connect customer names and product categories with order line items.",
      "Above-Average Transaction Identification: Applied nested subqueries to filter orders exceeding the global average sales value.",
      "Regional Performance Filtering: Aggregated regional sales with GROUP BY and HAVING clauses to surface high-performing territories.",
      "Monthly Time-Series Analysis: Extracted temporal trends to pinpoint peak transaction months.",
      "Top Customer Ranking: Generated Top 5 Customer rankings ordered by cumulative sales contribution."
    ],
    daxOrSqlHighlights: [
      {
        title: "Multi-Table Consolidation & Aggregation",
        code: `SELECT 
    c.customer_name,
    p.category,
    s.region,
    SUM(s.sales_amount) AS total_sales,
    COUNT(s.order_id) AS total_orders
FROM Sales s
JOIN Customers c ON s.customer_id = c.customer_id
JOIN Product p ON s.product_id = p.product_id
GROUP BY c.customer_name, p.category, s.region
ORDER BY total_sales DESC;`,
        explanation: "Joins 3 normalized tables to provide a consolidated breakdown of sales volume and total value by customer and product category."
      },
      {
        title: "Above-Average Transaction Filter via Subquery",
        code: `SELECT 
    order_id, 
    customer, 
    sales_amount, 
    region 
FROM Sales 
WHERE sales_amount > (
    SELECT AVG(sales_amount) FROM Sales
)
ORDER BY sales_amount DESC;`,
        explanation: "Subquery dynamically computes the benchmark average order value and filters high-impact outlier transactions."
      },
      {
        title: "Top 5 Customers by Sales Contribution",
        code: `SELECT 
    c.customer_name,
    SUM(s.sales_amount) AS total_spent
FROM Sales s
JOIN Customers c ON s.customer_id = c.customer_id
GROUP BY c.customer_name
ORDER BY total_spent DESC
LIMIT 5;`,
        explanation: "Ranks top-tier customers for account prioritization and personalized retention strategies."
      }
    ],
    keyInsights: [
      "North territory emerged as the highest-grossing region generating 3,600 in total sales, followed by South with 2,650.",
      "Together, North and South territories accounted for the vast majority of overall sales volume.",
      "Monthly sales analysis revealed peak revenue concentration in January, followed by steady demand in February and May, with March recording the lowest monthly volume.",
      "Top 5 customer analysis highlighted specific high-value accounts driving a disproportionate share of top-line revenue."
    ],
    businessValue: [
      "Transforms raw relational database tables into decision-ready business intelligence summaries.",
      "Provides structured query templates for automated monthly executive reporting.",
      "Demonstrates mastery of SQL JOINs, subqueries, aggregation, and query performance optimization."
    ],
    skillsDemonstrated: [
      "Relational Data Modeling",
      "Complex SQL Query Writing",
      "Subqueries & CTEs",
      "GROUP BY & Aggregate Logic",
      "Customer Segmentation Querying"
    ],
    metrics: [
      { label: "Top Region (North)", value: "3,600 Sales", detail: "Leading territory" },
      { label: "2nd Region (South)", value: "2,650 Sales", detail: "Strong secondary market" },
      { label: "Peak Month", value: "January", detail: "Highest recorded sales concentration" },
      { label: "Database Tables", value: "3 Normalized", detail: "Customers, Products, Sales" }
    ],
    links: {
      driveLink: "https://drive.google.com/file/d/1Je8A9t4_Xx_xycGy3bgKOcbL2dnvpJ1V/view?usp=drive_link",
      github: "https://github.com"
    }
  },
  {
    id: "power-bi-sales-profitability-dashboard",
    title: "Power BI Sales Performance & Profitability Dashboard",
    category: "Power BI",
    role: "Business Intelligence Developer",
    period: "2026",
    shortDescription: "Interactive multi-perspective BI dashboard evaluating beverage sales performance, gross profit, brand contribution, and regional distribution with dynamic DAX calculations and slicers.",
    businessProblem: "Management faced significant limitations with static reporting spreadsheets, making it cumbersome to dynamically compare sales performance, margins, pricing variations, and brand contributions across divisions and districts over time.",
    datasetInfo: {
      sourceOrType: "Beverage Sales & Distribution Dataset",
      fields: ["Division", "District", "Beverage Brand", "Order Date", "Units Sold", "Unit Price", "Revenue", "Cost", "Gross Profit"]
    },
    dataPreparation: [
      "Imported raw distribution data into Power BI and established structured data model.",
      "Created dynamic date hierarchy for monthly and daily time-series analysis.",
      "Developed robust DAX calculated measures for dynamic aggregation and margin calculation."
    ],
    toolsUsed: ["Microsoft Power BI", "DAX Measures", "Data Modeling", "Data Visualization", "Interactive Slicers", "Time-Series Analysis", "Business Intelligence"],
    keyAnalysis: [
      "Executive KPI Cards: Built 4 core responsive KPI metrics (Total Revenue, Total Profit, Total Units Sold, Average Price).",
      "Interactive Multi-level Slicers: Configured cascading slicers (Division → District → Beverage Brand) for seamless drill-down.",
      "Brand-wise Donut Chart: Visualized relative revenue share across beverage brands.",
      "Revenue vs. Profit Comparative Bar Chart: Highlighted the contrast between high sales volume brands and high margin drivers.",
      "Time-Series Trend Visuals: Implemented monthly and daily tracking to spot temporal spikes and dips."
    ],
    daxOrSqlHighlights: [
      {
        title: "Total Revenue DAX Measure",
        code: `Total Revenue = SUM(Sales[Revenue])`,
        explanation: "Computes total gross revenue responding dynamically to active Division and Brand slicers."
      },
      {
        title: "Total Profit DAX Measure",
        code: `Total Profit = SUM(Sales[Revenue]) - SUM(Sales[Cost])`,
        explanation: "Calculates net gross profitability across selected districts and products."
      },
      {
        title: "Average Selling Price Measure",
        code: `Average Price = DIVIDE([Total Revenue], SUM(Sales[Units Sold]), 0)`,
        explanation: "Evaluates the average realization price per unit sold, handling division by zero gracefully."
      }
    ],
    keyInsights: [
      "Identified top revenue-generating beverage brands while exposing brands with high revenue but lower profit margins.",
      "Enabled instantaneous cross-filtering across geographic divisions and districts for localized performance reviews.",
      "Monthly and daily time-series views revealed distinct seasonal and weekly purchasing cycles.",
      "Provided leadership with an interactive cockpit for pricing strategy, inventory allocation, and regional quota setting."
    ],
    businessValue: [
      "Replaces static reports with a responsive, live decision support system.",
      "Empowers sales directors to evaluate brand profitability side-by-side with raw revenue.",
      "Streamlines executive review meetings with dynamic drill-down capabilities."
    ],
    skillsDemonstrated: [
      "Power BI Dashboard Design",
      "DAX Measure Development",
      "Interactive Slicers & Hierarchies",
      "Comparative Financial Visuals",
      "Time-Series Trend Analysis"
    ],
    metrics: [
      { label: "Core KPIs", value: "4 Metrics", detail: "Revenue, Profit, Volume, Avg Price" },
      { label: "Slicers", value: "Division / District / Brand", detail: "Dynamic cascading filters" },
      { label: "Visuals", value: "Donut, Comparative Bar, Trends", detail: "Multi-perspective views" }
    ],
    links: {
      driveLink: "https://drive.google.com/file/d/1QY66wx3x7n173Dh6gyJEFZMN5lOw9ULQ/view?usp=drive_link",
      github: "https://github.com"
    }
  },
  {
    id: "business-workforce-analytics-dashboard",
    title: "Business HR & Workforce Analytics Dashboard",
    category: "Business Analytics",
    role: "Data Analyst & Dashboard Designer",
    period: "2026",
    shortDescription: "Executive dashboard monitoring 1,233 employees, 9.56M in total salary expenditure, educational demographics, job satisfaction distributions, and work-life balance satisfaction.",
    businessProblem: "Executive leadership needed clear visibility into workforce demographics, compensation allocation, contractor vs. full-time distribution, job satisfaction levels, and work-life balance across service tenures.",
    datasetInfo: {
      size: "1,233 active employees",
      sourceOrType: "Enterprise HR & Payroll Analytics",
      fields: ["Employee ID", "Employment Type", "Gender", "Education Level", "Salary", "Job Satisfaction", "Worklife Balance", "Tenure"]
    },
    dataPreparation: [
      "Consolidated employee records, compensation bands, and survey responses.",
      "Categorized education levels (Bachelor, Master, College, Below College, Doctorate).",
      "Standardized satisfaction scales (Low, Medium, High, Very High) and Work-life Balance metrics."
    ],
    toolsUsed: ["Microsoft Excel", "Power Query", "Pivot Tables", "Pivot Charts", "Power BI", "Workforce Analytics", "KPI Dashboards"],
    keyAnalysis: [
      "Headcount & Compensation KPIs: Tracked 1,233 current employees with total payroll of 9,559,309.00.",
      "Work-Life Balance Distribution: Evaluated satisfaction (Better: 62%, Good: 23%, Best: 10%, Bad: 5%).",
      "Education Level Breakdown: Analyzed employee qualifications with Bachelor's and Master's degrees forming the majority.",
      "Job Satisfaction Matrix: Mapped distribution across Low, Medium, High, and Very High ratings.",
      "Tenure vs. Salary Trajectory: Comparative line trend for Contractor vs. Full-time salary distributions over tenure."
    ],
    keyInsights: [
      "62% of employees reported 'Better' work-life balance, with 23% 'Good' and only 5% reporting 'Bad'.",
      "Bachelor's degree holders represent the largest demographic (473 employees), followed by Master's (342) and College (238).",
      "Job satisfaction is heavily weighted towards High and Very High categories, indicating positive workforce engagement.",
      "Salary curve analysis showed steep compensation acceleration for full-time specialists at senior tenure tiers compared to contractor roles."
    ],
    businessValue: [
      "Provides HR leadership with transparent compensation oversight and retention insights.",
      "Identifies demographic talent pools to inform training, promotion, and recruitment strategies.",
      "Assesses workforce wellness and sentiment through structured survey analysis."
    ],
    skillsDemonstrated: [
      "Demographic Data Segmentation",
      "Payroll & Compensation Analysis",
      "Sentiment & Survey Analytics",
      "Multi-dimensional Pivot Charting",
      "Executive Dashboard Layout"
    ],
    metrics: [
      { label: "Headcount", value: "1,233 Employees", detail: "Active workforce" },
      { label: "Total Payroll", value: "9,559,309.00", detail: "Salary allocation" },
      { label: "Work-Life Balance", value: "95% Favorable", detail: "Better (62%), Good (23%), Best (10%)" },
      { label: "Top Education", value: "Bachelor (473)", detail: "Followed by Master (342)" }
    ],
    links: {
      github: "https://github.com"
    }
  }
];

export const educationData: EducationItem[] = [
  {
    degree: "Master of Business Studies (Accounting)",
    institution: "Govt. B L College",
    location: "Khulna, Bangladesh",
    details: "Advanced postgraduate studies focusing on financial accounting principles, managerial cost accounting, business auditing, financial reporting frameworks, and quantitative business analysis.",
    link: "https://docs.google.com/spreadsheets/d/1g-e2Y4ao-e4c7KcXDYhpGBbvXkuZySds/edit?usp=drive_link"
  },
  {
    degree: "Data Analytics Job Ready Program",
    institution: "Ostad (Live Online Cohort - Batch 16)",
    location: "Online",
    certificateId: "A47110",
    verificationScore: {
      assignment: "100%",
      liveTest: "100%"
    },
    instructors: "Coach: Rashed Munshi | CEO: Abdullah Al Musabbir",
    details: "Comprehensive professional data analytics bootcamp covering practical real-world SQL querying, relational data modeling, Excel advanced business reporting, Power Query automated ETL pipelines, Power BI interactive dashboard architecture, and DAX measures.",
    link: "https://drive.google.com/file/d/1Je8A9t4_Xx_xycGy3bgKOcbL2dnvpJ1V/view?usp=drive_link"
  }
];

export const careerTargetData = {
  headline: "What I'm Looking For",
  subtitle: "Target roles where I can combine analytical tools with business, accounting, and operational domain knowledge.",
  status: "Actively Available for Immediate Opportunities",
  targetRoles: [
    {
      title: "Data Analyst",
      badge: "Primary Role",
      description: "Transforming raw operational and sales data into structured dashboards, identifying key business trends, and building reliable KPI reports."
    },
    {
      title: "Junior Data Analyst",
      badge: "Fast Ramp-Up",
      description: "Collaborating with senior analytics teams on data cleaning, SQL query development, Power BI visual design, and routine reporting."
    },
    {
      title: "Business Analyst",
      badge: "Business + Data",
      description: "Evaluating business processes, analyzing financial margins, and translating stakeholder requirements into analytical solutions."
    },
    {
      title: "Reporting Analyst / BI Developer",
      badge: "Dashboard Focus",
      description: "Building automated Power BI / Excel reports, DAX modeling, data pipelines, and executive performance dashboards."
    },
    {
      title: "Data Operations & Technical Support",
      badge: "Field + Data",
      description: "Monitoring operational data streams, sensor telemetry (mWater/HOBO), maintaining data integrity, and operational reporting."
    }
  ],
  workingPreferences: [
    { label: "Availability", value: "Immediate / Full-time" },
    { label: "Work Modes", value: "Remote / Hybrid / On-site" },
    { label: "Location Base", value: "Khulna / Dhaka, Bangladesh (Open to Global Remote)" },
    { label: "Languages", value: "Bangla (Native), English (Professional Working Proficiency)" }
  ]
};
