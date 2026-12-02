/* ==========================================================================
   Pranjali Yewale — Portfolio Data & Interactive Behavior
   Edit PORTFOLIO_DATA below to add/remove projects, update placeholders,
   or publish verified internship and certification details.
   ========================================================================== */

const PORTFOLIO_DATA = {
  resume: {
    available: true,
    path: './resume/resume.pdf',
  },

  skillGroups: [
    {
      title: 'Programming & Query Languages',
      badge: 'Core',
      badgeClass: 'status-active',
      subgroups: [
        {
          items: ['Python', 'SQL'],
        },
      ],
      note: 'Core languages used for data workflows, scripting, and relational querying.',
    },
    {
      title: 'Data Analysis & Manipulation',
      badge: 'Applied',
      badgeClass: 'status-active',
      subgroups: [
        {
          items: ['NumPy', 'Pandas', 'Microsoft Excel'],
        },
      ],
      note: 'Vectorized numerical computation, dataframe wrangling, and spreadsheet analysis.',
    },
    {
      title: 'Data Visualization & Business Intelligence',
      badge: 'Applied',
      badgeClass: 'status-active',
      subgroups: [
        {
          items: ['Matplotlib', 'Seaborn', 'Power BI', 'Exploratory Data Analysis'],
        },
      ],
      note: 'Statistical plotting, exploratory data analysis, and foundational BI reporting.',
    },
    {
      title: 'Machine Learning',
      badge: 'Implemented',
      badgeClass: 'status-active',
      subgroups: [
        {
          label: 'Core Stack & Evaluation',
          items: ['Scikit-learn', 'Supervised Learning', 'Unsupervised Learning', 'Model Evaluation'],
        },
        {
          label: 'Supervised Learning – Regression',
          items: [
            'Linear Regression',
            'Polynomial Regression',
            'Ridge / Lasso / ElasticNet',
            'Decision Tree Regressor',
            'KNN Regressor',
            'SVM Regressor (SVR)',
            'Bagging & Voting Regressors',
          ],
        },
        {
          label: 'Supervised Learning – Classification',
          items: [
            'Logistic Regression',
            'Decision Tree Classifier',
            'Random Forest',
            'KNN Classifier',
            'SVM Classifier (SVC)',
            'Naive Bayes (Gaussian, Bernoulli, Categorical)',
            'Bagging & Voting Classifiers',
            'AdaBoost & Gradient Boosting',
          ],
        },
        {
          label: 'Unsupervised Learning – Clustering',
          items: ['K-Means Clustering', 'Hierarchical Clustering (Agglomerative)', 'DBSCAN'],
        },
        {
          label: 'Dimensionality Reduction',
          items: ['PCA (Principal Component Analysis)'],
        },
      ],
      note: 'Algorithms verified through hands-on notebooks, hyperparameter tuning, and metric evaluation.',
    },
    {
      title: 'Deep Learning',
      badge: 'Concepts Studied',
      badgeClass: 'status-active',
      subgroups: [
        {
          items: [
            'Artificial Neural Networks',
            'Perceptron',
            'Multilayer Perceptron',
            'Forward Propagation',
            'Backpropagation',
            'Gradient Descent',
            'Neural Network Optimization',
          ],
        },
      ],
      note: 'Foundational neural network mechanics studied and currently being applied.',
    },
    {
      title: 'Frameworks & Development Tools',
      badge: 'Tools & Learning',
      badgeClass: 'status-progress',
      subgroups: [
        {
          label: 'Deep Learning Framework',
          items: [{ name: 'TensorFlow / Keras — Currently Learning', isLearning: true }],
        },
        {
          label: 'Version Control',
          items: ['Git', 'GitHub'],
        },
      ],
      note: 'Actively learning and implementing TensorFlow/Keras alongside Git-based version control.',
    },
  ],

  featuredProjects: [
    {
      id: 'nasa-cmapss-rul',
      priority: 1,
      title: 'NASA C-MAPSS Turbofan Remaining Useful Life Prediction',
      category: 'Machine Learning',
      domain: 'Machine Learning · Predictive Maintenance Regression',
      status: 'Completed',
      statusClass: 'status-completed',
      summary:
        'End-to-end regression pipeline predicting Remaining Useful Life (RUL) in operating cycles for turbofan engines on the NASA C-MAPSS FD001 dataset, paired with a Streamlit CSV upload app.',
      objective:
        'Estimate remaining safe operating cycles from multivariate engine sensor histories using temporal feature engineering and a leakage-safe Scikit-learn pipeline.',
      problemStatement:
        'Raw cycle-by-cycle sensor readings do not directly capture degradation velocity or cumulative wear, requiring engine-grouped time-series feature engineering prior to regression modeling.',
      datasetInfo:
        'NASA C-MAPSS FD001 simulated turbofan degradation dataset (unit_number, cycle, 3 operational settings, and 21 sensor measurements).',
      technologies: [
        'Python',
        'Pandas',
        'NumPy',
        'Scikit-learn',
        'XGBoost',
        'Matplotlib',
        'Seaborn',
        'Joblib',
        'Streamlit',
      ],
      keyImplementation: [
        'Dropped uninformative constant features (op_setting_3, sensor_5, sensor_16) and maintained strict unit_number → cycle chronological ordering.',
        'Engineered 143 temporal features (first differences, 5-cycle & 20-cycle rolling mean/std/min/max, and 20-cycle linear degradation slopes), narrowing to 101 selected features via correlation and redundancy filtering.',
        'Compared Linear Regression, Random Forest, Gradient Boosting, and XGBoost; tuned GradientBoostingRegressor (learning_rate=0.05, max_depth=3, n_estimators=100) using GridSearchCV and GroupKFold.',
        'Packaged StandardScaler and GradientBoostingRegressor inside a serialized Pipeline (rul_pipeline.pkl) and built deployment/app.py in Streamlit to generate features automatically from raw engine CSV uploads.',
      ],
      results:
        'Tuned Gradient Boosting achieved approximately MAE 20.36, RMSE 27.29, and R² 0.798 under the evaluated test setup (benchmarking Linear Regression R² 0.762, Random Forest R² 0.779, XGBoost R² 0.782). Streamlit app code is available in deployment/app.py.',
      contributionNote: '',
      githubUrl: 'https://github.com/pranjali2006/Nasa_rpl_ml_project',
      githubLabel: 'github.com/pranjali2006/Nasa_rpl_ml_project',
      liveDemoUrl: '',
      screenshot: '',
    },
    {
      id: 'customer-churn-ann',
      priority: 2,
      title: 'Customer Churn Prediction using ANN',
      category: 'Deep Learning',
      domain: 'Deep Learning · Binary Classification',
      status: 'In Progress',
      statusClass: 'status-progress',
      summary:
        'Ongoing Artificial Neural Network project predicting bank customer churn (Exited) from 10,000 customer records using TensorFlow and Keras, with baseline validation curves implemented and regularization work planned.',
      objective:
        'Build, train, and evaluate a multilayer Artificial Neural Network to predict customer churn while diagnosing overfitting and improving generalization.',
      problemStatement:
        'Identify customers likely to leave banking services from structured demographic and account attributes (7,963 retained vs. 2,037 churned records).',
      datasetInfo:
        'Churn_Modelling.csv (10,000 records, 14 columns; binary target Exited; located in ANN/tensorflow_keras/).',
      technologies: [
        'Python',
        'TensorFlow',
        'Keras',
        'Pandas',
        'NumPy',
        'Scikit-learn',
        'Matplotlib',
      ],
      keyImplementation: [
        'Inspected class balance and dropped non-predictive identifier columns (RowNumber, CustomerId, Surname), reducing to 10 input features before encoding.',
        'Applied one-hot encoding (pd.get_dummies with drop_first=True) on Geography and Gender, performed an 80:20 train-test split, and standardized features with StandardScaler.',
        'Constructed a baseline Sequential ANN (11 → Dense(3, relu) → Dense(3, relu) → Dense(1, sigmoid); 40 trainable parameters) compiled with Adam and binary cross-entropy.',
        'Trained for 25 epochs with validation_split=0.2, plotted training vs. validation loss and accuracy curves, and recorded 0.853 baseline test accuracy.',
      ],
      results:
        'Currently in progress: baseline model achieves 0.853 test accuracy; ongoing next steps include experimenting with dropout, regularization, and architecture comparisons.',
      contributionNote: 'Ongoing individual project — regularization and tuning experiments in progress.',
      githubUrl: 'https://github.com/pranjali2006/Deep_Learning',
      githubLabel: 'github.com/pranjali2006/Deep_Learning',
      liveDemoUrl: '',
      screenshot: '',
    },
    {
      id: 'ann-logic-gate-simulator',
      priority: 3,
      title: 'ANN Logic Gate Simulator',
      category: 'Deep Learning',
      domain: 'Deep Learning · Neural Networks from Scratch',
      status: 'Completed',
      statusClass: 'status-completed',
      summary:
        'From-scratch NumPy neural network implementation demonstrating how single-layer perceptrons learn AND/OR gates, why linear boundaries fail on XOR, and how a 2-2-1 MLP solves XOR via backpropagation.',
      objective:
        'Implement artificial neurons, gradient descent, forward propagation, and backpropagation directly in Python and NumPy without high-level deep learning frameworks.',
      problemStatement:
        'Demonstrate mathematically and programmatically how single-layer perceptrons model linearly separable boolean functions while non-linear XOR requires a hidden layer.',
      datasetInfo:
        'Synthetic 2-input binary truth tables for AND, OR, and XOR logic gates (4 samples per gate).',
      technologies: ['Python', 'NumPy', 'Matplotlib', 'Jupyter Notebook'],
      keyImplementation: [
        'Implemented a single-layer Perceptron from scratch (percptron_scratch.ipynb) using a step activation function and perceptron weight/bias updates for OR, AND, and XOR failure analysis.',
        'Built a 2-2-1 Multi-Layer Perceptron from scratch (XOR_Gate_MLP.ipynb) with sigmoid activations, forward propagation, MSE loss, and manual backpropagation.',
        'Trained the XOR MLP over 20,000 gradient-descent iterations and plotted the training loss curve across epochs.',
        'Implemented standalone gradient-descent optimization on a single neuron for the OR gate (gradient_descent_scratch.ipynb, 1,000 epochs).',
      ],
      results:
        'XOR MLP converged to predicted binary outputs [0, 1, 1, 0] matching all 4 XOR truth-table targets (100% accuracy on the 4-sample gate dataset).',
      contributionNote: '',
      githubUrl: 'https://github.com/pranjali2006/ANN_logic_gate_stimulator',
      githubLabel: 'github.com/pranjali2006/ANN_logic_gate_stimulator',
      liveDemoUrl: '',
      screenshot: '',
    },
    {
      id: 'heart-disease-prediction',
      priority: 4,
      title: 'Heart Disease Prediction',
      category: 'Machine Learning',
      domain: 'Machine Learning · Healthcare Classification',
      status: 'Completed',
      statusClass: 'status-completed',
      summary:
        'Binary classification workflow predicting heart disease risk (HeartDisease) across 918 clinical records, combining preprocessing pipelines, model comparison, and a local Streamlit prediction app.',
      objective:
        'Build an interpretable supervised classification pipeline and local interactive prediction interface for cardiovascular risk indicators.',
      problemStatement:
        'Classify high-risk vs. low-risk patient profiles across 11 numerical and categorical clinical features (Age, RestingBP, Cholesterol, MaxHR, Oldpeak, ChestPainType, ST_Slope, etc.).',
      datasetInfo:
        'heart.csv (918 records, 12 columns, zero missing values; binary target HeartDisease).',
      technologies: [
        'Python',
        'Pandas',
        'NumPy',
        'Scikit-learn',
        'Matplotlib',
        'Seaborn',
        'Joblib',
        'Streamlit',
      ],
      keyImplementation: [
        'Performed univariate, bivariate, and correlation heatmap EDA across clinical attributes (heart_disease.ipynb).',
        'Built ColumnTransformer and Scikit-learn Pipeline workflows (pipeline.ipynb) combining OneHotEncoder, StandardScaler/MinMaxScaler, and SelectKBest(f_classif).',
        'Trained and compared LogisticRegression and DecisionTreeClassifier(max_depth=6) using accuracy score, confusion matrix, precision, recall, and F1-score.',
        'Serialized heart_model.pkl and scaler.pkl via joblib and created a Streamlit user-input prediction interface (app.py).',
      ],
      results:
        'Evaluated Logistic Regression and Decision Tree Classifier with confusion matrix and classification reports; saved Decision Tree artifacts for local Streamlit inference.',
      contributionNote: '',
      githubUrl: 'https://github.com/pranjali2006/heart_disease_prediction_ml',
      githubLabel: 'github.com/pranjali2006/heart_disease_prediction_ml',
      liveDemoUrl: '',
      screenshot: '',
    },
    {
      id: 'email-spam-detection',
      priority: 5,
      title: 'Email Spam Detection',
      category: 'Machine Learning',
      domain: 'Machine Learning · NLP Text Classification',
      status: 'Completed',
      statusClass: 'status-completed',
      summary:
        'NLP classification pipeline classifying emails as Spam or Ham across 5,572 Kaggle messages, featuring text cleaning, TF-IDF + Logistic Regression, threshold tuning, and a Streamlit UI.',
      objective:
        'Detect spam messages accurately on an imbalanced email dataset while tuning probability thresholds to reduce missed spam (false negatives).',
      problemStatement:
        'High overall accuracy on imbalanced email data (4,825 Ham vs. 747 Spam) can mask low spam recall at the default 0.50 cutoff.',
      datasetInfo:
        'Kaggle email spam dataset (email.csv; 5,573 raw rows, 5,572 valid records: 4,825 Ham and 747 Spam).',
      technologies: [
        'Python',
        'Pandas',
        'NumPy',
        'NLTK',
        'Scikit-learn',
        'TF-IDF',
        'Pickle',
        'Matplotlib',
        'Seaborn',
        'Streamlit',
      ],
      keyImplementation: [
        'Implemented text normalization in deployment/preprocessing.py (lowercasing, NLTK English stopword removal, and punctuation stripping).',
        'Explored class imbalance, message length, and word count distributions, then built a Scikit-learn Pipeline combining TfidfVectorizer and LogisticRegression on a stratified 80:20 split.',
        'Evaluated baseline threshold 0.5 (~96% accuracy, 0.72 spam recall, 42 false negatives) and compared thresholds 0.5, 0.4, 0.3, and 0.2.',
        'Selected final threshold 0.3, serialized the pipeline + threshold into spam_model.pkl, and built a Streamlit interface (deployment/app.py) reporting Spam/Safe probabilities.',
      ],
      results:
        'Tuning the decision threshold from 0.5 to 0.3 increased spam recall from 72% to 85% (0.96 spam precision, 0.90 spam F1-score, 5 false positives).',
      contributionNote: '',
      githubUrl: 'https://github.com/pranjali2006/email_spam_detection_project',
      githubLabel: 'github.com/pranjali2006/email_spam_detection_project',
      liveDemoUrl: '',
      screenshot: '',
    },
    {
      id: 'online-purchase-intention',
      priority: 6,
      title: 'Online Purchase Intention Prediction',
      category: 'Machine Learning',
      domain: 'Machine Learning · Classification & Leakage Control',
      status: 'Completed',
      statusClass: 'status-completed',
      summary:
        'Supervised classification project on 12,330 UCI online shopping sessions predicting visitor purchase completion using a leakage-safe Scikit-learn pipeline, Logistic Regression, and threshold tuning.',
      objective:
        'Predict whether an e-commerce browsing session results in a purchase while preventing target leakage and addressing class imbalance.',
      problemStatement:
        'Standard accuracy favors majority-class predictions (84.51% non-purchase sessions), requiring threshold evaluation and leakage-free preprocessing.',
      datasetInfo:
        'UCI Online Shoppers Purchasing Intention Dataset (online_shoppers_intention.csv; 12,330 records, 18 columns; target renamed to purchase).',
      technologies: [
        'Python',
        'Pandas',
        'NumPy',
        'Scikit-learn',
        'Matplotlib',
        'Seaborn',
        'Jupyter Notebook',
      ],
      keyImplementation: [
        'Conducted missing-value, duplicate, and 3-stage EDA checks; explicitly excluded page_value from model features to prevent potential data leakage.',
        'Built a Pipeline combining ColumnTransformer (StandardScaler + OneHotEncoder(handle_unknown="ignore")) with LogisticRegression(max_iter=1000) using stratified train/validation/test splits.',
        'Interpreted fitted log-odds coefficients and compared model behavior against a DummyClassifier(strategy="most_frequent") baseline (84.51% accuracy).',
        'Evaluated validation thresholds (0.2, 0.3, 0.5, 0.7) and selected 0.2 to prioritize purchase recall on imbalanced sessions.',
      ],
      results:
        'On unseen test data at threshold 0.2, Logistic Regression achieved ROC-AUC 0.734, Recall 59.42%, Specificity 72.70%, Precision 28.52%, F1-score 38.54%, and Accuracy 70.64%.',
      contributionNote: '',
      githubUrl: 'https://github.com/pranjali2006/online-purchase-intention-prediction_AD3354',
      githubLabel: 'github.com/pranjali2006/online-purchase-intention-prediction_AD3354',
      liveDemoUrl: '',
      screenshot: '',
    },
    {
      id: 'bike-rental-demand',
      priority: 7,
      title: 'Bike Rental Demand Prediction',
      category: 'Machine Learning',
      domain: 'Machine Learning · Regression & Diagnostics',
      status: 'Completed',
      statusClass: 'status-completed',
      summary:
        'Hourly bike rental regression project on the UCI Bike Sharing dataset featuring cyclical hour encoding, manual Normal Equation verification against Scikit-learn, and VIF multicollinearity diagnostics.',
      objective:
        'Predict hourly total bike rentals from temporal, calendar, and weather attributes while verifying linear regression math and assumptions.',
      problemStatement:
        'Capture periodic hourly demand patterns and compare single-feature vs. multi-feature linear regression on chronological test splits.',
      datasetInfo:
        'UCI Machine Learning Repository Bike Sharing Dataset (hour.csv and cleaned_bike_data.csv; 2011–2012 hourly rental records).',
      technologies: [
        'Python',
        'Pandas',
        'NumPy',
        'Scikit-learn',
        'Statsmodels',
        'Matplotlib',
        'Seaborn',
        'Jupyter Notebook',
      ],
      keyImplementation: [
        'Cleaned raw hourly records, inspected outliers, and engineered cyclical time features (hour_sin, hour_cos) alongside OneHotEncoder weather conditions and StandardScaler.',
        'Applied a chronological 80:20 train-test split (shuffle=False) and computed Linear Regression coefficients manually via the Normal Equation to verify Scikit-learn outputs.',
        'Compared a single-feature temperature baseline against Multiple Linear Regression incorporating time, calendar, holiday, and weather predictors.',
        'Conducted residual distribution plotting and Variance Inflation Factor (VIF) multicollinearity analysis using Statsmodels.',
      ],
      results:
        'Multiple Linear Regression improved test performance over the single-feature baseline (R² 0.4293, Adjusted R² 0.4270, MAE 125.48, RMSE 166.56 vs. baseline R² 0.0120, RMSE 219.16).',
      contributionNote: '',
      githubUrl: 'https://github.com/pranjali2006/Rental_Hourly_bike_prediction_Project_AD3354',
      githubLabel: 'github.com/pranjali2006/Rental_Hourly_bike_prediction_Project_AD3354',
      liveDemoUrl: '',
      screenshot: '',
    },
  ],

  additionalProjects: [
    {
      id: 'road-accident-analysis',
      title: 'Road Accident Analysis',
      category: 'Data Analytics',
      domain: 'Data Analytics · Python, SQLite & Power BI',
      status: 'Completed',
      statusClass: 'status-completed',
      summary:
        'Multi-stage traffic casualty analysis combining 4 Python EDA notebooks, SQLite validation queries, and an interactive Power BI dashboard.',
      objective:
        'Identify severity patterns and environmental, human, infrastructure, and temporal risk factors across road accident records.',
      problemStatement:
        'Transform raw traffic collision records (Road.csv) into validated SQL aggregations and visual KPI dashboards.',
      datasetInfo: 'Road.csv and cleaned_accident_data.csv stored with SQLite schema (sql/road_accident.db).',
      technologies: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'SQL (SQLite)', 'Power BI'],
      keyImplementation: [
        'Completed data understanding, univariate, bivariate, and multivariate EDA across 4 Jupyter notebooks.',
        'Built a SQLite database (road_accident.db) and wrote analytical SQL queries (queries.sql) grouping accidents by severity, driving experience, weather, lighting, road surface, and day of week.',
        'Built an interactive Power BI dashboard (accident dashboard.pbix) highlighting key risk trends.',
      ],
      results:
        'Documented key findings showing ~85% slight-injury share and elevated severe/fatal severity concentration under poor lighting, adverse weather, and night/weekend hours.',
      contributionNote: '',
      githubUrl: 'https://github.com/pranjali2006/road_accident_analysis',
      githubLabel: 'github.com/pranjali2006/road_accident_analysis',
      liveDemoUrl: '',
      screenshot: '',
    },
    {
      id: 'credit-card-fraud-eda',
      title: 'Credit Card Fraud Detection EDA',
      category: 'Data Analytics',
      domain: 'Data Analytics · Exploratory Data Analysis',
      status: 'Completed',
      statusClass: 'status-completed',
      summary:
        'Univariate, bivariate, and multivariate exploratory analysis of Kaggle credit card transactions investigating class imbalance, skewed amounts, and fraud-separating features.',
      objective:
        'Profile transaction distributions and identify anomalies separating fraudulent transactions from legitimate activity prior to modeling.',
      problemStatement:
        'Understand extreme class imbalance, transaction amount skewness, and anonymized PCA feature behavior in financial transaction logs.',
      datasetInfo: 'Kaggle Credit Card Fraud Detection Dataset (notebook/data.ipynb + saved plots in images/).',
      technologies: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'Jupyter Notebook'],
      keyImplementation: [
        'Performed univariate profiling of transaction amounts, time fluctuations, and class imbalance.',
        'Analyzed bivariate feature separation via boxplots and distributions, identifying strong separation in V11, V4, V16, V12, V10, and V17.',
        'Generated multivariate correlation heatmaps and visual summaries exported to images/.',
      ],
      results:
        'Documented class imbalance, right-skewed transaction amounts with outliers, temporal variation, and key candidate predictors for downstream fraud modeling.',
      contributionNote: '',
      githubUrl: 'https://github.com/pranjali2006/credit_card_fraud_detection',
      githubLabel: 'github.com/pranjali2006/credit_card_fraud_detection',
      liveDemoUrl: '',
      screenshot: '',
    },
    {
      id: 'powerbi-dashboard-portfolio',
      title: 'Power BI Dashboard Portfolio',
      category: 'Data Analytics',
      domain: 'Data Analytics · Business Intelligence',
      status: 'Completed',
      statusClass: 'status-completed',
      summary:
        'Collection of Power BI dashboards (.pbix files and visual exports) created across internship and self-directed analytics work using Power Query and DAX.',
      objective:
        'Design interactive KPI dashboards and visual reports from cleaned Excel and CSV datasets.',
      problemStatement:
        'Organize raw operational and analytical tables into interactive business intelligence views for non-technical stakeholders.',
      datasetInfo: 'Excel and CSV source tables transformed via Power Query across multiple .pbix workbooks.',
      technologies: ['Microsoft Power BI', 'Power Query', 'DAX', 'Microsoft Excel'],
      keyImplementation: [
        'Cleaned and shaped tabular datasets using Power Query transformations.',
        'Implemented calculated DAX measures and KPI cards for interactive filtering.',
        'Organized separate folders for internship dashboards and personal learning dashboards (accident, project 1, project 2).',
      ],
      results:
        'Delivered reusable .pbix workbooks and 14 dashboard visual captures documented in the repository.',
      contributionNote: '',
      githubUrl: 'https://github.com/pranjali2006/Dashboard_learning',
      githubLabel: 'github.com/pranjali2006/Dashboard_learning',
      liveDemoUrl: '',
      screenshot: '',
    },
    {
      id: 'simple-house-price-prediction',
      title: 'Simple House Price Prediction',
      category: 'Machine Learning',
      domain: 'Machine Learning · Simple Linear Regression',
      status: 'Completed',
      statusClass: 'status-completed',
      summary:
        'Introductory supervised regression study estimating house prices from living area (sqft_living) across 4,600 records, transparently diagnosing single-feature model limitations.',
      objective:
        'Implement and critically evaluate a single-feature Linear Regression baseline from EDA through standardized prediction.',
      problemStatement:
        'Test how much house price variance can be explained by sqft_living alone before moving to multi-feature models.',
      datasetInfo: 'data.csv (4,600 rows, 18 columns, zero missing values; target price, feature sqft_living).',
      technologies: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'Scikit-learn', 'Jupyter Notebook'],
      keyImplementation: [
        'Inspected feature correlations with price and selected sqft_living (correlation ≈ 0.4304).',
        'Visualized price distributions, boxplots, and scatter relationships prior to an 80:20 train-test split.',
        'Scaled the feature with StandardScaler, trained LinearRegression, and evaluated MAE, MSE, RMSE, and R².',
      ],
      results:
        'Reported honest baseline metrics (R² 0.0291, MAE 225,375.25, RMSE 995,089.99), demonstrating that one feature is insufficient for accurate housing price prediction.',
      contributionNote: '',
      githubUrl: 'https://github.com/pranjali2006/ML_House_price_prediction',
      githubLabel: 'github.com/pranjali2006/ML_House_price_prediction',
      liveDemoUrl: '',
      screenshot: '',
    },
    {
      id: 'adult-census-preprocessing',
      title: 'Adult Census Income Preprocessing & EDA',
      category: 'Data Analytics',
      domain: 'Data Analytics · Data Cleaning & Preprocessing',
      status: 'Completed',
      statusClass: 'status-completed',
      summary:
        'Structured data-preparation and exploratory analysis pipeline on the Adult Census Income dataset covering missing values, IQR outlier detection, encoding, and scaling.',
      objective:
        'Prepare messy real-world census attributes for downstream machine learning classification.',
      problemStatement:
        'Address missing values, duplicate rows, skewed numerical outliers, and mixed categorical/numerical columns before modeling.',
      datasetInfo: 'adult.csv (Adult Census Income dataset; notebook ML_CIE-1.ipynb).',
      technologies: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'Scikit-learn'],
      keyImplementation: [
        'Performed missing-value analysis, duplicate checks, and univariate/distribution EDA.',
        'Detected statistical outliers in numerical features such as Age using the Interquartile Range (IQR) method.',
        'Applied LabelEncoder for categorical attributes and StandardScaler for numerical standardization.',
      ],
      results:
        'Produced a cleaned, encoded, and standardized feature matrix ready for supervised classification.',
      contributionNote: '',
      githubUrl: 'https://github.com/pranjali2006/ML_adult_census_preprocessing_',
      githubLabel: 'github.com/pranjali2006/ML_adult_census_preprocessing_',
      liveDemoUrl: '',
      screenshot: '',
    },
    {
      id: 'daily-temperature-analyzer',
      title: 'Daily Temperature Analyzer',
      category: 'Data Analytics',
      domain: 'Data Analytics · NumPy Array Computing',
      status: 'Completed',
      statusClass: 'status-completed',
      summary:
        'Focused Python and NumPy notebook applying array operations to compute average, minimum, and maximum statistics on daily temperature series.',
      objective:
        'Practice vectorized NumPy numerical aggregation on structured daily temperature arrays.',
      problemStatement:
        'Compute summary weather statistics cleanly using NumPy arrays rather than manual Python loops.',
      datasetInfo: 'Daily temperature array inputs inside temperature_analyzer_numpy.ipynb.',
      technologies: ['Python', 'NumPy', 'Google Colab'],
      keyImplementation: [
        'Structured daily temperature observations as NumPy arrays.',
        'Implemented vectorized average, minimum, and maximum temperature calculations.',
      ],
      results:
        'Completed foundational NumPy computation notebook verifying array-based aggregations.',
      contributionNote: '',
      githubUrl: 'https://github.com/pranjali2006/daily-temperature-analyzer',
      githubLabel: 'github.com/pranjali2006/daily-temperature-analyzer',
      liveDemoUrl: '',
      screenshot: '',
    },
    {
      id: 'book-store-web-scraping',
      title: 'Book Store Web Scraping',
      category: 'Applied Development',
      domain: 'Applied Development · Python Web Scraping',
      status: 'Completed',
      statusClass: 'status-completed',
      summary:
        'Automated Python web scraper extracting book titles, prices, star ratings, and stock availability from books.toscrape.com into structured Pandas tables.',
      objective:
        'Collect structured catalog records from HTML pages using HTTP requests and DOM parsing.',
      problemStatement:
        'Convert semi-structured e-commerce HTML listings into clean tabular datasets for analysis.',
      datasetInfo: 'Extracted catalog records scraped from books.toscrape.com.',
      technologies: ['Python', 'Requests', 'BeautifulSoup', 'Pandas'],
      keyImplementation: [
        'Fetched HTML catalog pages programmatically using requests.',
        'Parsed HTML elements with BeautifulSoup to extract title, price, rating, and stock status fields into Pandas.',
      ],
      results:
        'Successfully extracted and structured book catalog attributes for downstream analysis.',
      contributionNote: '',
      githubUrl: 'https://github.com/pranjali2006/Web_scrapping',
      githubLabel: 'github.com/pranjali2006/Web_scrapping',
      liveDemoUrl: '',
      screenshot: '',
    },
    {
      id: 'railway-reservation-system',
      title: 'Railway Reservation System',
      category: 'Applied Development',
      domain: 'Applied Development · Interactive Gradio App',
      status: 'Completed',
      statusClass: 'status-completed',
      summary:
        'Interactive Python and Gradio reservation interface supporting user login, train schedule lookup, seat-type ticket booking, cancellation with seat restoration, and booking logs.',
      objective:
        'Build a multi-tab interactive booking prototype using Python, Pandas DataFrames, and Gradio.',
      problemStatement:
        'Provide stateful train seat availability tracking and ticket management inside a simple browser UI.',
      datasetInfo: 'In-memory Pandas train schedule and booking state tables (pbl_project_rrs.ipynb).',
      technologies: ['Python', 'Pandas', 'Gradio'],
      keyImplementation: [
        'Built user login validation and multi-tab Gradio UI components.',
        'Implemented train timetable/availability views, ticket booking by seat class, and ticket cancellation restoring available seats.',
      ],
      results:
        'Completed interactive PBL prototype runnable locally via Gradio (temporary gradio.live share link in README has expired).',
      contributionNote: '',
      githubUrl: 'https://github.com/pranjali2006/Railway_Reservation_System',
      githubLabel: 'github.com/pranjali2006/Railway_Reservation_System',
      liveDemoUrl: '',
      screenshot: '',
    },
    {
      id: 'krushimitra',
      title: 'KrushiMitra',
      category: 'Applied Development',
      domain: 'Applied Development · Internship Contribution',
      status: 'Internship Contribution',
      statusClass: 'status-active',
      summary:
        'Collaborative agriculture intelligence platform where I contributed to backend data collection, Python web scraping, data cleaning/validation, and structured JSON/Excel pipelines across Maharashtra.',
      objective:
        'Organize structured agricultural datasets reliably to support platform analytics and information delivery.',
      problemStatement:
        'Collect, standardize, and validate heterogeneous agricultural records from public sources for downstream platform use.',
      datasetInfo: 'Internal agricultural datasets across Maharashtra (private/internal internship project).',
      technologies: ['Python', 'Web Scraping', 'JSON', 'Microsoft Excel', 'Data Pipelines'],
      keyImplementation: [
        'Developed Python-based web scraping scripts for structured agricultural data extraction.',
        'Performed data cleaning, validation, and standardization across Maharashtra agricultural records.',
        'Structured outputs into reusable JSON and Excel datasets through repeatable backend data pipelines.',
      ],
      results:
        'Delivered validated, structured backend datasets supporting the collaborative KrushiMitra platform.',
      contributionNote:
        'Collaborative internship project — points above reflect my individual backend data collection and processing contributions.',
      githubUrl: '',
      githubLabel: 'Private / Internal Internship Project',
      liveDemoUrl: '',
      screenshot: '',
    },
    {
      id: 'zila-valley',
      title: 'Zila Valley',
      category: 'Applied Development',
      domain: 'Applied Development · Internship Contribution',
      status: 'Internship Contribution',
      statusClass: 'status-active',
      summary:
        'Collaborative agriculture intelligence platform and economic dashboard where I contributed research and configuration-driven data pipelines for geography, irrigation, commodity, and market datasets.',
      objective:
        'Source, validate, and standardize public agricultural and economic market indicators into dashboard-ready datasets.',
      problemStatement:
        'Consolidate fragmented public and official agriculture, irrigation, and commodity-arrival datasets into consistent schemas.',
      datasetInfo: 'Public and official geography, agriculture, irrigation, commodity, and market-arrival datasets (private internship project).',
      technologies: ['Python', 'SQL', 'JSON', 'Microsoft Excel', 'Power BI', 'Data Pipelines'],
      keyImplementation: [
        'Researched and identified reliable public and official sources for geography, agriculture, irrigation, and market indicators.',
        'Built configuration-driven extraction, validation, and standardization pipelines outputting JSON intermediate storage.',
        'Prepared structured agricultural commodity and market-arrival datasets ready for the Zila Valley Economic Dashboard.',
      ],
      results:
        'Supplied clean, standardized, dashboard-ready datasets for the collaborative Zila Valley platform and economic dashboard.',
      contributionNote:
        'Collaborative internship project — points above reflect my individual research and data-engineering contributions.',
      githubUrl: '',
      githubLabel: 'Private / Internal Internship Project',
      liveDemoUrl: '',
      screenshot: '',
    },
  ],

  internships: [
    {
      id: 'exp-dasp',
      role: 'Data Analyst Intern',
      organization: 'DASP Digital Pvt. Ltd.',
      location: 'Pune, Maharashtra',
      status: 'Internship · Completed',
      statusClass: 'status-completed',
      timeline: 'July 2026 – October 2026',
      overview:
        'Built automated Python data extraction, cleaning, SQL querying, and BI reporting workflows supporting real-world data analytics and agriculture-intelligence pipelines.',
      responsibilities: [
        'Automated Python-based data extraction, web scraping, cleaning, and validation pipelines for structured datasets.',
        'Executed SQL queries for data retrieval, aggregation, and analytical validation.',
        'Built Microsoft Power BI and Microsoft Excel reporting workflows to track operational metrics.',
        'Contributed backend data collection, JSON/Excel organization, and configuration-driven data workflows for collaborative projects (KrushiMitra and Zila Valley).',
      ],
      technologies: ['Python', 'SQL', 'Web Scraping', 'Power BI', 'Microsoft Excel', 'JSON'],
      certificateUrl: '',
    },
    {
      id: 'exp-gadget-dash',
      role: 'Development Intern',
      organization: 'Gadget Dash',
      location: 'Remote',
      status: 'Internship · Completed',
      statusClass: 'status-completed',
      timeline: 'January 2026 – February 2026',
      overview:
        'Developed full-stack web application modules and AI-assisted tools spanning frontend interfaces, backend logic, and relational databases.',
      responsibilities: [
        'Built AI-assisted web applications, including a Student Attendance Management System and an AI Interviewer tool.',
        'Developed backend and frontend modules for interactive application workflows.',
        'Implemented database-backed features and web interfaces using Python, PHP, MySQL, JavaScript, HTML, and CSS.',
        'Managed source code changes and collaborative workflows using Git.',
      ],
      technologies: ['Python', 'PHP', 'MySQL', 'JavaScript', 'HTML', 'CSS', 'Git'],
      certificateUrl: '',
    },
    {
      id: 'exp-affinity',
      role: 'Junior Data Analyst Intern',
      organization: 'Affinity Automation',
      location: 'Pune, Maharashtra',
      status: 'Internship · Completed',
      statusClass: 'status-completed',
      timeline: 'June 2025 – July 2025',
      overview:
        'Analyzed business operations data and built automated spreadsheet reporting and KPI dashboards to support operational visibility.',
      responsibilities: [
        'Analyzed business operations datasets using Advanced Microsoft Excel.',
        'Created automated KPI dashboards to track key operational metrics.',
        'Prepared structured executive summaries and reporting outputs.',
      ],
      technologies: ['Microsoft Excel', 'KPI Dashboards', 'Data Analysis', 'Operational Reporting'],
      certificateUrl: '',
    },
  ],

  training: [
    {
      id: 'train-dataspy',
      title: 'AI & Data Science Trainee',
      provider: 'DataSpy Technologies',
      location: 'Remote',
      duration: 'September 2025 – November 2025',
      status: 'Professional Training',
      statusClass: 'status-progress',
      overview:
        'Completed structured practical training across exploratory data analysis, feature preparation, supervised classification, and model validation workflows.',
      responsibilities: [
        'Executed machine learning workflows involving exploratory data analysis, preprocessing, and feature engineering.',
        'Prepared clean feature pipelines and validation splits for supervised learning experiments.',
        'Trained and tuned supervised classification models using Scikit-learn.',
        'Evaluated predictive performance systematically using classification metrics to improve model generalization.',
      ],
      technologies: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'EDA', 'Model Validation'],
      certificateUrl: '',
    },
  ],

  researchTracks: [
    {
      track: 'Neural Foundations & Optimization',
      description:
        'Exploring mathematical foundations, gradient flow, optimization dynamics, and multilayer neural representations.',
      topics: ['Artificial Neural Networks', 'Deep Learning'],
    },
    {
      track: 'Visual & Sequential Modeling',
      description:
        'Studying spatial feature extraction for vision tasks and sequential representations across time and language.',
      topics: [
        'Convolutional Neural Networks',
        'Computer Vision',
        'Recurrent Neural Networks',
        'Natural Language Processing',
      ],
    },
    {
      track: 'Attention, Transformers & Applied LLMs',
      description:
        'Building conceptual understanding of modern sequence architectures, foundation models, and grounded retrieval systems.',
      topics: [
        'Attention Mechanisms',
        'Transformers',
        'Large Language Models',
        'Retrieval-Augmented Generation',
      ],
    },
  ],

  certifications: [
    {
      title: 'Data Science and Artificial Intelligence',
      issuer: 'DataSpy Technologies',
      status: 'Course Certification',
      statusClass: 'status-completed',
      issueDate: '',
      credentialId: '',
      credentialUrl: '',
      details:
        'Completed structured training certification in Data Science, Machine Learning workflows, and Artificial Intelligence foundations.',
    },
    {
      title: 'Python Programming: Basic to Advanced',
      issuer: 'GeeksforGeeks',
      status: 'Course Certification',
      statusClass: 'status-completed',
      issueDate: '',
      credentialId: '',
      credentialUrl: '',
      details:
        'Completed Python programming certification covering core syntax, data structures, functions, and object-oriented fundamentals.',
    },
    {
      title: 'Cyber Security Essentials',
      issuer: 'Cisco Networking Academy',
      status: 'Course Certification',
      statusClass: 'status-completed',
      issueDate: '',
      credentialId: '',
      credentialUrl: '',
      details:
        'Completed foundational cybersecurity training covering network defense concepts, security principles, and threat awareness.',
    },
    {
      title: 'Academic Standing — CGPA 9.63 (Third Year)',
      issuer: 'Zeal College of Engineering and Research, Pune (SPPU)',
      status: 'Academic Achievement',
      statusClass: 'status-active',
      issueDate: '',
      credentialId: '',
      credentialUrl: '',
      details:
        'Maintained a 9.63 CGPA through Third Year B.Tech coursework in Artificial Intelligence and Data Science.',
    },
  ],
};

/* ==========================================================================
   DOM Helpers & Rendering
   ========================================================================== */
function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function renderSkills() {
  const container = document.getElementById('skills-grid');
  if (!container) return;

  container.innerHTML = PORTFOLIO_DATA.skillGroups
    .map((group) => {
      const subgroupsHtml = (group.subgroups || [])
        .map((subgroup) => {
          const tagsHtml = subgroup.items
            .map((item) => {
              const label = typeof item === 'string' ? item : item.name;
              const isLearning = typeof item === 'object' && Boolean(item.isLearning);
              return `<li class="tag ${isLearning ? 'tag-learning' : ''}">${escapeHtml(label)}</li>`;
            })
            .join('');

          return `
            <div class="skill-subgroup">
              ${
                subgroup.label
                  ? `<h4 class="skill-subgroup-label">${escapeHtml(subgroup.label)}</h4>`
                  : ''
              }
              <ul class="tag-list">
                ${tagsHtml}
              </ul>
            </div>
          `;
        })
        .join('');

      return `
        <article class="surface-card skill-card">
          <div>
            <div class="skill-card-header">
              <h3 class="skill-category-title">${escapeHtml(group.title)}</h3>
              <span class="status-pill ${escapeHtml(group.badgeClass)}">${escapeHtml(group.badge)}</span>
            </div>
            <div class="skill-subgroups">
              ${subgroupsHtml}
            </div>
          </div>
          <p class="skill-note">${escapeHtml(group.note)}</p>
        </article>
      `;
    })
    .join('');
}

function buildProjectCardHtml(project, isFeatured) {
  const repoLinkHtml = project.githubUrl
    ? `<a
         href="${escapeHtml(project.githubUrl)}"
         target="_blank"
         rel="noopener noreferrer"
         class="project-resource-link project-repo-link"
         aria-label="Open GitHub repository for ${escapeHtml(project.title)}"
       >
         <span>GitHub Repository &nearr;</span>
       </a>`
    : `<span class="project-repo-pending">${escapeHtml(project.githubLabel)}</span>`;

  const demoLinkHtml = project.liveDemoUrl
    ? `<a
         href="${escapeHtml(project.liveDemoUrl)}"
         target="_blank"
         rel="noopener noreferrer"
         class="project-resource-link project-demo-link"
         aria-label="Open live demo for ${escapeHtml(project.title)}"
       >
         <span>Live Demo &nearr;</span>
       </a>`
    : '';

  const priorityTag = isFeatured
    ? `<span class="mono-meta">#${escapeHtml(project.priority)}</span>`
    : '';

  return `
    <article class="surface-card project-card" data-category="${escapeHtml(project.category)}">
      <div class="project-card-body">
        <div class="project-top">
          <span class="project-domain">${escapeHtml(project.domain)}</span>
          <span class="status-pill ${escapeHtml(project.statusClass)}">${escapeHtml(project.status)}</span>
        </div>

        <h3 class="project-title">${escapeHtml(project.title)}</h3>
        <p class="project-summary">${escapeHtml(project.summary)}</p>

        ${
          project.contributionNote
            ? `<p class="project-meta-note">${escapeHtml(project.contributionNote)}</p>`
            : ''
        }

        <ul class="tag-list" aria-label="Technologies">
          ${project.technologies.map((tech) => `<li class="tag">${escapeHtml(tech)}</li>`).join('')}
        </ul>
      </div>

      <div class="project-footer">
        <div class="project-footer-actions">
          <button
            type="button"
            class="project-detail-btn"
            data-project-id="${escapeHtml(project.id)}"
          >
            View Details
          </button>
          ${priorityTag}
        </div>
        <div class="project-links-row">
          ${repoLinkHtml}
          ${demoLinkHtml}
        </div>
      </div>
    </article>
  `;
}

function renderProjects(filterCategory = 'all') {
  const featuredContainer = document.getElementById('featured-projects-grid');
  const additionalContainer = document.getElementById('additional-projects-grid');

  if (featuredContainer) {
    const sortedFeatured = [...PORTFOLIO_DATA.featuredProjects].sort(
      (a, b) => a.priority - b.priority
    );
    featuredContainer.innerHTML = sortedFeatured
      .map((project) => buildProjectCardHtml(project, true))
      .join('');
  }

  if (additionalContainer) {
    const filteredAdditional =
      filterCategory === 'all'
        ? PORTFOLIO_DATA.additionalProjects
        : PORTFOLIO_DATA.additionalProjects.filter(
            (project) => project.category === filterCategory
          );

    additionalContainer.innerHTML = filteredAdditional
      .map((project) => buildProjectCardHtml(project, false))
      .join('');
  }
}

function buildExperienceCardHtml(item, isTraining) {
  const title = isTraining ? item.title : item.role;
  const org = isTraining ? item.provider : item.organization;
  const timeline = isTraining ? item.duration : item.timeline;
  const certLinkHtml = item.certificateUrl
    ? `<div class="experience-cert-row">
         <a
           href="${escapeHtml(item.certificateUrl)}"
           target="_blank"
           rel="noopener noreferrer"
           class="project-resource-link project-demo-link"
           aria-label="View certificate for ${escapeHtml(title)} at ${escapeHtml(org)}"
         >
           <span>${isTraining ? 'View Certificate' : 'View Internship Certificate'} &nearr;</span>
         </a>
       </div>`
    : '';

  return `
    <article class="surface-card experience-card">
      <div class="experience-card-header">
        <div>
          <h3 class="experience-role">${escapeHtml(title)}</h3>
          <p class="experience-org">${escapeHtml(org)} · <span class="experience-location">${escapeHtml(item.location)}</span></p>
        </div>
        <div class="experience-meta-right">
          <span class="status-pill ${escapeHtml(item.statusClass)}">${escapeHtml(item.status)}</span>
          <span class="experience-date">${escapeHtml(timeline)}</span>
        </div>
      </div>

      <p class="experience-body">${escapeHtml(item.overview)}</p>

      <ul class="experience-bullets">
        ${item.responsibilities.map((point) => `<li>${escapeHtml(point)}</li>`).join('')}
      </ul>

      <div class="experience-card-footer">
        <ul class="tag-list" aria-label="Technologies and tools">
          ${item.technologies.map((tech) => `<li class="tag">${escapeHtml(tech)}</li>`).join('')}
        </ul>
        ${certLinkHtml}
      </div>
    </article>
  `;
}

function renderExperienceAndTraining() {
  const expContainer = document.getElementById('experience-list');
  const trainContainer = document.getElementById('training-list');

  if (expContainer) {
    expContainer.innerHTML = PORTFOLIO_DATA.internships
      .map((item) => buildExperienceCardHtml(item, false))
      .join('');
  }

  if (trainContainer) {
    trainContainer.innerHTML = PORTFOLIO_DATA.training
      .map((item) => buildExperienceCardHtml(item, true))
      .join('');
  }
}

function renderResearch() {
  const container = document.getElementById('research-grid');
  if (!container) return;

  container.innerHTML = PORTFOLIO_DATA.researchTracks
    .map(
      (track) => `
      <article class="surface-card">
        <h3 class="research-track-title">${escapeHtml(track.track)}</h3>
        <p class="research-track-desc">${escapeHtml(track.description)}</p>
        <ul class="tag-list">
          ${track.topics
            .map((topic) => `<li class="tag tag-learning">${escapeHtml(topic)}</li>`)
            .join('')}
        </ul>
      </article>
    `
    )
    .join('');
}

function renderCertifications() {
  const container = document.getElementById('certifications-grid');
  if (!container) return;

  container.innerHTML = PORTFOLIO_DATA.certifications
    .map((cert) => {
      const metaParts = [];
      if (cert.issueDate) metaParts.push(`Issued: ${cert.issueDate}`);
      if (cert.credentialId) metaParts.push(`Credential ID: ${cert.credentialId}`);

      const metaLineHtml =
        metaParts.length > 0
          ? `<p class="cert-credential-meta">${escapeHtml(metaParts.join(' · '))}</p>`
          : '';

      const certLinkHtml = cert.credentialUrl
        ? `<div class="cert-actions">
             <a
               href="${escapeHtml(cert.credentialUrl)}"
               target="_blank"
               rel="noopener noreferrer"
               class="project-resource-link project-demo-link"
               aria-label="View certificate for ${escapeHtml(cert.title)}"
             >
               <span>View Certificate &nearr;</span>
             </a>
           </div>`
        : '';

      return `
        <article class="surface-card cert-card">
          <div>
            <span class="status-pill ${escapeHtml(cert.statusClass)}">${escapeHtml(cert.status)}</span>
            <h3 class="cert-title">${escapeHtml(cert.title)}</h3>
            <p class="cert-issuer">${escapeHtml(cert.issuer)}</p>
            ${metaLineHtml}
            <p class="cert-meta">${escapeHtml(cert.details)}</p>
          </div>
          ${certLinkHtml}
        </article>
      `;
    })
    .join('');
}

/* ==========================================================================
   Project Detail Modal
   ========================================================================== */
let lastFocusedElement = null;

function findProjectById(id) {
  return (
    PORTFOLIO_DATA.featuredProjects.find((p) => p.id === id) ||
    PORTFOLIO_DATA.additionalProjects.find((p) => p.id === id) ||
    null
  );
}

function openProjectModal(projectId) {
  const project = findProjectById(projectId);
  const modal = document.getElementById('project-modal');
  const domainEl = document.getElementById('modal-domain');
  const titleEl = document.getElementById('modal-title');
  const bodyEl = document.getElementById('modal-body');
  const closeBtn = document.getElementById('modal-close');

  if (!project || !modal || !domainEl || !titleEl || !bodyEl) return;

  lastFocusedElement = document.activeElement;
  domainEl.textContent = `${project.domain} · ${project.status}`;
  titleEl.textContent = project.title;

  const screenshotHtml = project.screenshot
    ? `<div class="modal-block">
         <h3>Project Screenshot</h3>
         <img class="modal-screenshot" src="${escapeHtml(project.screenshot)}" alt="Screenshot of ${escapeHtml(project.title)}" />
       </div>`
    : '';

  const repoHtml = project.githubUrl
    ? `<a href="${escapeHtml(project.githubUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
         GitHub Repository &nearr;
       </a>`
    : `<span class="project-repo-pending">${escapeHtml(project.githubLabel)}</span>`;

  const demoHtml = project.liveDemoUrl
    ? `<a href="${escapeHtml(project.liveDemoUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">
         Live Demo &nearr;
       </a>`
    : '';

  const points = project.keyImplementation || project.implementationDetails || [];

  bodyEl.innerHTML = `
    ${screenshotHtml}
    <div class="modal-block">
      <h3>Overview</h3>
      <p>${escapeHtml(project.summary)}</p>
    </div>
    <div class="modal-block">
      <h3>Objective &amp; Problem Statement</h3>
      <p>${escapeHtml(project.objective)} ${escapeHtml(project.problemStatement)}</p>
    </div>
    <div class="modal-block">
      <h3>Dataset Information</h3>
      <p>${escapeHtml(project.datasetInfo)}</p>
    </div>
    <div class="modal-block">
      <h3>Key Implementation / What I Built</h3>
      <ul>
        ${points.map((point) => `<li>${escapeHtml(point)}</li>`).join('')}
      </ul>
    </div>
    <div class="modal-block">
      <h3>Technologies Used</h3>
      <ul class="tag-list">
        ${project.technologies.map((tech) => `<li class="tag">${escapeHtml(tech)}</li>`).join('')}
      </ul>
    </div>
    <div class="modal-block">
      <h3>Evaluation &amp; Outcome</h3>
      <p>${escapeHtml(project.results)}</p>
    </div>
    <div class="modal-block">
      <h3>Project Resources</h3>
      <div class="modal-resources-row">
        ${repoHtml}
        ${demoHtml}
      </div>
    </div>
  `;

  modal.hidden = false;
  document.body.style.overflow = 'hidden';
  if (closeBtn) closeBtn.focus();
}

function closeProjectModal() {
  const modal = document.getElementById('project-modal');
  if (!modal || modal.hidden) return;
  modal.hidden = true;
  document.body.style.overflow = '';
  if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
    lastFocusedElement.focus();
  }
}

/* ==========================================================================
   Resume Availability Check
   ========================================================================== */
function enableResumeDownload() {
  const pill = document.getElementById('resume-status-pill');
  const desc = document.getElementById('resume-description');
  const downloadLink = document.getElementById('resume-download-link');
  const requestLink = document.getElementById('resume-request-link');
  const heroResumeBtn = document.getElementById('hero-resume-btn');

  if (pill) {
    pill.textContent = 'PDF Available';
    pill.className = 'status-pill status-completed';
  }
  if (desc) {
    desc.textContent =
      'Download my verified curriculum vitae (PDF) covering education, technical skills, projects, internships, and certifications, or request a copy directly via email.';
  }
  if (downloadLink) {
    downloadLink.hidden = false;
    downloadLink.setAttribute('href', PORTFOLIO_DATA.resume.path);
    downloadLink.setAttribute('download', 'Pranjali_Yewale_Resume.pdf');
  }
  if (requestLink) {
    requestLink.hidden = false;
  }
  if (heroResumeBtn) {
    heroResumeBtn.setAttribute('href', PORTFOLIO_DATA.resume.path);
    heroResumeBtn.setAttribute('download', 'Pranjali_Yewale_Resume.pdf');
  }
}

async function detectResumePdf() {
  if (PORTFOLIO_DATA.resume.available) {
    enableResumeDownload();
    return;
  }

  if (window.location.protocol === 'http:' || window.location.protocol === 'https:') {
    try {
      const response = await fetch(PORTFOLIO_DATA.resume.path, { method: 'HEAD' });
      const contentType = response.headers.get('content-type') || '';
      if (response.ok && contentType.includes('pdf')) {
        enableResumeDownload();
      }
    } catch {
      // Keep default pending state when resume.pdf is not yet present.
    }
  }
}

/* ==========================================================================
   Navigation, Filters, Contact & Initialization
   ========================================================================== */
function initNavigation() {
  const toggle = document.getElementById('menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');

  if (toggle && mobileNav) {
    toggle.addEventListener('click', () => {
      const expanded = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!expanded));
      mobileNav.hidden = expanded;
    });

    mobileLinks.forEach((link) => {
      link.addEventListener('click', () => {
        toggle.setAttribute('aria-expanded', 'false');
        mobileNav.hidden = true;
      });
    });
  }

  const navLinks = document.querySelectorAll('.primary-nav .nav-link');
  const sections = document.querySelectorAll('main section[id]');

  if ('IntersectionObserver' in window && sections.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const activeId = entry.target.getAttribute('id');
            navLinks.forEach((link) => {
              const href = link.getAttribute('href');
              link.classList.toggle('is-active', href === `#${activeId}`);
            });
          }
        });
      },
      { rootMargin: '-30% 0px -55% 0px' }
    );

    sections.forEach((sec) => observer.observe(sec));
  }
}

function initFiltersAndModals() {
  document.querySelectorAll('.filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      renderProjects(btn.dataset.filter || 'all');
    });
  });

  document.addEventListener('click', (event) => {
    const detailBtn = event.target.closest('.project-detail-btn');
    if (detailBtn) {
      openProjectModal(detailBtn.dataset.projectId);
      return;
    }

    const modalOverlay = document.getElementById('project-modal');
    if (event.target === modalOverlay || event.target.closest('#modal-close')) {
      closeProjectModal();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeProjectModal();
    }
  });
}

function initContactActions() {
  const copyBtn = document.getElementById('copy-email-btn');
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const email = copyBtn.dataset.email || '';
      try {
        await navigator.clipboard.writeText(email);
        copyBtn.textContent = 'Copied';
        setTimeout(() => {
          copyBtn.textContent = 'Copy';
        }, 2000);
      } catch {
        copyBtn.textContent = email;
      }
    });
  }

  const form = document.getElementById('contact-form');
  const statusBox = document.getElementById('contact-status');
  if (form) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();

      const nameInput = document.getElementById('sender-name');
      const subjectInput = document.getElementById('sender-subject');
      const messageInput = document.getElementById('sender-message');

      const name = nameInput ? nameInput.value.trim() : '';
      const subject = subjectInput ? subjectInput.value.trim() : '';
      const message = messageInput ? messageInput.value.trim() : '';

      const missingFields = [];
      if (!name) missingFields.push('Your Name');
      if (!subject) missingFields.push('Subject');
      if (!message) missingFields.push('Message');

      if (missingFields.length > 0) {
        if (statusBox) {
          statusBox.hidden = false;
          statusBox.className = 'form-status is-error';
          statusBox.textContent = `Please fill in: ${missingFields.join(', ')}.`;
        }
        const firstMissing = !name ? nameInput : !subject ? subjectInput : messageInput;
        if (firstMissing && typeof firstMissing.focus === 'function') {
          firstMissing.focus();
        }
        return;
      }

      const body = `Name: ${name}\n\nMessage:\n${message}`;
      const mailtoUrl = `mailto:yewalepranjali@gmail.com?subject=${encodeURIComponent(
        subject
      )}&body=${encodeURIComponent(body)}`;

      const launcher = document.createElement('a');
      launcher.href = mailtoUrl;
      launcher.style.display = 'none';
      document.body.appendChild(launcher);
      launcher.click();
      document.body.removeChild(launcher);

      if (statusBox) {
        statusBox.hidden = false;
        statusBox.className = 'form-status is-ready';
        statusBox.innerHTML = `Your message is prepared. Opening your default email application — if it does not open automatically, <a href="${escapeHtml(
          mailtoUrl
        )}">click here to open the email draft</a> or email <code>yewalepranjali@gmail.com</code>.`;
      }
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  renderSkills();
  renderProjects('all');
  renderExperienceAndTraining();
  renderResearch();
  renderCertifications();
  initNavigation();
  initFiltersAndModals();
  initContactActions();
  detectResumePdf();
});
