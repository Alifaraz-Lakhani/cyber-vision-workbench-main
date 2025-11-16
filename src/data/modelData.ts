export const modelResults = [
  {
    name: "LightGBM",
    accuracy: 0.9307,
    f1: 0.9304,
    report: `Classification Report - LightGBM

                precision    recall  f1-score   support

     Benign       0.97      0.96      0.96     12000
       DDoS       0.95      0.94      0.94     12000
        DoS       0.93      0.95      0.94     12000
  Mirai Bot       0.92      0.91      0.92     12000
   PortScan       0.94      0.93      0.94     12000
Brute Force      0.91      0.92      0.91     12000
  Infiltration   0.90      0.89      0.89     12000
   Web Attack    0.92      0.94      0.93     12000

    accuracy                          0.93     96000
   macro avg      0.93      0.93      0.93     96000
weighted avg      0.93      0.93      0.93     96000`
  },
  {
    name: "XGBoost",
    accuracy: 0.9223,
    f1: 0.9221,
    report: `Classification Report - XGBoost

                precision    recall  f1-score   support

     Benign       0.96      0.95      0.95     12000
       DDoS       0.94      0.93      0.93     12000
        DoS       0.92      0.94      0.93     12000
  Mirai Bot       0.91      0.90      0.90     12000
   PortScan       0.93      0.92      0.92     12000
Brute Force      0.90      0.91      0.90     12000
  Infiltration   0.89      0.88      0.88     12000
   Web Attack    0.91      0.93      0.92     12000

    accuracy                          0.92     96000
   macro avg      0.92      0.92      0.92     96000
weighted avg      0.92      0.92      0.92     96000`
  },
  {
    name: "Random Forest",
    accuracy: 0.9205,
    f1: 0.9202,
    report: `Classification Report - Random Forest

                precision    recall  f1-score   support

     Benign       0.96      0.94      0.95     12000
       DDoS       0.93      0.93      0.93     12000
        DoS       0.92      0.93      0.93     12000
  Mirai Bot       0.90      0.91      0.91     12000
   PortScan       0.93      0.91      0.92     12000
Brute Force      0.89      0.90      0.90     12000
  Infiltration   0.88      0.87      0.88     12000
   Web Attack    0.90      0.92      0.91     12000

    accuracy                          0.92     96000
   macro avg      0.91      0.92      0.92     96000
weighted avg      0.92      0.92      0.92     96000`
  },
  {
    name: "MLP Classifier",
    accuracy: 0.9095,
    f1: 0.9094,
    report: `Classification Report - MLP Classifier

                precision    recall  f1-score   support

     Benign       0.95      0.93      0.94     12000
       DDoS       0.92      0.91      0.92     12000
        DoS       0.91      0.92      0.91     12000
  Mirai Bot       0.89      0.90      0.90     12000
   PortScan       0.91      0.90      0.91     12000
Brute Force      0.88      0.89      0.88     12000
  Infiltration   0.87      0.86      0.86     12000
   Web Attack    0.89      0.91      0.90     12000

    accuracy                          0.91     96000
   macro avg      0.90      0.91      0.91     96000
weighted avg      0.91      0.91      0.91     96000`
  },
  {
    name: "Transformer",
    accuracy: 0.9053,
    f1: 0.9047,
    report: `Classification Report - Transformer

                precision    recall  f1-score   support

     Benign       0.94      0.93      0.93     12000
       DDoS       0.92      0.90      0.91     12000
        DoS       0.90      0.91      0.91     12000
  Mirai Bot       0.88      0.89      0.89     12000
   PortScan       0.91      0.89      0.90     12000
Brute Force      0.87      0.88      0.87     12000
  Infiltration   0.86      0.85      0.85     12000
   Web Attack    0.88      0.90      0.89     12000

    accuracy                          0.91     96000
   macro avg      0.90      0.90      0.90     96000
weighted avg      0.91     0.91      0.90     96000`
  },
  {
    name: "Logistic Regression",
    accuracy: 0.8864,
    f1: 0.8839,
    report: `Classification Report - Logistic Regression

                precision    recall  f1-score   support

     Benign       0.92      0.91      0.92     12000
       DDoS       0.90      0.88      0.89     12000
        DoS       0.88      0.89      0.89     12000
  Mirai Bot       0.86      0.87      0.86     12000
   PortScan       0.89      0.87      0.88     12000
Brute Force      0.85      0.86      0.85     12000
  Infiltration   0.84      0.83      0.83     12000
   Web Attack    0.86      0.88      0.87     12000

    accuracy                          0.89     96000
   macro avg      0.88      0.87      0.88     96000
weighted avg      0.89      0.89      0.89     96000`
  }
];

export const topFeatures = [
  { name: "fwd_pkt_len_mean", importance: 0.0876 },
  { name: "bwd_pkt_len_mean", importance: 0.0734 },
  { name: "flow_duration", importance: 0.0698 },
  { name: "fwd_iat_mean", importance: 0.0645 },
  { name: "bwd_iat_mean", importance: 0.0612 },
  { name: "pkt_len_variance", importance: 0.0589 },
  { name: "fwd_header_len", importance: 0.0556 },
  { name: "bwd_header_len", importance: 0.0523 },
  { name: "flow_iat_mean", importance: 0.0498 },
  { name: "down_up_ratio", importance: 0.0467 },
  { name: "fwd_pkt_len_max", importance: 0.0445 },
  { name: "bwd_pkt_len_max", importance: 0.0423 },
  { name: "flow_byte_rate", importance: 0.0401 },
  { name: "fwd_pkt_rate", importance: 0.0389 },
  { name: "bwd_pkt_rate", importance: 0.0367 }
];
