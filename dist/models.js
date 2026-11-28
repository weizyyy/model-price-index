window.OPEN_MODEL_DATA = {
  "weekThrough": "2026-11-27",
  "pricingDate": "2026-11-28",
  "models": [
    {
      "id": "deepseek/deepseek-v4.1-flash-1017",
      "name": "DeepSeek V4.1 Flash 1017",
      "rank": 1,
      "volume": "83.1T",
      "endpoints": [
        {
          "provider": "Wafer",
          "tag": "wafer/us",
          "tier": null,
          "rates": [
            0.036,
            0.01,
            0.5
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "throughput": {
            "p50": 141,
            "p75": 104,
            "p90": 78,
            "p95": 61,
            "p99": 30
          }
        },
        {
          "provider": "Sail Research",
          "tag": "sail-research/fp4/us",
          "tier": null,
          "rates": [
            0.04,
            0.007,
            0.1
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 119,
            "p75": 73,
            "p90": 49.1,
            "p95": 40,
            "p99": 24
          }
        },
        {
          "provider": "Sail Research",
          "tag": "sail-research/fp4",
          "tier": null,
          "rates": [
            0.04,
            0.007,
            0.1
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 128,
            "p75": 81,
            "p90": 52,
            "p95": 41,
            "p99": 24
          }
        },
        {
          "provider": "Particle AI",
          "tag": "particle-ai/us/flex",
          "tier": "flex",
          "rates": [
            0.04,
            0.003,
            0.75
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 153,
            "p75": 121,
            "p90": 90,
            "p95": 71,
            "p99": 37
          }
        },
        {
          "provider": "Ambient",
          "tag": "ambient/fp4",
          "tier": null,
          "rates": [
            0.045,
            0.0025,
            0.25
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "logs",
          "throughput": {
            "p50": 86,
            "p75": 55,
            "p90": 32,
            "p95": 23,
            "p99": 10
          }
        },
        {
          "provider": "OpenInference",
          "tag": "open-inference/fp4",
          "tier": null,
          "rates": [
            0.048,
            0.0087,
            0.6
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 162,
            "p75": 115,
            "p90": 54,
            "p95": 30,
            "p99": 6
          }
        },
        {
          "provider": "Pearl Research",
          "tag": "pearl-research/fp8",
          "tier": null,
          "rates": [
            0.05,
            0.003,
            0.3
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 143,
            "p75": 99,
            "p90": 58.1,
            "p95": 44,
            "p99": 21
          }
        },
        {
          "provider": "Particle AI",
          "tag": "particle-ai/us",
          "tier": null,
          "rates": [
            0.05,
            0.003,
            0.9
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 169,
            "p75": 119,
            "p90": 78,
            "p95": 57,
            "p99": 23
          }
        },
        {
          "provider": "Tenstorrent",
          "tag": "tenstorrent/fp8",
          "tier": null,
          "rates": [
            0.054,
            0.0024,
            0.3
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 63,
            "p75": 43,
            "p90": 24,
            "p95": 15,
            "p99": 5
          }
        },
        {
          "provider": "Morph",
          "tag": "morph/fp8",
          "tier": null,
          "rates": [
            0.059,
            0.005,
            0.52
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 119,
            "p75": 95,
            "p90": 73,
            "p95": 60,
            "p99": 38
          }
        },
        {
          "provider": "Wafer",
          "tag": "wafer/mxfp4",
          "tier": null,
          "rates": [
            0.066,
            0.0065,
            0.5
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "throughput": {
            "p50": 162,
            "p75": 125,
            "p90": 91,
            "p95": 72,
            "p99": 33
          }
        },
        {
          "provider": "Pareto Inference",
          "tag": "pareto-inference/fp8",
          "tier": null,
          "rates": [
            0.075,
            0.0015,
            0.3
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "throughput": {
            "p50": 83,
            "p75": 68,
            "p90": 48,
            "p95": 36,
            "p99": 19
          },
          "schedule": [
            {
              "rates": [
                0.075,
                0.0015,
                0.3
              ],
              "utc_days": [
                "saturday",
                "sunday"
              ]
            },
            {
              "rates": [
                0.075,
                0.0015,
                0.3
              ],
              "utc_days": [
                "monday",
                "tuesday",
                "wednesday",
                "thursday",
                "friday"
              ],
              "utc_start": 0,
              "utc_end": 100
            },
            {
              "rates": [
                0.15,
                0.003,
                0.6
              ],
              "utc_days": [
                "monday",
                "tuesday",
                "wednesday",
                "thursday",
                "friday"
              ],
              "utc_start": 100,
              "utc_end": 400
            },
            {
              "rates": [
                0.075,
                0.0015,
                0.3
              ],
              "utc_days": [
                "monday",
                "tuesday",
                "wednesday",
                "thursday",
                "friday"
              ],
              "utc_start": 400,
              "utc_end": 600
            },
            {
              "rates": [
                0.15,
                0.003,
                0.6
              ],
              "utc_days": [
                "monday",
                "tuesday",
                "wednesday",
                "thursday",
                "friday"
              ],
              "utc_start": 600,
              "utc_end": 1000
            },
            {
              "rates": [
                0.075,
                0.0015,
                0.3
              ],
              "utc_days": [
                "monday",
                "tuesday",
                "wednesday",
                "thursday",
                "friday"
              ],
              "utc_start": 1000,
              "utc_end": 0
            }
          ]
        },
        {
          "provider": "Cloudflare",
          "tag": "cloudflare",
          "tier": null,
          "rates": [
            0.075,
            0.003,
            0.3
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 130,
            "p75": 86,
            "p90": 53,
            "p95": 36,
            "p99": 14
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/fp8/flex",
          "tier": "flex",
          "rates": [
            0.0784,
            0.002352,
            0.2352
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 92,
            "p75": 70,
            "p90": 46,
            "p95": 34,
            "p99": 20
          }
        },
        {
          "provider": "InferenceNet",
          "tag": "inference-net/us",
          "tier": null,
          "rates": [
            0.08,
            0.008,
            0.666
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 127,
            "p75": 101,
            "p90": 79,
            "p95": 68,
            "p99": 42
          }
        },
        {
          "provider": "InferenceNet",
          "tag": "inference-net/fp8",
          "tier": null,
          "rates": [
            0.08,
            0.008,
            0.666
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 140,
            "p75": 106,
            "p90": 77,
            "p95": 63,
            "p99": 38
          }
        },
        {
          "provider": "StreamLake",
          "tag": "streamlake/fp8",
          "tier": null,
          "rates": [
            0.09,
            0.0018,
            0.36
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "throughput": {
            "p50": 103,
            "p75": 74,
            "p90": 46,
            "p95": 35,
            "p99": 22
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/fp8",
          "tier": null,
          "rates": [
            0.098,
            0.00294,
            0.294
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 89,
            "p75": 70,
            "p90": 48,
            "p95": 31,
            "p99": 9
          }
        },
        {
          "provider": "ModelRun",
          "tag": "modelrun/fp4",
          "tier": null,
          "rates": [
            0.1,
            0.003,
            0.5
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 121,
            "p75": 91,
            "p90": 61.1,
            "p95": 49,
            "p99": 30
          }
        },
        {
          "provider": "Inceptron",
          "tag": "inceptron/fp4",
          "tier": null,
          "rates": [
            0.1,
            0.006,
            0.6
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 109,
            "p75": 73,
            "p90": 42.1,
            "p95": 27,
            "p99": 9
          }
        },
        {
          "provider": "Cohere",
          "tag": "cohere/fp8",
          "tier": null,
          "rates": [
            0.115,
            0.0025,
            0.4
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 130,
            "p75": 99,
            "p90": 80,
            "p95": 66,
            "p99": 38
          }
        },
        {
          "provider": "River",
          "tag": "river",
          "tier": null,
          "rates": [
            0.12,
            0.0024,
            0.48
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 123,
            "p75": 105,
            "p90": 76,
            "p95": 59,
            "p99": 34
          }
        },
        {
          "provider": "Relace",
          "tag": "relace/fp4",
          "tier": null,
          "rates": [
            0.12,
            0.003,
            0.5
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 164,
            "p75": 110,
            "p90": 69,
            "p95": 50,
            "p99": 30
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/fp8/priority",
          "tier": "priority",
          "rates": [
            0.147,
            0.00441,
            0.441
          ],
          "status": -2,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 53,
            "p75": 24,
            "p90": 12,
            "p95": 8,
            "p99": 4
          }
        },
        {
          "provider": "Baidu",
          "tag": "baidu/fp8",
          "tier": null,
          "rates": [
            0.1498,
            0.00321,
            0.60455
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "throughput": {
            "p50": 148,
            "p75": 97,
            "p90": 63,
            "p95": 48,
            "p99": 26
          }
        },
        {
          "provider": "Fireworks",
          "tag": "fireworks/flex",
          "tier": "flex",
          "rates": [
            0.15,
            0.003,
            0.6
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 138,
            "p75": 108,
            "p90": 86,
            "p95": 73.2,
            "p99": 53
          }
        },
        {
          "provider": "Fireworks",
          "tag": "fireworks/spot",
          "tier": null,
          "rates": [
            0.15,
            0.003,
            0.6
          ],
          "status": -5,
          "quantization": "unknown",
          "privacy": "private"
        },
        {
          "provider": "SiliconFlow",
          "tag": "siliconflow/fp8",
          "tier": null,
          "rates": [
            0.15,
            0.003,
            0.6
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "throughput": {
            "p50": 35,
            "p75": 30,
            "p90": 24,
            "p95": 21,
            "p99": 15
          }
        },
        {
          "provider": "DeepSeek",
          "tag": "deepseek",
          "tier": null,
          "rates": [
            0.15,
            0.003,
            0.6
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "train",
          "throughput": {
            "p50": 175,
            "p75": 117,
            "p90": 74,
            "p95": 57,
            "p99": 38
          },
          "schedule": [
            {
              "rates": [
                0.15,
                0.003,
                0.6
              ],
              "utc_days": [
                "saturday",
                "sunday"
              ]
            },
            {
              "rates": [
                0.15,
                0.003,
                0.6
              ],
              "utc_days": [
                "monday",
                "tuesday",
                "wednesday",
                "thursday",
                "friday"
              ],
              "utc_start": 0,
              "utc_end": 100
            },
            {
              "rates": [
                0.3,
                0.006,
                1.2
              ],
              "utc_days": [
                "monday",
                "tuesday",
                "wednesday",
                "thursday",
                "friday"
              ],
              "utc_start": 100,
              "utc_end": 400
            },
            {
              "rates": [
                0.15,
                0.003,
                0.6
              ],
              "utc_days": [
                "monday",
                "tuesday",
                "wednesday",
                "thursday",
                "friday"
              ],
              "utc_start": 400,
              "utc_end": 600
            },
            {
              "rates": [
                0.3,
                0.006,
                1.2
              ],
              "utc_days": [
                "monday",
                "tuesday",
                "wednesday",
                "thursday",
                "friday"
              ],
              "utc_start": 600,
              "utc_end": 1000
            },
            {
              "rates": [
                0.15,
                0.003,
                0.6
              ],
              "utc_days": [
                "monday",
                "tuesday",
                "wednesday",
                "thursday",
                "friday"
              ],
              "utc_start": 1000,
              "utc_end": 0
            }
          ]
        },
        {
          "provider": "Makora",
          "tag": "makora/fp8",
          "tier": null,
          "rates": [
            0.15,
            0.006,
            0.8
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 131,
            "p75": 91,
            "p90": 60,
            "p95": 45,
            "p99": 26.91
          }
        },
        {
          "provider": "Novita",
          "tag": "novita/fp8",
          "tier": null,
          "rates": [
            0.165,
            0.0033,
            0.66
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "throughput": {
            "p50": 212,
            "p75": 139,
            "p90": 85,
            "p95": 66.55,
            "p99": 36
          }
        },
        {
          "provider": "Nebius",
          "tag": "nebius/fp4",
          "tier": null,
          "rates": [
            0.18,
            0.0036,
            0.72
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 245,
            "p75": 183,
            "p90": 119,
            "p95": 84,
            "p99": 46
          }
        },
        {
          "provider": "Alibaba",
          "tag": "alibaba",
          "tier": null,
          "rates": [
            0.18,
            0.0036,
            0.72
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "logs",
          "throughput": {
            "p50": 103,
            "p75": 79,
            "p90": 61,
            "p95": 51,
            "p99": 33
          },
          "schedule": [
            {
              "rates": [
                0.18,
                0.0036,
                0.72
              ],
              "utc_start": 0,
              "utc_end": 1400
            },
            {
              "rates": [
                0.09,
                0.0018,
                0.36
              ],
              "utc_start": 1400,
              "utc_end": 0
            }
          ]
        },
        {
          "provider": "Crusoe",
          "tag": "crusoe/fp8",
          "tier": null,
          "rates": [
            0.1885,
            0.00455,
            0.78
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 188,
            "p75": 125,
            "p90": 75,
            "p95": 57,
            "p99": 22.91
          }
        },
        {
          "provider": "PrimeIntellect",
          "tag": "primeintellect",
          "tier": null,
          "rates": [
            0.194,
            0.007,
            0.7
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 173,
            "p75": 130,
            "p90": 93,
            "p95": 74,
            "p99": 46.91
          }
        },
        {
          "provider": "DigitalOcean",
          "tag": "digitalocean",
          "tier": null,
          "rates": [
            0.195,
            0.0039,
            0.78
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 186,
            "p75": 127,
            "p90": 78,
            "p95": 60,
            "p99": 36
          }
        },
        {
          "provider": "Ionstream",
          "tag": "ionstream",
          "tier": null,
          "rates": [
            0.21,
            0.0105,
            0.62
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 182,
            "p75": 130,
            "p90": 87,
            "p95": 68,
            "p99": 38
          }
        },
        {
          "provider": "Featherless",
          "tag": "featherless/fp8",
          "tier": null,
          "rates": [
            0.225,
            0.006,
            0.9
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 75,
            "p75": 49,
            "p90": 29,
            "p95": 18,
            "p99": 7
          }
        },
        {
          "provider": "PrimaLabs",
          "tag": "primalabs",
          "tier": null,
          "rates": [
            0.24,
            0.0048,
            0.96
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 233.5,
            "p75": 178,
            "p90": 129,
            "p95": 102,
            "p99": 39.43
          }
        },
        {
          "provider": "Modal",
          "tag": "modal",
          "tier": null,
          "rates": [
            0.25,
            0.005,
            1
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 171,
            "p75": 125,
            "p90": 83,
            "p95": 63,
            "p99": 33
          }
        },
        {
          "provider": "Krea",
          "tag": "krea/fp8",
          "tier": null,
          "rates": [
            0.29,
            0.0068,
            1.16
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 243,
            "p75": 178,
            "p90": 118,
            "p95": 91,
            "p99": 60
          }
        },
        {
          "provider": "Google",
          "tag": "google-vertex/global",
          "tier": null,
          "rates": [
            0.3,
            0.006,
            1.2
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "safety",
          "throughput": {
            "p50": 111,
            "p75": 93.75,
            "p90": 78,
            "p95": 67,
            "p99": 41
          }
        },
        {
          "provider": "CoreWeave",
          "tag": "coreweave/fp8",
          "tier": null,
          "rates": [
            0.3,
            0.006,
            1.2
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 251,
            "p75": 203,
            "p90": 146,
            "p95": 111,
            "p99": 70.91
          }
        },
        {
          "provider": "Near AI",
          "tag": "near-ai",
          "tier": null,
          "rates": [
            0.3,
            0.006,
            1.2
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 29,
            "p75": 19,
            "p90": 11,
            "p95": 9,
            "p99": 6
          }
        },
        {
          "provider": "Venice",
          "tag": "venice/fp8",
          "tier": null,
          "rates": [
            0.3,
            0.0075,
            1.2
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 146.5,
            "p75": 97.25,
            "p90": 59,
            "p95": 43.25,
            "p99": 7
          }
        },
        {
          "provider": "Mistral",
          "tag": "mistral/fp8",
          "tier": null,
          "rates": [
            0.3,
            0.007,
            1.2
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 125,
            "p75": 65,
            "p90": 35,
            "p95": 22,
            "p99": 7.46
          }
        },
        {
          "provider": "Reka",
          "tag": "reka",
          "tier": null,
          "rates": [
            0.3,
            0.006,
            1.2
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 172,
            "p75": 117,
            "p90": 82,
            "p95": 62,
            "p99": 38
          }
        },
        {
          "provider": "Together",
          "tag": "together",
          "tier": null,
          "rates": [
            0.3,
            0.006,
            1.2
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 176,
            "p75": 121,
            "p90": 77,
            "p95": 55,
            "p99": 28
          }
        },
        {
          "provider": "Fireworks",
          "tag": "fireworks",
          "tier": null,
          "rates": [
            0.3,
            0.006,
            1.2
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 156,
            "p75": 108,
            "p90": 74,
            "p95": 57,
            "p99": 34
          }
        },
        {
          "provider": "BaseTen",
          "tag": "baseten",
          "tier": null,
          "rates": [
            0.3,
            0.007,
            1.2
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 140,
            "p75": 97,
            "p90": 70,
            "p95": 54,
            "p99": 32
          }
        },
        {
          "provider": "Parasail",
          "tag": "parasail/fp8",
          "tier": null,
          "rates": [
            0.3,
            0.006,
            1.2
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 146,
            "p75": 93,
            "p90": 49.1,
            "p95": 33,
            "p99": 18
          }
        },
        {
          "provider": "Together",
          "tag": "together/us",
          "tier": null,
          "rates": [
            0.375,
            0.0075,
            1.5
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 194,
            "p75": 142,
            "p90": 98,
            "p95": 74.2,
            "p99": 36.72
          }
        },
        {
          "provider": "Fireworks",
          "tag": "fireworks/us",
          "tier": null,
          "rates": [
            0.45,
            0.009,
            1.8
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 188,
            "p75": 142,
            "p90": 103,
            "p95": 82.1,
            "p99": 41
          }
        },
        {
          "provider": "Together",
          "tag": "together/fast",
          "tier": "priority",
          "rates": [
            0.6,
            0.012,
            2.4
          ],
          "status": -2,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 199,
            "p75": 102,
            "p90": 53.7,
            "p95": 31.85,
            "p99": 16.37
          }
        },
        {
          "provider": "Morph",
          "tag": "morph/fast",
          "tier": "priority",
          "rates": [
            0.6,
            0.014,
            2.4
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 268,
            "p75": 203,
            "p90": 141,
            "p95": 106,
            "p99": 57.91
          }
        },
        {
          "provider": "BaseTen",
          "tag": "baseten/fast",
          "tier": "priority",
          "rates": [
            0.6,
            0.014,
            2.4
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 498,
            "p75": 289,
            "p90": 163,
            "p95": 120,
            "p99": 66
          }
        },
        {
          "provider": "Venice",
          "tag": "venice/ultrafast",
          "tier": "ultrafast",
          "rates": [
            1.5,
            0.03,
            6
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 593,
            "p75": 339,
            "p90": 174.3,
            "p95": 119,
            "p99": 70.53
          }
        }
      ]
    },
    {
      "id": "tencent/hy4-flash",
      "name": "Hy4 flash",
      "rank": 2,
      "volume": "38.7T",
      "endpoints": [
        {
          "provider": "Tencent",
          "tag": "tencent/fp8",
          "tier": null,
          "rates": [
            0.035,
            0.0015,
            0.1405
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "throughput": {
            "p50": 58,
            "p75": 32,
            "p90": 19,
            "p95": 14,
            "p99": 6.91
          }
        },
        {
          "provider": "Fireworks",
          "tag": "fireworks",
          "tier": null,
          "rates": [
            0.07,
            0.003,
            0.281
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 132,
            "p75": 96,
            "p90": 70,
            "p95": 55,
            "p99": 24.91
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/fp4",
          "tier": null,
          "rates": [
            0.07,
            0.003,
            0.281
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 63,
            "p75": 37,
            "p90": 20,
            "p95": 14,
            "p99": 5.41
          }
        }
      ]
    },
    {
      "id": "deepseek/deepseek-v4.1-flash",
      "name": "DeepSeek V4.1 Flash",
      "rank": 3,
      "volume": "13.9T",
      "endpoints": [
        {
          "provider": "Baidu",
          "tag": "baidu/fp8",
          "tier": null,
          "rates": [
            0.0507,
            0.001014,
            0.2028
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "throughput": {
            "p50": 101,
            "p75": 65,
            "p90": 46,
            "p95": 37,
            "p99": 25
          }
        },
        {
          "provider": "Wafer",
          "tag": "wafer/us",
          "tier": null,
          "rates": [
            0.051,
            0.018,
            0.567
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "throughput": {
            "p50": 172,
            "p75": 127,
            "p90": 94,
            "p95": 73,
            "p99": 40
          }
        },
        {
          "provider": "OpenInference",
          "tag": "open-inference/fp4",
          "tier": null,
          "rates": [
            0.06,
            0.025,
            0.6
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 153,
            "p75": 88,
            "p90": 52,
            "p95": 35,
            "p99": 17
          }
        },
        {
          "provider": "Cloudflare",
          "tag": "cloudflare",
          "tier": null,
          "rates": [
            0.1,
            0.03,
            0.9
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 107,
            "p75": 75,
            "p90": 51,
            "p95": 39,
            "p99": 18.2
          }
        },
        {
          "provider": "InferenceNet",
          "tag": "inference-net/us",
          "tier": null,
          "rates": [
            0.103,
            0.008,
            0.6
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 141,
            "p75": 109,
            "p90": 89,
            "p95": 78,
            "p99": 49.91
          }
        },
        {
          "provider": "InferenceNet",
          "tag": "inference-net/fp8",
          "tier": null,
          "rates": [
            0.103,
            0.008,
            0.6
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 168,
            "p75": 126,
            "p90": 95,
            "p95": 82,
            "p99": 53
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/fp8/flex",
          "tier": "flex",
          "rates": [
            0.112,
            0.00336,
            0.336
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 104,
            "p75": 75,
            "p90": 50,
            "p95": 39,
            "p99": 29
          }
        },
        {
          "provider": "River",
          "tag": "river",
          "tier": null,
          "rates": [
            0.12,
            0.0024,
            0.48
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 206,
            "p75": 169,
            "p90": 120,
            "p95": 93,
            "p99": 68
          }
        },
        {
          "provider": "Relace",
          "tag": "relace/fp4",
          "tier": null,
          "rates": [
            0.12,
            0.003,
            0.5
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 124,
            "p75": 89,
            "p90": 62,
            "p95": 50,
            "p99": 33
          }
        },
        {
          "provider": "Reka",
          "tag": "reka",
          "tier": null,
          "rates": [
            0.12,
            0.008,
            0.64
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 115,
            "p75": 93,
            "p90": 71,
            "p95": 60,
            "p99": 40
          }
        },
        {
          "provider": "CoreWeave",
          "tag": "coreweave/fp8",
          "tier": null,
          "rates": [
            0.13,
            0.002,
            0.59
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 239,
            "p75": 137.75,
            "p90": 103,
            "p95": 85,
            "p99": 62
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/fp8",
          "tier": null,
          "rates": [
            0.14,
            0.0042,
            0.42
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 128,
            "p75": 90,
            "p90": 65,
            "p95": 54,
            "p99": 36
          }
        },
        {
          "provider": "StreamLake",
          "tag": "streamlake/fp8",
          "tier": null,
          "rates": [
            0.147,
            0.00294,
            0.588
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "throughput": {
            "p50": 83,
            "p75": 54,
            "p90": 40,
            "p95": 32,
            "p99": 13.4
          }
        },
        {
          "provider": "Fireworks",
          "tag": "fireworks/spot",
          "tier": null,
          "rates": [
            0.15,
            0.003,
            0.6
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 128,
            "p75": 83,
            "p90": 49.1,
            "p95": 36,
            "p99": 18
          }
        },
        {
          "provider": "Novita",
          "tag": "novita/fp8",
          "tier": null,
          "rates": [
            0.15,
            0.003,
            0.6
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "throughput": {
            "p50": 75,
            "p75": 54,
            "p90": 36,
            "p95": 27,
            "p99": 17
          }
        },
        {
          "provider": "Alibaba",
          "tag": "alibaba",
          "tier": null,
          "rates": [
            0.18,
            0.0036,
            0.72
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "logs",
          "throughput": {
            "p50": 99.5,
            "p75": 64,
            "p90": 46,
            "p95": 40,
            "p99": 29
          },
          "schedule": [
            {
              "rates": [
                0.18,
                0.0036,
                0.72
              ],
              "utc_start": 0,
              "utc_end": 1400
            },
            {
              "rates": [
                0.09,
                0.0018,
                0.36
              ],
              "utc_start": 1400,
              "utc_end": 0
            }
          ]
        },
        {
          "provider": "Crusoe",
          "tag": "crusoe/fp8",
          "tier": null,
          "rates": [
            0.1885,
            0.00455,
            0.78
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 185,
            "p75": 136,
            "p90": 97,
            "p95": 77,
            "p99": 51.91
          }
        },
        {
          "provider": "Wafer",
          "tag": "wafer/mxfp4",
          "tier": null,
          "rates": [
            0.19,
            0.012,
            0.65
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "throughput": {
            "p50": 179,
            "p75": 136,
            "p90": 104,
            "p95": 89,
            "p99": 63
          }
        },
        {
          "provider": "Cohere",
          "tag": "cohere/fp8",
          "tier": null,
          "rates": [
            0.195,
            0.003,
            0.66
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 161,
            "p75": 125,
            "p90": 90,
            "p95": 76,
            "p99": 43.91
          }
        },
        {
          "provider": "Ionstream",
          "tag": "ionstream",
          "tier": null,
          "rates": [
            0.2,
            0.02,
            0.7
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 140,
            "p75": 107,
            "p90": 81,
            "p95": 67,
            "p99": 45
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/fp8/priority",
          "tier": "priority",
          "rates": [
            0.21,
            0.0063,
            0.63
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 96,
            "p75": 83,
            "p90": 68,
            "p95": 55,
            "p99": 36
          }
        },
        {
          "provider": "Mancer 2",
          "tag": "mancer/fp8",
          "tier": null,
          "rates": [
            0.2125,
            0.075,
            0.75
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 89,
            "p75": 61,
            "p90": 46,
            "p95": 40,
            "p99": 27
          }
        },
        {
          "provider": "DigitalOcean",
          "tag": "digitalocean",
          "tier": null,
          "rates": [
            0.225,
            0.0045,
            0.9
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 186,
            "p75": 128,
            "p90": 86,
            "p95": 66.55,
            "p99": 35.91
          }
        },
        {
          "provider": "Nebius",
          "tag": "nebius/fp8",
          "tier": null,
          "rates": [
            0.24,
            0.008,
            0.96
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 172,
            "p75": 113,
            "p90": 72,
            "p95": 52,
            "p99": 23
          }
        },
        {
          "provider": "Makora",
          "tag": "makora/fp8",
          "tier": null,
          "rates": [
            0.26,
            0.0058,
            1.17
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 124,
            "p75": 81,
            "p90": 48,
            "p95": 33,
            "p99": 17
          }
        },
        {
          "provider": "Featherless",
          "tag": "featherless/fp8",
          "tier": null,
          "rates": [
            0.3,
            0.03,
            1.2
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 93,
            "p75": 68,
            "p90": 40,
            "p95": 21.9,
            "p99": 5
          }
        },
        {
          "provider": "Google",
          "tag": "google-vertex/global",
          "tier": null,
          "rates": [
            0.3,
            0.03,
            1.2
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "safety",
          "throughput": {
            "p50": 96,
            "p75": 75,
            "p90": 47,
            "p95": 33,
            "p99": 22
          }
        },
        {
          "provider": "BaseTen",
          "tag": "baseten/us",
          "tier": null,
          "rates": [
            0.3,
            0.007,
            1.2
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 240,
            "p75": 197,
            "p90": 144,
            "p95": 116,
            "p99": 71
          }
        },
        {
          "provider": "Together",
          "tag": "together",
          "tier": null,
          "rates": [
            0.3,
            0.006,
            1.2
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 292,
            "p75": 211,
            "p90": 149,
            "p95": 113.55,
            "p99": 53.91
          }
        },
        {
          "provider": "SiliconFlow",
          "tag": "siliconflow/fp8",
          "tier": null,
          "rates": [
            0.3,
            0.006,
            1.2
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "throughput": {
            "p50": 35,
            "p75": 29,
            "p90": 23,
            "p95": 19,
            "p99": 13
          }
        },
        {
          "provider": "Modal",
          "tag": "modal",
          "tier": null,
          "rates": [
            0.3,
            0.03,
            1.2
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 151.5,
            "p75": 118.75,
            "p90": 85,
            "p95": 72.35,
            "p99": 41.14
          }
        },
        {
          "provider": "BaseTen",
          "tag": "baseten",
          "tier": null,
          "rates": [
            0.3,
            0.007,
            1.2
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 219,
            "p75": 166,
            "p90": 117,
            "p95": 92,
            "p99": 53
          }
        },
        {
          "provider": "Parasail",
          "tag": "parasail/fp8",
          "tier": null,
          "rates": [
            0.3,
            0.006,
            1.2
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 196,
            "p75": 158,
            "p90": 120,
            "p95": 96,
            "p99": 47
          }
        },
        {
          "provider": "Fireworks",
          "tag": "fireworks",
          "tier": null,
          "rates": [
            0.3,
            0.006,
            1.2
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 174,
            "p75": 131,
            "p90": 98,
            "p95": 84.1,
            "p99": 59.42
          }
        },
        {
          "provider": "Venice",
          "tag": "venice/fp8",
          "tier": null,
          "rates": [
            0.3,
            0.0075,
            1.2
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 192,
            "p75": 136,
            "p90": 93,
            "p95": 71,
            "p99": 38
          }
        },
        {
          "provider": "Together",
          "tag": "together/us",
          "tier": null,
          "rates": [
            0.375,
            0.0075,
            1.5
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 298,
            "p75": 216,
            "p90": 150,
            "p95": 109,
            "p99": 58.91
          }
        },
        {
          "provider": "Parasail",
          "tag": "parasail/fast",
          "tier": "priority",
          "rates": [
            0.45,
            0.009,
            1.8
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 199.5,
            "p75": 125,
            "p90": 79.5,
            "p95": 72,
            "p99": 44.65
          }
        },
        {
          "provider": "Fireworks",
          "tag": "fireworks/us",
          "tier": null,
          "rates": [
            0.45,
            0.009,
            1.8
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 243,
            "p75": 174,
            "p90": 134,
            "p95": 115.55,
            "p99": 85
          }
        }
      ]
    },
    {
      "id": "z-ai/glm-5.3-flash",
      "name": "GLM 5.3 Flash",
      "rank": 4,
      "volume": "13.2T",
      "endpoints": [
        {
          "provider": "Relace",
          "tag": "relace/fp4",
          "tier": null,
          "rates": [
            0.0356,
            0.03,
            0.0815
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 95,
            "p75": 72,
            "p90": 50,
            "p95": 40,
            "p99": 24
          }
        },
        {
          "provider": "Pareto Inference",
          "tag": "pareto-inference/nvfp4",
          "tier": null,
          "rates": [
            0.0375,
            0.0075,
            0.125
          ],
          "status": 0,
          "quantization": "nvfp4",
          "privacy": "logs",
          "throughput": {
            "p50": 68,
            "p75": 52,
            "p90": 38,
            "p95": 31,
            "p99": 21
          }
        },
        {
          "provider": "OpenInference",
          "tag": "open-inference/fp4",
          "tier": null,
          "rates": [
            0.04,
            0.033,
            0.4
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 142,
            "p75": 105,
            "p90": 67,
            "p95": 47,
            "p99": 22
          }
        },
        {
          "provider": "Wafer",
          "tag": "wafer/us",
          "tier": null,
          "rates": [
            0.042,
            0.041,
            0.184
          ],
          "status": 0,
          "quantization": "nvfp4",
          "privacy": "private",
          "throughput": {
            "p50": 157,
            "p75": 122,
            "p90": 86,
            "p95": 60,
            "p99": 24
          }
        },
        {
          "provider": "Darkbloom",
          "tag": "darkbloom/fp4",
          "tier": null,
          "rates": [
            0.065,
            0.012,
            0.18
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "logs",
          "throughput": {
            "p50": 28,
            "p75": 19,
            "p90": 13,
            "p95": 10,
            "p99": 6
          }
        },
        {
          "provider": "Wafer",
          "tag": "wafer/nvfp4",
          "tier": null,
          "rates": [
            0.065,
            0.064,
            0.24
          ],
          "status": 0,
          "quantization": "nvfp4",
          "privacy": "private",
          "throughput": {
            "p50": 180,
            "p75": 137,
            "p90": 97,
            "p95": 70.55,
            "p99": 26
          }
        },
        {
          "provider": "Fireworks",
          "tag": "fireworks/flex",
          "tier": "flex",
          "rates": [
            0.075,
            0.015,
            0.25
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 112,
            "p75": 86,
            "p90": 69,
            "p95": 60,
            "p99": 41
          }
        },
        {
          "provider": "Near AI",
          "tag": "near-ai/fp8",
          "tier": null,
          "rates": [
            0.08,
            0.012,
            0.5
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 66,
            "p75": 51,
            "p90": 35,
            "p95": 25,
            "p99": 10
          }
        },
        {
          "provider": "Novita",
          "tag": "novita/fp8",
          "tier": null,
          "rates": [
            0.084,
            0.0168,
            0.28
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "throughput": {
            "p50": 30,
            "p75": 16,
            "p90": 10,
            "p95": 7,
            "p99": 4
          }
        },
        {
          "provider": "StreamLake",
          "tag": "streamlake/fp8",
          "tier": null,
          "rates": [
            0.0885,
            0.0177,
            0.295
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "throughput": {
            "p50": 47,
            "p75": 37,
            "p90": 26,
            "p95": 19,
            "p99": 10
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/fp4",
          "tier": null,
          "rates": [
            0.09,
            0.018,
            0.3
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 111,
            "p75": 83,
            "p90": 54,
            "p95": 41,
            "p99": 27
          }
        },
        {
          "provider": "Morph",
          "tag": "morph/fp8",
          "tier": null,
          "rates": [
            0.092,
            0.046,
            0.266
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 90,
            "p75": 62,
            "p90": 35,
            "p95": 21,
            "p99": 10
          }
        },
        {
          "provider": "SiliconFlow",
          "tag": "siliconflow/fp8",
          "tier": null,
          "rates": [
            0.1,
            0.03,
            0.4
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "throughput": {
            "p50": 44,
            "p75": 36,
            "p90": 28,
            "p95": 24,
            "p99": 14
          }
        },
        {
          "provider": "Cohere",
          "tag": "cohere/nvfp4",
          "tier": null,
          "rates": [
            0.105,
            0.02,
            0.34
          ],
          "status": 0,
          "quantization": "nvfp4",
          "privacy": "private",
          "throughput": {
            "p50": 167,
            "p75": 109,
            "p90": 72,
            "p95": 55,
            "p99": 29.91
          }
        },
        {
          "provider": "InferenceNet",
          "tag": "inference-net/us",
          "tier": null,
          "rates": [
            0.108,
            0.035,
            0.35
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 151,
            "p75": 113,
            "p90": 85,
            "p95": 70,
            "p99": 46.91
          }
        },
        {
          "provider": "InferenceNet",
          "tag": "inference-net/fp4",
          "tier": null,
          "rates": [
            0.108,
            0.035,
            0.35
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 163,
            "p75": 126,
            "p90": 93,
            "p95": 75,
            "p99": 43
          }
        },
        {
          "provider": "DigitalOcean",
          "tag": "digitalocean",
          "tier": null,
          "rates": [
            0.1125,
            0.0225,
            0.375
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 129,
            "p75": 90,
            "p90": 56,
            "p95": 41,
            "p99": 17
          }
        },
        {
          "provider": "Reka",
          "tag": "reka",
          "tier": null,
          "rates": [
            0.12,
            0.03,
            0.3
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 147,
            "p75": 106,
            "p90": 71,
            "p95": 52,
            "p99": 23
          }
        },
        {
          "provider": "CoreWeave",
          "tag": "coreweave/nvfp4",
          "tier": null,
          "rates": [
            0.12,
            0.02,
            0.38
          ],
          "status": 0,
          "quantization": "nvfp4",
          "privacy": "private",
          "throughput": {
            "p50": 185,
            "p75": 126,
            "p90": 83,
            "p95": 60,
            "p99": 22
          }
        },
        {
          "provider": "River",
          "tag": "river",
          "tier": null,
          "rates": [
            0.12,
            0.024,
            0.4
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 117,
            "p75": 90,
            "p90": 66,
            "p95": 53,
            "p99": 34
          }
        },
        {
          "provider": "Crusoe",
          "tag": "crusoe/fp4",
          "tier": null,
          "rates": [
            0.12,
            0.024,
            0.4
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 88,
            "p75": 69,
            "p90": 51,
            "p95": 41,
            "p99": 25.12
          }
        },
        {
          "provider": "Particle AI",
          "tag": "particle-ai/nvfp4",
          "tier": null,
          "rates": [
            0.13,
            0.04,
            0.65
          ],
          "status": 0,
          "quantization": "nvfp4",
          "privacy": "private",
          "throughput": {
            "p50": 225,
            "p75": 169,
            "p90": 120,
            "p95": 95.55,
            "p99": 50
          }
        },
        {
          "provider": "Makora",
          "tag": "makora/fp4",
          "tier": null,
          "rates": [
            0.14,
            0.03,
            0.29
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 148,
            "p75": 108,
            "p90": 80,
            "p95": 66,
            "p99": 43
          }
        },
        {
          "provider": "Inceptron",
          "tag": "inceptron/fp8",
          "tier": null,
          "rates": [
            0.15,
            0.03,
            0.3
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 108,
            "p75": 78,
            "p90": 47,
            "p95": 29,
            "p99": 13
          }
        },
        {
          "provider": "Baidu",
          "tag": "baidu/fp8",
          "tier": null,
          "rates": [
            0.15,
            0.03,
            0.5
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "throughput": {
            "p50": 48,
            "p75": 34,
            "p90": 23,
            "p95": 15,
            "p99": 5
          }
        },
        {
          "provider": "Mistral",
          "tag": "mistral",
          "tier": null,
          "rates": [
            0.15,
            0.03,
            0.5
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 145,
            "p75": 81,
            "p90": 44,
            "p95": 26,
            "p99": 8
          }
        },
        {
          "provider": "KT",
          "tag": "kt",
          "tier": null,
          "rates": [
            0.15,
            0.03,
            0.5
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "logs",
          "throughput": {
            "p50": 147,
            "p75": 91,
            "p90": 49,
            "p95": 30.5,
            "p99": 1.1
          }
        },
        {
          "provider": "Nebius",
          "tag": "nebius/fp4",
          "tier": null,
          "rates": [
            0.15,
            0.03,
            0.5
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 80,
            "p75": 60,
            "p90": 37.4,
            "p95": 14.2,
            "p99": 7.12
          }
        },
        {
          "provider": "Modal",
          "tag": "modal/fp4",
          "tier": null,
          "rates": [
            0.15,
            0.03,
            0.5
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 134,
            "p75": 101,
            "p90": 73,
            "p95": 59,
            "p99": 35
          }
        },
        {
          "provider": "Fireworks",
          "tag": "fireworks",
          "tier": null,
          "rates": [
            0.15,
            0.03,
            0.5
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 109,
            "p75": 80,
            "p90": 56,
            "p95": 43.55,
            "p99": 21
          }
        },
        {
          "provider": "Friendli",
          "tag": "friendli",
          "tier": null,
          "rates": [
            0.15,
            0.03,
            0.5
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "logs",
          "throughput": {
            "p50": 120,
            "p75": 89.5,
            "p90": 46,
            "p95": 22,
            "p99": 14
          }
        },
        {
          "provider": "Together",
          "tag": "together",
          "tier": null,
          "rates": [
            0.15,
            0.03,
            0.5
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 171,
            "p75": 105,
            "p90": 51,
            "p95": 35,
            "p99": 21
          }
        },
        {
          "provider": "Parasail",
          "tag": "parasail/fp8",
          "tier": null,
          "rates": [
            0.15,
            0.03,
            0.5
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 151,
            "p75": 110,
            "p90": 73,
            "p95": 53,
            "p99": 30
          }
        },
        {
          "provider": "BaseTen",
          "tag": "baseten/fp8",
          "tier": null,
          "rates": [
            0.15,
            0.03,
            0.5
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 136,
            "p75": 101,
            "p90": 71,
            "p95": 57,
            "p99": 31
          }
        },
        {
          "provider": "Venice",
          "tag": "venice",
          "tier": null,
          "rates": [
            0.15,
            0.03,
            0.5
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 129,
            "p75": 95,
            "p90": 63,
            "p95": 50,
            "p99": 29
          }
        },
        {
          "provider": "Z.AI",
          "tag": "z-ai/fp8",
          "tier": null,
          "rates": [
            0.15,
            0.03,
            0.5
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "throughput": {
            "p50": 37,
            "p75": 29.75,
            "p90": 22,
            "p95": 17,
            "p99": 9
          }
        },
        {
          "provider": "Sail Research",
          "tag": "sail-research/us",
          "tier": null,
          "rates": [
            0.175,
            0.0225,
            0.625
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 49,
            "p75": 36,
            "p90": 27.1,
            "p95": 23,
            "p99": 16
          }
        },
        {
          "provider": "Sail Research",
          "tag": "sail-research/fp4",
          "tier": null,
          "rates": [
            0.175,
            0.0225,
            0.625
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 53,
            "p75": 39,
            "p90": 33,
            "p95": 28,
            "p99": 18.06
          }
        },
        {
          "provider": "Together",
          "tag": "together/us",
          "tier": null,
          "rates": [
            0.1875,
            0.0375,
            0.625
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 181,
            "p75": 126,
            "p90": 85,
            "p95": 66,
            "p99": 34
          }
        },
        {
          "provider": "Parasail",
          "tag": "parasail/fast",
          "tier": "priority",
          "rates": [
            0.1875,
            0.0375,
            0.625
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 20,
            "p75": 14,
            "p90": 10,
            "p95": 8,
            "p99": 6
          }
        },
        {
          "provider": "Fireworks",
          "tag": "fireworks/us",
          "tier": null,
          "rates": [
            0.225,
            0.045,
            0.75
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 111,
            "p75": 82,
            "p90": 59,
            "p95": 46,
            "p99": 27
          }
        }
      ]
    },
    {
      "id": "moonshotai/kimi-k3.1-pro",
      "name": "Kimi K3.1 Pro",
      "rank": 5,
      "volume": "4.85T",
      "endpoints": [
        {
          "provider": "Relace",
          "tag": "relace/fp4",
          "tier": null,
          "rates": [
            0.2403,
            0.2,
            8.4023
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 88,
            "p75": 64,
            "p90": 43,
            "p95": 31,
            "p99": 16
          }
        },
        {
          "provider": "Wafer",
          "tag": "wafer/us",
          "tier": null,
          "rates": [
            0.253,
            0.18,
            8.8
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "throughput": {
            "p50": 79,
            "p75": 59,
            "p90": 37,
            "p95": 28,
            "p99": 13
          }
        },
        {
          "provider": "Sail Research",
          "tag": "sail-research/fp4/us",
          "tier": null,
          "rates": [
            1.0425,
            0.187,
            9.35
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private"
        },
        {
          "provider": "Decart",
          "tag": "decart/mxfp4",
          "tier": null,
          "rates": [
            1.24,
            0.124,
            6.2
          ],
          "status": -2,
          "quantization": "mxfp4",
          "privacy": "private",
          "throughput": {
            "p50": 45,
            "p75": 31,
            "p90": 16,
            "p95": 10,
            "p99": 4
          }
        },
        {
          "provider": "Morph",
          "tag": "morph/fp8",
          "tier": null,
          "rates": [
            1.375,
            0.172,
            9
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 26,
            "p75": 16,
            "p90": 10,
            "p95": 7,
            "p99": 5
          }
        },
        {
          "provider": "Pareto Inference",
          "tag": "pareto-inference/mxfp4",
          "tier": null,
          "rates": [
            1.4,
            0.14,
            7
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "logs",
          "throughput": {
            "p50": 50,
            "p75": 40,
            "p90": 30,
            "p95": 22,
            "p99": 10
          }
        },
        {
          "provider": "Sail Research",
          "tag": "sail-research/fp4",
          "tier": null,
          "rates": [
            1.4025,
            0.187,
            9.35
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private"
        },
        {
          "provider": "AkashML",
          "tag": "akashml/fp4",
          "tier": null,
          "rates": [
            1.75,
            0.18,
            10
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 24,
            "p75": 20,
            "p90": 17,
            "p95": 15.4,
            "p99": 12
          }
        },
        {
          "provider": "Io Net",
          "tag": "io-net/fp4",
          "tier": null,
          "rates": [
            1.76,
            0.224,
            9.6
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 17,
            "p75": 14,
            "p90": 10,
            "p95": 9,
            "p99": 7
          }
        },
        {
          "provider": "Wafer",
          "tag": "wafer/mxfp4",
          "tier": null,
          "rates": [
            1.8,
            0.18,
            9
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "throughput": {
            "p50": 88.5,
            "p75": 60,
            "p90": 35,
            "p95": 24,
            "p99": 12
          }
        },
        {
          "provider": "InferenceNet",
          "tag": "inference-net/mxfp4",
          "tier": null,
          "rates": [
            1.8,
            0.227,
            9
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "throughput": {
            "p50": 37,
            "p75": 26,
            "p90": 17,
            "p95": 12,
            "p99": 7
          }
        },
        {
          "provider": "InferenceNet",
          "tag": "inference-net/mxfp4/us",
          "tier": null,
          "rates": [
            1.8,
            0.227,
            9
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "throughput": {
            "p50": 36,
            "p75": 29,
            "p90": 23,
            "p95": 19,
            "p99": 12
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/bf16",
          "tier": null,
          "rates": [
            1.9,
            0.19,
            9.5
          ],
          "status": 0,
          "quantization": "bf16",
          "privacy": "private",
          "throughput": {
            "p50": 5,
            "p75": 2,
            "p90": 1,
            "p95": 1,
            "p99": 0
          }
        },
        {
          "provider": "DigitalOcean",
          "tag": "digitalocean",
          "tier": null,
          "rates": [
            1.9,
            0.19,
            9.5
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 47,
            "p75": 38,
            "p90": 27,
            "p95": 20,
            "p99": 12
          }
        },
        {
          "provider": "Makora",
          "tag": "makora",
          "tier": null,
          "rates": [
            2,
            0.2,
            9.49
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 22,
            "p75": 19,
            "p90": 16,
            "p95": 13,
            "p99": 8.99
          }
        },
        {
          "provider": "Reka",
          "tag": "reka",
          "tier": null,
          "rates": [
            2,
            0.2,
            10
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 68,
            "p75": 48,
            "p90": 32,
            "p95": 25,
            "p99": 15
          }
        },
        {
          "provider": "Nebius",
          "tag": "nebius/fp4",
          "tier": null,
          "rates": [
            2,
            0.2,
            10
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 46,
            "p75": 34,
            "p90": 22,
            "p95": 16,
            "p99": 10
          }
        },
        {
          "provider": "Doubleword",
          "tag": "doubleword/mxfp4",
          "tier": null,
          "rates": [
            2,
            0.2,
            10
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "throughput": {
            "p50": 80,
            "p75": 59,
            "p90": 40,
            "p95": 30,
            "p99": 16
          }
        },
        {
          "provider": "River",
          "tag": "river",
          "tier": null,
          "rates": [
            2,
            0.2,
            10
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 40,
            "p75": 36,
            "p90": 30,
            "p95": 25,
            "p99": 16
          }
        },
        {
          "provider": "Fireworks",
          "tag": "fireworks",
          "tier": null,
          "rates": [
            2,
            0.2,
            10
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 35,
            "p75": 21,
            "p90": 14,
            "p95": 12,
            "p99": 6
          }
        },
        {
          "provider": "PrimaLabs",
          "tag": "primalabs/mxfp4",
          "tier": null,
          "rates": [
            2,
            0.2,
            10
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "throughput": {
            "p50": 81,
            "p75": 63,
            "p90": 43,
            "p95": 34,
            "p99": 17.38
          }
        },
        {
          "provider": "Parasail",
          "tag": "parasail/fp4",
          "tier": null,
          "rates": [
            2,
            0.2,
            10
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 23,
            "p75": 20,
            "p90": 16,
            "p95": 14,
            "p99": 8
          }
        },
        {
          "provider": "Modal",
          "tag": "modal/mxfp4",
          "tier": null,
          "rates": [
            2,
            0.2,
            10
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "throughput": {
            "p50": 71,
            "p75": 56,
            "p90": 40,
            "p95": 30,
            "p99": 18.91
          }
        },
        {
          "provider": "Together",
          "tag": "together",
          "tier": null,
          "rates": [
            2,
            0.2,
            10
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 35,
            "p75": 31,
            "p90": 27,
            "p95": 24,
            "p99": 17.91
          }
        },
        {
          "provider": "Moonshot AI",
          "tag": "moonshotai/mxfp4",
          "tier": null,
          "rates": [
            2,
            0.2,
            10
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "logs",
          "throughput": {
            "p50": 22,
            "p75": 14,
            "p90": 10,
            "p95": 8,
            "p99": 7
          }
        },
        {
          "provider": "Alibaba",
          "tag": "alibaba",
          "tier": null,
          "rates": [
            2.3,
            0.23,
            11.5
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "logs",
          "throughput": {
            "p50": 47,
            "p75": 40.75,
            "p90": 34,
            "p95": 30.95,
            "p99": 23.78
          }
        },
        {
          "provider": "Fireworks",
          "tag": "fireworks/us",
          "tier": null,
          "rates": [
            2.5,
            0.25,
            12.5
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 60,
            "p75": 29,
            "p90": 15,
            "p95": 10.4,
            "p99": 7
          }
        },
        {
          "provider": "InferenceNet",
          "tag": "inference-net/us/fast",
          "tier": "priority",
          "rates": [
            2.7,
            0.27,
            13.5
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "throughput": {
            "p50": 79,
            "p75": 52,
            "p90": 25,
            "p95": 16,
            "p99": 5
          }
        },
        {
          "provider": "InferenceNet",
          "tag": "inference-net/fast",
          "tier": "priority",
          "rates": [
            2.7,
            0.27,
            13.5
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "throughput": {
            "p50": 76,
            "p75": 47,
            "p90": 23,
            "p95": 14,
            "p99": 5
          }
        },
        {
          "provider": "Amazon Bedrock",
          "tag": "amazon-bedrock/us-east-2",
          "tier": null,
          "rates": [
            4,
            0.2,
            20
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 47,
            "p75": 25,
            "p90": 16,
            "p95": 13.5,
            "p99": 9.8
          },
          "write": 5
        },
        {
          "provider": "Moonshot AI",
          "tag": "moonshotai/highspeed",
          "tier": "priority",
          "rates": [
            4,
            0.2,
            20
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "logs",
          "throughput": {
            "p50": 39,
            "p75": 24,
            "p90": 17,
            "p95": 14,
            "p99": 9.7
          }
        },
        {
          "provider": "Amazon Bedrock",
          "tag": "amazon-bedrock/us-east-1",
          "tier": null,
          "rates": [
            4.4,
            0.22,
            22
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 105,
            "p75": 82,
            "p90": 58,
            "p95": 44,
            "p99": 23
          },
          "write": 5.5
        },
        {
          "provider": "Alibaba",
          "tag": "alibaba/prime",
          "tier": "priority",
          "rates": [
            4.6,
            0.23,
            23
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "logs",
          "throughput": {
            "p50": 38,
            "p75": 18,
            "p90": 12,
            "p95": 9,
            "p99": 6.72
          }
        }
      ]
    },
    {
      "id": "minimax/minimax-m3.1-flash",
      "name": "MiniMax M3.1 Flash",
      "rank": 6,
      "volume": "4.73T",
      "endpoints": [
        {
          "provider": "Inferact vLLM",
          "tag": "inferact-vllm/nvfp4",
          "tier": null,
          "rates": [
            0.075,
            0.0075,
            0.3
          ],
          "status": 0,
          "quantization": "nvfp4",
          "privacy": "private",
          "throughput": {
            "p50": 212,
            "p75": 144,
            "p90": 107,
            "p95": 84,
            "p99": 45
          }
        },
        {
          "provider": "Wafer",
          "tag": "wafer/nvfp4",
          "tier": null,
          "rates": [
            0.135,
            0.0135,
            0.54
          ],
          "status": 0,
          "quantization": "nvfp4",
          "privacy": "private",
          "throughput": {
            "p50": 223,
            "p75": 172,
            "p90": 120,
            "p95": 88,
            "p99": 47.64
          }
        },
        {
          "provider": "Fireworks",
          "tag": "fireworks",
          "tier": null,
          "rates": [
            0.15,
            0.015,
            0.6
          ],
          "status": -2,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 53,
            "p75": 16,
            "p90": 7,
            "p95": 4,
            "p99": 1
          }
        },
        {
          "provider": "InferenceNet",
          "tag": "inference-net/fp4",
          "tier": null,
          "rates": [
            0.15,
            0.015,
            0.6
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 62,
            "p75": 47,
            "p90": 34,
            "p95": 26,
            "p99": 11
          }
        },
        {
          "provider": "DigitalOcean",
          "tag": "digitalocean",
          "tier": null,
          "rates": [
            0.15,
            0.015,
            0.6
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 99,
            "p75": 76,
            "p90": 58,
            "p95": 50,
            "p99": 41.4
          }
        },
        {
          "provider": "Nebius",
          "tag": "nebius/fp4",
          "tier": null,
          "rates": [
            0.15,
            0.015,
            0.6
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 133.5,
            "p75": 99,
            "p90": 70.5,
            "p95": 36.55,
            "p99": 31.42
          }
        },
        {
          "provider": "SambaNova",
          "tag": "sambanova",
          "tier": null,
          "rates": [
            0.15,
            0.015,
            0.6
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 59,
            "p75": 44,
            "p90": 17,
            "p95": 13,
            "p99": 6
          }
        },
        {
          "provider": "ModelRun",
          "tag": "modelrun/fp4",
          "tier": null,
          "rates": [
            0.15,
            0.015,
            0.6
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 92,
            "p75": 34,
            "p90": 12,
            "p95": 6,
            "p99": 2
          }
        },
        {
          "provider": "Parasail",
          "tag": "parasail/fp8",
          "tier": null,
          "rates": [
            0.15,
            0.015,
            0.6
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 173,
            "p75": 93,
            "p90": 49,
            "p95": 37,
            "p99": 22
          }
        },
        {
          "provider": "InferenceNet",
          "tag": "inference-net/fp4/us",
          "tier": null,
          "rates": [
            0.15,
            0.015,
            0.6
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 67,
            "p75": 46,
            "p90": 32,
            "p95": 23,
            "p99": 9
          }
        },
        {
          "provider": "Together",
          "tag": "together",
          "tier": null,
          "rates": [
            0.15,
            0.015,
            0.6
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 182,
            "p75": 122,
            "p90": 62,
            "p95": 44,
            "p99": 16.28
          }
        }
      ]
    },
    {
      "id": "nvidia/nemotron-3-ultra-550b-a55b:free",
      "name": "Nemotron 3 Ultra (free)",
      "rank": 7,
      "volume": "4.27T",
      "endpoints": [
        {
          "provider": "Nvidia",
          "tag": "nvidia",
          "tier": null,
          "rates": [
            0,
            null,
            0
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "train",
          "throughput": {
            "p50": 36.5,
            "p75": 27,
            "p90": 19,
            "p95": 14,
            "p99": 6
          }
        }
      ]
    },
    {
      "id": "z-ai/glm-5.3",
      "name": "GLM 5.3",
      "rank": 8,
      "volume": "4.16T",
      "endpoints": [
        {
          "provider": "Wafer",
          "tag": "wafer/us",
          "tier": null,
          "rates": [
            0.0699,
            0.0689,
            1.4
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 28,
            "p75": 18,
            "p90": 11,
            "p95": 8,
            "p99": 4
          }
        },
        {
          "provider": "Relace",
          "tag": "relace/fp4",
          "tier": null,
          "rates": [
            0.0703,
            0.0703,
            4.3843
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 74,
            "p75": 59,
            "p90": 48,
            "p95": 42,
            "p99": 33
          }
        },
        {
          "provider": "InferenceNet",
          "tag": "inference-net/us",
          "tier": null,
          "rates": [
            0.084,
            0.079,
            3.6
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 75,
            "p75": 56,
            "p90": 38,
            "p95": 27,
            "p99": 10
          }
        },
        {
          "provider": "InferenceNet",
          "tag": "inference-net/fp4",
          "tier": null,
          "rates": [
            0.084,
            0.079,
            3.6
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 73,
            "p75": 57,
            "p90": 42,
            "p95": 32,
            "p99": 13.7
          }
        },
        {
          "provider": "Wafer",
          "tag": "wafer/fp4",
          "tier": null,
          "rates": [
            0.179,
            0.178,
            1.4
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 29,
            "p75": 18,
            "p90": 12,
            "p95": 8,
            "p99": 4
          }
        },
        {
          "provider": "AkashML",
          "tag": "akashml/fp4",
          "tier": null,
          "rates": [
            0.19,
            0.19,
            4.4
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 86,
            "p75": 60,
            "p90": 42,
            "p95": 31,
            "p99": 16.53
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/fp4/flex",
          "tier": "flex",
          "rates": [
            0.45,
            0.1,
            2
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 35.5,
            "p75": 27,
            "p90": 19,
            "p95": 15,
            "p99": 8
          }
        },
        {
          "provider": "Cohere",
          "tag": "cohere/nvfp4",
          "tier": null,
          "rates": [
            0.5,
            0.1,
            3.5
          ],
          "status": 0,
          "quantization": "nvfp4",
          "privacy": "private",
          "throughput": {
            "p50": 16,
            "p75": 9,
            "p90": 4,
            "p95": 2,
            "p99": 1
          }
        },
        {
          "provider": "Cloudflare",
          "tag": "cloudflare",
          "tier": null,
          "rates": [
            0.56,
            0.104,
            1.76
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 77,
            "p75": 62,
            "p90": 45,
            "p95": 35,
            "p99": 21
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/fp4",
          "tier": null,
          "rates": [
            0.5625,
            0.125,
            2.5
          ],
          "status": -2,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 41,
            "p75": 30,
            "p90": 19.8,
            "p95": 14,
            "p99": 6.08
          }
        },
        {
          "provider": "Doubleword",
          "tag": "doubleword/nvfp4",
          "tier": null,
          "rates": [
            0.6,
            0.3,
            2.4
          ],
          "status": 0,
          "quantization": "nvfp4",
          "privacy": "private",
          "throughput": {
            "p50": 59,
            "p75": 54,
            "p90": 46,
            "p95": 40,
            "p99": 27
          }
        },
        {
          "provider": "Tenstorrent",
          "tag": "tenstorrent/fp8",
          "tier": null,
          "rates": [
            0.6,
            0.14,
            2.5
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 101,
            "p75": 72,
            "p90": 61,
            "p95": 55,
            "p99": 35
          }
        },
        {
          "provider": "Novita",
          "tag": "novita/fp8",
          "tier": null,
          "rates": [
            0.63,
            0.117,
            1.98
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "throughput": {
            "p50": 68,
            "p75": 51,
            "p90": 41,
            "p95": 35,
            "p99": 22
          }
        },
        {
          "provider": "Decart",
          "tag": "decart/fp4",
          "tier": null,
          "rates": [
            0.68,
            0.12,
            2.19
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 56,
            "p75": 45,
            "p90": 32,
            "p95": 24,
            "p99": 14
          }
        },
        {
          "provider": "SiliconFlow",
          "tag": "siliconflow/fp8",
          "tier": null,
          "rates": [
            0.7,
            0.13,
            1.9
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "throughput": {
            "p50": 63,
            "p75": 60,
            "p90": 58,
            "p95": 57,
            "p99": 47.52
          }
        },
        {
          "provider": "Fireworks",
          "tag": "fireworks/flex",
          "tier": "flex",
          "rates": [
            0.7,
            0.13,
            2.2
          ],
          "status": -5,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 13,
            "p75": 6,
            "p90": 2,
            "p95": 1.5,
            "p99": 1
          }
        },
        {
          "provider": "Fireworks",
          "tag": "fireworks/spot",
          "tier": null,
          "rates": [
            0.7,
            0.13,
            2.2
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 43,
            "p75": 22,
            "p90": 10,
            "p95": 6,
            "p99": 2
          }
        },
        {
          "provider": "CoreWeave",
          "tag": "coreweave/nvfp4",
          "tier": null,
          "rates": [
            0.75,
            0.19,
            3
          ],
          "status": 0,
          "quantization": "nvfp4",
          "privacy": "private",
          "throughput": {
            "p50": 106,
            "p75": 83,
            "p90": 68,
            "p95": 59,
            "p99": 42
          }
        },
        {
          "provider": "Sail Research",
          "tag": "sail-research/us",
          "tier": null,
          "rates": [
            0.75,
            0.12,
            3
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private"
        },
        {
          "provider": "Krea",
          "tag": "krea/fp4",
          "tier": null,
          "rates": [
            0.83,
            0.15,
            2.62
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 68,
            "p75": 55,
            "p90": 43,
            "p95": 36.15,
            "p99": 16
          }
        },
        {
          "provider": "DigitalOcean",
          "tag": "digitalocean",
          "tier": null,
          "rates": [
            0.91,
            0.169,
            2.86
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 99,
            "p75": 77,
            "p90": 63,
            "p95": 54,
            "p99": 34
          }
        },
        {
          "provider": "Inceptron",
          "tag": "inceptron/fp4",
          "tier": null,
          "rates": [
            1,
            0.1295,
            3.5
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 93,
            "p75": 53,
            "p90": 27,
            "p95": 19,
            "p99": 11.01
          }
        },
        {
          "provider": "Morph",
          "tag": "morph/fp8",
          "tier": null,
          "rates": [
            1.024,
            0.207,
            4.777
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 68,
            "p75": 55,
            "p90": 45,
            "p95": 39,
            "p99": 27.43
          }
        },
        {
          "provider": "Sail Research",
          "tag": "sail-research/fp8",
          "tier": null,
          "rates": [
            1.05,
            0.168,
            4.2
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private"
        },
        {
          "provider": "River",
          "tag": "river",
          "tier": null,
          "rates": [
            1.12,
            0.208,
            3.52
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 95,
            "p75": 82,
            "p90": 70,
            "p95": 61,
            "p99": 44
          }
        },
        {
          "provider": "Reka",
          "tag": "reka",
          "tier": null,
          "rates": [
            1.15,
            0.2,
            4
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 56,
            "p75": 46,
            "p90": 36.2,
            "p95": 31,
            "p99": 19
          }
        },
        {
          "provider": "Alibaba",
          "tag": "alibaba",
          "tier": null,
          "rates": [
            1.19,
            0.238,
            3.74
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "logs",
          "throughput": {
            "p50": 65,
            "p75": 45,
            "p90": 36,
            "p95": 33,
            "p99": 28
          }
        },
        {
          "provider": "Crusoe",
          "tag": "crusoe/fp4",
          "tier": null,
          "rates": [
            1.19,
            0.221,
            3.74
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 62,
            "p75": 54,
            "p90": 47.8,
            "p95": 43.4,
            "p99": 29.28
          }
        },
        {
          "provider": "Friendli",
          "tag": "friendli",
          "tier": null,
          "rates": [
            1.26,
            0.234,
            3.96
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "logs",
          "throughput": {
            "p50": 77,
            "p75": 65,
            "p90": 52,
            "p95": 42,
            "p99": 25
          }
        },
        {
          "provider": "Nebius",
          "tag": "nebius/fp4",
          "tier": null,
          "rates": [
            1.4,
            0.26,
            4.4
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 110,
            "p75": 92,
            "p90": 79,
            "p95": 69,
            "p99": 44
          }
        },
        {
          "provider": "Featherless",
          "tag": "featherless",
          "tier": null,
          "rates": [
            1.4,
            0.26,
            4.4
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 69,
            "p75": 49,
            "p90": 31,
            "p95": 20,
            "p99": 7.8
          }
        },
        {
          "provider": "SambaNova",
          "tag": "sambanova",
          "tier": null,
          "rates": [
            1.4,
            0.07,
            4.4
          ],
          "status": -5,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 53,
            "p75": 30.5,
            "p90": 17.6,
            "p95": 12,
            "p99": 7.36
          }
        },
        {
          "provider": "Mistral",
          "tag": "mistral/zdr",
          "tier": null,
          "rates": [
            1.4,
            0.14,
            4.4
          ],
          "status": 0,
          "quantization": "nvfp4",
          "privacy": "private",
          "throughput": {
            "p50": 77,
            "p75": 55,
            "p90": 39,
            "p95": 29,
            "p99": 12
          }
        },
        {
          "provider": "BaseTen",
          "tag": "baseten/fp4/us",
          "tier": null,
          "rates": [
            1.4,
            0.14,
            4.4
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 80,
            "p75": 60,
            "p90": 38,
            "p95": 33,
            "p99": 24
          }
        },
        {
          "provider": "Venice",
          "tag": "venice",
          "tier": null,
          "rates": [
            1.4,
            0.26,
            4.4
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 95,
            "p75": 62,
            "p90": 44.2,
            "p95": 32,
            "p99": 12
          }
        },
        {
          "provider": "Together",
          "tag": "together",
          "tier": null,
          "rates": [
            1.4,
            0.26,
            4.4
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 99,
            "p75": 67,
            "p90": 38,
            "p95": 27,
            "p99": 11
          }
        },
        {
          "provider": "Parasail",
          "tag": "parasail/fp4",
          "tier": null,
          "rates": [
            1.4,
            0.26,
            4.4
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 127,
            "p75": 102,
            "p90": 85,
            "p95": 72,
            "p99": 44
          }
        },
        {
          "provider": "Modal",
          "tag": "modal",
          "tier": null,
          "rates": [
            1.4,
            0.26,
            4.4
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 111,
            "p75": 88,
            "p90": 71,
            "p95": 62,
            "p99": 43
          }
        },
        {
          "provider": "BaseTen",
          "tag": "baseten/fp4",
          "tier": null,
          "rates": [
            1.4,
            0.14,
            4.4
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 87,
            "p75": 62,
            "p90": 47,
            "p95": 37,
            "p99": 25
          }
        },
        {
          "provider": "Fireworks",
          "tag": "fireworks",
          "tier": null,
          "rates": [
            1.4,
            0.26,
            4.4
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 76,
            "p75": 53,
            "p90": 38,
            "p95": 29,
            "p99": 13
          }
        },
        {
          "provider": "Z.AI",
          "tag": "z-ai/fp8",
          "tier": null,
          "rates": [
            1.4,
            0.26,
            4.4
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "throughput": {
            "p50": 54,
            "p75": 41,
            "p90": 32,
            "p95": 26,
            "p99": 15
          }
        },
        {
          "provider": "Makora",
          "tag": "makora/fp4",
          "tier": null,
          "rates": [
            1.5,
            0.26,
            4.4
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 60,
            "p75": 32,
            "p90": 15,
            "p95": 11,
            "p99": 6
          }
        },
        {
          "provider": "Mistral",
          "tag": "mistral/nvfp4/eu",
          "tier": null,
          "rates": [
            1.54,
            0.154,
            4.84
          ],
          "status": 0,
          "quantization": "nvfp4",
          "privacy": "private",
          "throughput": {
            "p50": 86,
            "p75": 50,
            "p90": 28,
            "p95": 19,
            "p99": 8
          }
        },
        {
          "provider": "Amazon Bedrock",
          "tag": "amazon-bedrock/us-east-1",
          "tier": null,
          "rates": [
            1.68,
            0.312,
            5.28
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 80.5,
            "p75": 45,
            "p90": 30,
            "p95": 19,
            "p99": 13.18
          },
          "write": 2.1
        },
        {
          "provider": "Alibaba",
          "tag": "alibaba/prime",
          "tier": "priority",
          "rates": [
            1.68,
            0.336,
            5.28
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "logs",
          "throughput": {
            "p50": 96,
            "p75": 54,
            "p90": 42.2,
            "p95": 33.2,
            "p99": 25.36
          }
        },
        {
          "provider": "Together",
          "tag": "together/us",
          "tier": null,
          "rates": [
            1.75,
            0.325,
            5.5
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 75,
            "p75": 57,
            "p90": 40,
            "p95": 32,
            "p99": 20
          }
        },
        {
          "provider": "Parasail",
          "tag": "parasail/fast",
          "tier": "priority",
          "rates": [
            2.1,
            0.26,
            6.6
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 126,
            "p75": 84.25,
            "p90": 62,
            "p95": 53,
            "p99": 28.69
          }
        },
        {
          "provider": "ModelRun",
          "tag": "modelrun/fp4",
          "tier": null,
          "rates": [
            2.1,
            0.4,
            6.6
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 140,
            "p75": 110,
            "p90": 84,
            "p95": 68,
            "p99": 30
          }
        },
        {
          "provider": "Fireworks",
          "tag": "fireworks/fast",
          "tier": "priority",
          "rates": [
            2.1,
            0.39,
            6.6
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 130,
            "p75": 79,
            "p90": 42.1,
            "p95": 28,
            "p99": 16
          }
        },
        {
          "provider": "BaseTen",
          "tag": "baseten/us/fast",
          "tier": "priority",
          "rates": [
            2.1,
            0.21,
            6.6
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 204.5,
            "p75": 110.75,
            "p90": 64.3,
            "p95": 56,
            "p99": 44.15
          }
        },
        {
          "provider": "BaseTen",
          "tag": "baseten/fast",
          "tier": "priority",
          "rates": [
            2.1,
            0.21,
            6.6
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 206.5,
            "p75": 113,
            "p90": 68.9,
            "p95": 60,
            "p99": 39.18
          }
        }
      ]
    },
    {
      "id": "baidu/ernie-5.5-flash-preview:free",
      "name": "ERNIE-5.5-Flash-Preview (free)",
      "rank": 9,
      "volume": "3.14T",
      "endpoints": [
        {
          "provider": "Baidu",
          "tag": "baidu",
          "tier": null,
          "rates": [
            0,
            null,
            0
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "logs",
          "throughput": {
            "p50": 97,
            "p75": 57,
            "p90": 34,
            "p95": 26,
            "p99": 15
          }
        }
      ]
    },
    {
      "id": "nvidia/nemotron-3.5-super-vl:free",
      "name": "Nemotron 3.5 Super VL (free)",
      "rank": 10,
      "volume": "2.73T",
      "endpoints": [
        {
          "provider": "Nvidia",
          "tag": "nvidia",
          "tier": null,
          "rates": [
            0,
            null,
            0
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "train",
          "throughput": {
            "p50": 103,
            "p75": 66,
            "p90": 43,
            "p95": 32,
            "p99": 15
          }
        }
      ]
    },
    {
      "id": "deepseek/deepseek-v4-flash-0731",
      "name": "DeepSeek V4 Flash 0731",
      "rank": 11,
      "volume": "2.72T",
      "endpoints": [
        {
          "provider": "Baidu",
          "tag": "baidu/fp8",
          "tier": null,
          "rates": [
            0.04532,
            0.001442,
            0.13596
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "throughput": {
            "p50": 100,
            "p75": 81,
            "p90": 64,
            "p95": 55,
            "p99": 34
          }
        },
        {
          "provider": "Wafer",
          "tag": "wafer/us",
          "tier": null,
          "rates": [
            0.0456,
            0.035,
            0.27
          ],
          "status": 0,
          "quantization": "nvfp4",
          "privacy": "private",
          "throughput": {
            "p50": 100,
            "p75": 83,
            "p90": 69,
            "p95": 61,
            "p99": 48
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/fp8/flex",
          "tier": "flex",
          "rates": [
            0.048,
            0.012,
            0.144
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private"
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/fp8",
          "tier": null,
          "rates": [
            0.06,
            0.015,
            0.18
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 69,
            "p75": 54,
            "p90": 40,
            "p95": 30,
            "p99": 19
          }
        },
        {
          "provider": "Relace",
          "tag": "relace/fp4",
          "tier": null,
          "rates": [
            0.07,
            0.014,
            0.14
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 170,
            "p75": 123,
            "p90": 86,
            "p95": 63,
            "p99": 37
          }
        },
        {
          "provider": "StreamLake",
          "tag": "streamlake/fp8",
          "tier": null,
          "rates": [
            0.088,
            0.0028,
            0.264
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "throughput": {
            "p50": 109,
            "p75": 71,
            "p90": 47,
            "p95": 35,
            "p99": 19
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/fp8/priority",
          "tier": "priority",
          "rates": [
            0.09,
            0.0225,
            0.27
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 113,
            "p75": 82,
            "p90": 59,
            "p95": 49,
            "p99": 29
          }
        },
        {
          "provider": "Cohere",
          "tag": "cohere/fp8",
          "tier": null,
          "rates": [
            0.11,
            0.05,
            0.22
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 152,
            "p75": 118,
            "p90": 90,
            "p95": 73,
            "p99": 44
          }
        },
        {
          "provider": "DigitalOcean",
          "tag": "digitalocean",
          "tier": null,
          "rates": [
            0.119,
            0.0238,
            0.238
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 147,
            "p75": 112,
            "p90": 76,
            "p95": 60,
            "p99": 39
          }
        },
        {
          "provider": "Wafer",
          "tag": "wafer/fast",
          "tier": null,
          "rates": [
            0.13,
            0.125,
            0.23
          ],
          "status": 0,
          "quantization": "nvfp4",
          "privacy": "private",
          "throughput": {
            "p50": 142,
            "p75": 112,
            "p90": 97,
            "p95": 88.5,
            "p99": 70
          }
        },
        {
          "provider": "BaseTen",
          "tag": "baseten/fp8",
          "tier": null,
          "rates": [
            0.13,
            0.028,
            0.26
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 166,
            "p75": 111,
            "p90": 74,
            "p95": 58,
            "p99": 36
          }
        },
        {
          "provider": "BaseTen",
          "tag": "baseten/fp32",
          "tier": null,
          "rates": [
            0.13,
            0.028,
            0.26
          ],
          "status": 0,
          "quantization": "fp32",
          "privacy": "private",
          "throughput": {
            "p50": 141,
            "p75": 89,
            "p90": 58,
            "p95": 46,
            "p99": 28.75
          }
        },
        {
          "provider": "Venice",
          "tag": "venice",
          "tier": null,
          "rates": [
            0.13,
            0.028,
            0.26
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 167,
            "p75": 117,
            "p90": 83,
            "p95": 65,
            "p99": 39
          }
        },
        {
          "provider": "CoreWeave",
          "tag": "coreweave/fp8",
          "tier": null,
          "rates": [
            0.13,
            0.05,
            0.27
          ],
          "status": -2,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 59,
            "p75": 30,
            "p90": 23,
            "p95": 18,
            "p99": 9
          }
        },
        {
          "provider": "Inceptron",
          "tag": "inceptron/fp4",
          "tier": null,
          "rates": [
            0.13,
            0.027,
            0.495
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 170,
            "p75": 125,
            "p90": 87.6,
            "p95": 65.3,
            "p99": 11.26
          }
        },
        {
          "provider": "Nebius",
          "tag": "nebius/fp8",
          "tier": null,
          "rates": [
            0.14,
            0.01,
            0.28
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 141,
            "p75": 98,
            "p90": 65,
            "p95": 49,
            "p99": 26
          }
        },
        {
          "provider": "Parasail",
          "tag": "parasail/fp8",
          "tier": null,
          "rates": [
            0.14,
            0.05,
            0.28
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 110,
            "p75": 81,
            "p90": 53,
            "p95": 37,
            "p99": 16
          }
        },
        {
          "provider": "Sail Research",
          "tag": "sail-research/us",
          "tier": null,
          "rates": [
            0.15,
            0.042,
            0.3
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 53,
            "p75": 46,
            "p90": 40,
            "p95": 37,
            "p99": 33
          }
        },
        {
          "provider": "Sail Research",
          "tag": "sail-research/fp4",
          "tier": null,
          "rates": [
            0.15,
            0.042,
            0.3
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 44,
            "p75": 32,
            "p90": 19,
            "p95": 15,
            "p99": 11
          }
        },
        {
          "provider": "Mancer 2",
          "tag": "mancer/fp8",
          "tier": null,
          "rates": [
            0.15,
            0.05,
            0.5
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 85,
            "p75": 62.5,
            "p90": 47,
            "p95": 40,
            "p99": 29.1
          }
        },
        {
          "provider": "SiliconFlow",
          "tag": "siliconflow/fp8",
          "tier": null,
          "rates": [
            0.22,
            0.028,
            0.66
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "throughput": {
            "p50": 48.5,
            "p75": 36,
            "p90": 25,
            "p95": 18.9,
            "p99": 1
          }
        },
        {
          "provider": "Alibaba",
          "tag": "alibaba",
          "tier": null,
          "rates": [
            0.352,
            0.0352,
            1.056
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "logs",
          "throughput": {
            "p50": 138,
            "p75": 94.5,
            "p90": 59.6,
            "p95": 53.3,
            "p99": 27.32
          },
          "schedule": [
            {
              "rates": [
                0.352,
                0.0352,
                1.056
              ],
              "utc_start": 0,
              "utc_end": 1400
            },
            {
              "rates": [
                0.176,
                0.0176,
                0.528
              ],
              "utc_start": 1400,
              "utc_end": 0
            }
          ]
        },
        {
          "provider": "Alibaba",
          "tag": "alibaba/us-east-1",
          "tier": null,
          "rates": [
            0.374,
            0.0374,
            1.122
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "logs",
          "throughput": {
            "p50": 115,
            "p75": 78,
            "p90": 53.9,
            "p95": 43,
            "p99": 24.17
          },
          "schedule": [
            {
              "rates": [
                0.374,
                0.0374,
                1.122
              ],
              "utc_start": 0,
              "utc_end": 1400
            },
            {
              "rates": [
                0.187,
                0.0187,
                0.561
              ],
              "utc_start": 1400,
              "utc_end": 0
            }
          ]
        },
        {
          "provider": "Novita",
          "tag": "novita/fp8",
          "tier": null,
          "rates": [
            0.418,
            0.0266,
            1.254
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "throughput": {
            "p50": 61,
            "p75": 51,
            "p90": 42,
            "p95": 36,
            "p99": 26
          }
        },
        {
          "provider": "Chutes",
          "tag": "chutes/fp8",
          "tier": null,
          "rates": [
            0.44,
            0.044,
            1.32
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "throughput": {
            "p50": 51,
            "p75": 43,
            "p90": 34,
            "p95": 31.7,
            "p99": 24.7
          }
        }
      ]
    },
    {
      "id": "deepseek/deepseek-v4-flash",
      "name": "DeepSeek V4 Flash 0423",
      "rank": 12,
      "volume": "1.89T",
      "endpoints": [
        {
          "provider": "Relace",
          "tag": "relace/fp4",
          "tier": null,
          "rates": [
            0.0251,
            0.0251,
            0.45
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 160,
            "p75": 98,
            "p90": 60,
            "p95": 45,
            "p99": 25
          }
        },
        {
          "provider": "Baidu",
          "tag": "baidu/fp8",
          "tier": null,
          "rates": [
            0.02646,
            0.005292,
            0.05292
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "throughput": {
            "p50": 87,
            "p75": 73,
            "p90": 57,
            "p95": 49,
            "p99": 37
          }
        },
        {
          "provider": "StreamLake",
          "tag": "streamlake/fp8",
          "tier": null,
          "rates": [
            0.028,
            0.0056,
            0.056
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "throughput": {
            "p50": 58,
            "p75": 49,
            "p90": 41,
            "p95": 36,
            "p99": 25
          }
        },
        {
          "provider": "Fireworks",
          "tag": "fireworks",
          "tier": null,
          "rates": [
            0.07,
            0.014,
            0.14
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 6,
            "p75": 3,
            "p90": 2,
            "p95": 2,
            "p99": 1
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/fp8/flex",
          "tier": "flex",
          "rates": [
            0.072,
            0.0144,
            0.144
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 76,
            "p75": 44.75,
            "p90": 31.9,
            "p95": 25.9,
            "p99": 18.19
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/fp8",
          "tier": null,
          "rates": [
            0.09,
            0.018,
            0.18
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 90,
            "p75": 62,
            "p90": 41,
            "p95": 31,
            "p99": 21
          }
        },
        {
          "provider": "Wafer",
          "tag": "wafer/mxfp4",
          "tier": null,
          "rates": [
            0.12,
            0.024,
            0.17
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "throughput": {
            "p50": 161,
            "p75": 120,
            "p90": 95,
            "p95": 83,
            "p99": 61
          }
        },
        {
          "provider": "SiliconFlow",
          "tag": "siliconflow/fp8",
          "tier": null,
          "rates": [
            0.13,
            0.028,
            0.28
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "throughput": {
            "p50": 115,
            "p75": 102,
            "p90": 67,
            "p95": 52,
            "p99": 40
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/fp8/priority",
          "tier": "priority",
          "rates": [
            0.135,
            0.027,
            0.27
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 86,
            "p75": 61,
            "p90": 41,
            "p95": 32,
            "p99": 20.6
          }
        },
        {
          "provider": "Venice",
          "tag": "venice",
          "tier": null,
          "rates": [
            0.138,
            0.028,
            0.275
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 70,
            "p75": 49,
            "p90": 32,
            "p95": 25,
            "p99": 16.98
          }
        },
        {
          "provider": "Featherless",
          "tag": "featherless/fp8",
          "tier": null,
          "rates": [
            0.14,
            0.03,
            0.28
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 59,
            "p75": 41,
            "p90": 29,
            "p95": 22,
            "p99": 10
          }
        },
        {
          "provider": "Parasail",
          "tag": "parasail/fp8",
          "tier": null,
          "rates": [
            0.14,
            0.07,
            0.28
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 116,
            "p75": 87,
            "p90": 66,
            "p95": 54,
            "p99": 35
          }
        },
        {
          "provider": "Mancer 2",
          "tag": "mancer/fp8",
          "tier": null,
          "rates": [
            0.18,
            0.075,
            0.5
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 82,
            "p75": 64.75,
            "p90": 43.4,
            "p95": 36.55,
            "p99": 27.28
          }
        },
        {
          "provider": "Azure",
          "tag": "azure/us",
          "tier": null,
          "rates": [
            0.21,
            0.031,
            0.56
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 125,
            "p75": 94,
            "p90": 68,
            "p95": 57,
            "p99": 32.75
          }
        }
      ]
    },
    {
      "id": "xiaomi/mimo-v2.6-flash",
      "name": "MiMo-V2.6-Flash",
      "rank": 13,
      "volume": "1.53T",
      "endpoints": [
        {
          "provider": "Darkbloom",
          "tag": "darkbloom/fp4",
          "tier": null,
          "rates": [
            0.1,
            0.0028,
            0.28
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "logs",
          "throughput": {
            "p50": 21,
            "p75": 16,
            "p90": 12,
            "p95": 10,
            "p99": 7
          }
        },
        {
          "provider": "Cohere",
          "tag": "cohere/fp8",
          "tier": null,
          "rates": [
            0.14,
            0.003,
            0.28
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 53,
            "p75": 38,
            "p90": 25,
            "p95": 18,
            "p99": 8
          }
        },
        {
          "provider": "Makora",
          "tag": "makora/fp8",
          "tier": null,
          "rates": [
            0.14,
            0.004,
            0.28
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 114,
            "p75": 80,
            "p90": 53,
            "p95": 41,
            "p99": 20
          }
        },
        {
          "provider": "Venice",
          "tag": "venice/fp8",
          "tier": null,
          "rates": [
            0.14,
            0.0028,
            0.28
          ],
          "status": -2,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 42,
            "p75": 22,
            "p90": 10,
            "p95": 6.8,
            "p99": 3
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/fp8",
          "tier": null,
          "rates": [
            0.14,
            0.0028,
            0.28
          ],
          "status": -2,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 51,
            "p75": 31,
            "p90": 15,
            "p95": 9.5,
            "p99": 5
          }
        },
        {
          "provider": "Xiaomi",
          "tag": "xiaomi/fp8",
          "tier": null,
          "rates": [
            0.14,
            0.0028,
            0.28
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "throughput": {
            "p50": 33,
            "p75": 27,
            "p90": 20,
            "p95": 16,
            "p99": 9
          }
        },
        {
          "provider": "Featherless",
          "tag": "featherless/fp8",
          "tier": null,
          "rates": [
            0.15,
            0.03,
            0.48
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 199,
            "p75": 103.5,
            "p90": 51.8,
            "p95": 38,
            "p99": 7.74
          }
        },
        {
          "provider": "Tenstorrent",
          "tag": "tenstorrent/fp8",
          "tier": null,
          "rates": [
            0.165,
            0.004,
            0.33
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 48,
            "p75": 27.5,
            "p90": 23,
            "p95": 20.8,
            "p99": 12.28
          }
        }
      ]
    },
    {
      "id": "tencent/hy4",
      "name": "Hy4",
      "rank": 14,
      "volume": "1.47T",
      "endpoints": [
        {
          "provider": "Tencent",
          "tag": "tencent/fp4",
          "tier": null,
          "rates": [
            0.417,
            0.021,
            1.2505
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "logs",
          "throughput": {
            "p50": 73,
            "p75": 42,
            "p90": 22,
            "p95": 16,
            "p99": 10
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/fp4",
          "tier": null,
          "rates": [
            0.834,
            0.042,
            2.501
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 49,
            "p75": 41,
            "p90": 32,
            "p95": 24,
            "p99": 12
          }
        },
        {
          "provider": "Together",
          "tag": "together",
          "tier": null,
          "rates": [
            0.834,
            0.042,
            2.501
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 82,
            "p75": 68,
            "p90": 53,
            "p95": 44,
            "p99": 22.67
          }
        }
      ]
    },
    {
      "id": "qwen/qwen3.8-flash",
      "name": "Qwen3.8 Flash",
      "rank": 15,
      "volume": "960B",
      "endpoints": [
        {
          "provider": "Alibaba",
          "tag": "alibaba/us-east-1",
          "tier": null,
          "rates": [
            0.15,
            0.016,
            0.47
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "logs",
          "throughput": {
            "p50": 64,
            "p75": 49,
            "p90": 34,
            "p95": 21,
            "p99": 9
          }
        },
        {
          "provider": "Alibaba",
          "tag": "alibaba",
          "tier": null,
          "rates": [
            0.15,
            0.016,
            0.47
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "logs",
          "throughput": {
            "p50": 85,
            "p75": 62,
            "p90": 43,
            "p95": 30,
            "p99": 12
          },
          "write": 0.2
        },
        {
          "provider": "Featherless",
          "tag": "featherless/fp8",
          "tier": null,
          "rates": [
            0.15,
            0.03,
            0.5
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 38,
            "p75": 28,
            "p90": 25,
            "p95": 21,
            "p99": 11.86
          }
        }
      ]
    },
    {
      "id": "z-ai/glm-5.2",
      "name": "GLM 5.2",
      "rank": 16,
      "volume": "902B",
      "endpoints": [
        {
          "provider": "Relace",
          "tag": "relace/fp4",
          "tier": null,
          "rates": [
            0.0069,
            0.13,
            2.61
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 107,
            "p75": 87,
            "p90": 69,
            "p95": 59,
            "p99": 41
          }
        },
        {
          "provider": "Wafer",
          "tag": "wafer/us",
          "tier": null,
          "rates": [
            0.007,
            0.006,
            6.8
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 166,
            "p75": 124,
            "p90": 84,
            "p95": 61,
            "p99": 27.91
          }
        },
        {
          "provider": "Baidu",
          "tag": "baidu/fp8",
          "tier": null,
          "rates": [
            0.189,
            0.0351,
            0.594
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "throughput": {
            "p50": 58,
            "p75": 53,
            "p90": 44,
            "p95": 36,
            "p99": 22
          }
        },
        {
          "provider": "Wafer",
          "tag": "wafer",
          "tier": null,
          "rates": [
            0.19,
            0.18,
            8
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 158,
            "p75": 126,
            "p90": 86,
            "p95": 62.45,
            "p99": 27.58
          }
        },
        {
          "provider": "StreamLake",
          "tag": "streamlake/fp8",
          "tier": null,
          "rates": [
            0.28,
            0.052,
            0.88
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "throughput": {
            "p50": 51,
            "p75": 40,
            "p90": 27,
            "p95": 21,
            "p99": 13
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/fp4/flex",
          "tier": "flex",
          "rates": [
            0.45,
            0.084,
            1.44
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 58,
            "p75": 41,
            "p90": 27,
            "p95": 18,
            "p99": 8
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/fp4",
          "tier": null,
          "rates": [
            0.5625,
            0.105,
            1.8
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 61,
            "p75": 38,
            "p90": 22,
            "p95": 16,
            "p99": 5.33
          }
        },
        {
          "provider": "CoreWeave",
          "tag": "coreweave/fp4",
          "tier": null,
          "rates": [
            0.62,
            0.14,
            2.42
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 210.5,
            "p75": 150,
            "p90": 103,
            "p95": 70,
            "p99": 48
          }
        },
        {
          "provider": "Morph",
          "tag": "morph/fp8",
          "tier": null,
          "rates": [
            0.643,
            0.217,
            1.978
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 61,
            "p75": 54,
            "p90": 47,
            "p95": 44,
            "p99": 35.2
          }
        },
        {
          "provider": "SiliconFlow",
          "tag": "siliconflow/fp8",
          "tier": null,
          "rates": [
            0.651,
            0.13,
            2.046
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "throughput": {
            "p50": 69,
            "p75": 63,
            "p90": 58,
            "p95": 55,
            "p99": 47.7
          }
        },
        {
          "provider": "DigitalOcean",
          "tag": "digitalocean",
          "tier": null,
          "rates": [
            0.7,
            0.105,
            2.2
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 81,
            "p75": 68.5,
            "p90": 54.5,
            "p95": 39.5,
            "p99": 18
          }
        },
        {
          "provider": "Novita",
          "tag": "novita/fp8",
          "tier": null,
          "rates": [
            0.77,
            0.143,
            2.42
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "throughput": {
            "p50": 84,
            "p75": 76,
            "p90": 71,
            "p95": 67.7,
            "p99": 50.9
          }
        },
        {
          "provider": "Featherless",
          "tag": "featherless",
          "tier": null,
          "rates": [
            0.84,
            0.156,
            2.64
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 60,
            "p75": 36,
            "p90": 22,
            "p95": 15,
            "p99": 7.5
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/fp4/priority",
          "tier": "priority",
          "rates": [
            0.84375,
            0.1575,
            2.7
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 74,
            "p75": 43,
            "p90": 24,
            "p95": 15.45,
            "p99": 7.09
          }
        },
        {
          "provider": "Alibaba",
          "tag": "alibaba/fp8",
          "tier": null,
          "rates": [
            0.966,
            0.1932,
            3.036
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "throughput": {
            "p50": 60,
            "p75": 42,
            "p90": 31,
            "p95": 26,
            "p99": 17
          }
        },
        {
          "provider": "Alibaba",
          "tag": "alibaba/fp8/us-east-1",
          "tier": null,
          "rates": [
            1.12,
            0.224,
            3.52
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "throughput": {
            "p50": 58,
            "p75": 45,
            "p90": 32,
            "p95": 25,
            "p99": 12
          }
        },
        {
          "provider": "Nebius",
          "tag": "nebius/fp4",
          "tier": null,
          "rates": [
            1.4,
            0.14,
            4.4
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 92,
            "p75": 70,
            "p90": 46,
            "p95": 19,
            "p99": 6
          }
        },
        {
          "provider": "Mistral",
          "tag": "mistral/zdr",
          "tier": null,
          "rates": [
            1.4,
            0.14,
            4.4
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 81,
            "p75": 45,
            "p90": 29.4,
            "p95": 25,
            "p99": 20.64
          }
        },
        {
          "provider": "BaseTen",
          "tag": "baseten/fp8/us",
          "tier": null,
          "rates": [
            1.4,
            0.14,
            4.4
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 110,
            "p75": 71,
            "p90": 44.9,
            "p95": 36,
            "p99": 23
          }
        },
        {
          "provider": "Together",
          "tag": "together",
          "tier": null,
          "rates": [
            1.4,
            0.26,
            4.4
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 146,
            "p75": 120,
            "p90": 97,
            "p95": 84,
            "p99": 57.65
          }
        },
        {
          "provider": "BaseTen",
          "tag": "baseten/fp8",
          "tier": null,
          "rates": [
            1.4,
            0.14,
            4.4
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 83,
            "p75": 68,
            "p90": 55,
            "p95": 46,
            "p99": 32.64
          }
        },
        {
          "provider": "Venice",
          "tag": "venice/fp8",
          "tier": null,
          "rates": [
            1.4,
            0.26,
            4.4
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 95,
            "p75": 68,
            "p90": 53.9,
            "p95": 42.95,
            "p99": 23.78
          }
        },
        {
          "provider": "Parasail",
          "tag": "parasail/fp4",
          "tier": null,
          "rates": [
            1.4,
            0.26,
            4.4
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 123,
            "p75": 82,
            "p90": 57.2,
            "p95": 49.1,
            "p99": 30.04
          }
        },
        {
          "provider": "Friendli",
          "tag": "friendli",
          "tier": null,
          "rates": [
            1.4,
            0.26,
            4.4
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "logs",
          "throughput": {
            "p50": 156,
            "p75": 130,
            "p90": 100.1,
            "p95": 84.05,
            "p99": 56
          }
        },
        {
          "provider": "Z.AI",
          "tag": "z-ai/fp8",
          "tier": null,
          "rates": [
            1.4,
            0.26,
            4.4
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "throughput": {
            "p50": 39.5,
            "p75": 27,
            "p90": 21,
            "p95": 18,
            "p99": 10
          }
        },
        {
          "provider": "Mistral",
          "tag": "mistral/eu",
          "tier": null,
          "rates": [
            1.54,
            0.154,
            4.84
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 143,
            "p75": 73,
            "p90": 28,
            "p95": 12,
            "p99": 2
          }
        },
        {
          "provider": "BaseTen",
          "tag": "baseten/us/fast",
          "tier": "priority",
          "rates": [
            2.1,
            0.21,
            6.6
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 252,
            "p75": 178,
            "p90": 114,
            "p95": 98,
            "p99": 52.64
          }
        },
        {
          "provider": "BaseTen",
          "tag": "baseten/fast",
          "tier": "priority",
          "rates": [
            2.1,
            0.21,
            6.6
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 381.5,
            "p75": 260,
            "p90": 159.3,
            "p95": 113,
            "p99": 76
          }
        },
        {
          "provider": "Alibaba",
          "tag": "alibaba/fast",
          "tier": "priority",
          "rates": [
            2.31,
            0.462,
            7.26
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "throughput": {
            "p50": 98,
            "p75": 53,
            "p90": 32,
            "p95": 24,
            "p99": 11
          }
        }
      ]
    },
    {
      "id": "qwen/qwen3.8-27b",
      "name": "Qwen3.8 27B",
      "rank": 17,
      "volume": "757B",
      "endpoints": [
        {
          "provider": "Darkbloom",
          "tag": "darkbloom/fp4",
          "tier": null,
          "rates": [
            0.035,
            0.0175,
            1.5
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "logs",
          "throughput": {
            "p50": 65,
            "p75": 45,
            "p90": 26,
            "p95": 17,
            "p99": 6.62
          }
        },
        {
          "provider": "Chutes",
          "tag": "chutes/fp8",
          "tier": null,
          "rates": [
            0.039,
            0.0039,
            1.25
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "throughput": {
            "p50": 39,
            "p75": 32,
            "p90": 26,
            "p95": 22,
            "p99": 9
          }
        },
        {
          "provider": "Near AI",
          "tag": "near-ai/fp8",
          "tier": null,
          "rates": [
            0.04,
            0.018,
            1.35
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 78,
            "p75": 51,
            "p90": 32,
            "p95": 23,
            "p99": 13.14
          }
        },
        {
          "provider": "Ionstream",
          "tag": "ionstream/fp8",
          "tier": null,
          "rates": [
            0.04,
            0.02,
            1.95
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 63,
            "p75": 52,
            "p90": 46,
            "p95": 42,
            "p99": 36
          }
        },
        {
          "provider": "Modal",
          "tag": "modal",
          "tier": null,
          "rates": [
            0.04,
            0.02,
            2.3
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 139,
            "p75": 86,
            "p90": 59.3,
            "p95": 45,
            "p99": 20
          }
        },
        {
          "provider": "PrimeIntellect",
          "tag": "primeintellect/flex",
          "tier": "flex",
          "rates": [
            0.06,
            0.05,
            1.95
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 180,
            "p75": 156,
            "p90": 137.2,
            "p95": 131.2,
            "p99": 92.1
          }
        },
        {
          "provider": "Wafer",
          "tag": "wafer/fp8",
          "tier": null,
          "rates": [
            0.06,
            0.059,
            1.96
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 430,
            "p75": 278,
            "p90": 176,
            "p95": 131,
            "p99": 75.91
          }
        },
        {
          "provider": "Pearl Research",
          "tag": "pearl-research/fp8",
          "tier": null,
          "rates": [
            0.1,
            0.02,
            2
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 131,
            "p75": 93,
            "p90": 60,
            "p95": 54,
            "p99": 34
          }
        },
        {
          "provider": "Mancer 2",
          "tag": "mancer/fp8",
          "tier": null,
          "rates": [
            0.125,
            0.03,
            1.5
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 33,
            "p75": 31,
            "p90": 30,
            "p95": 28,
            "p99": 25
          }
        },
        {
          "provider": "Tenstorrent",
          "tag": "tenstorrent/fp8",
          "tier": null,
          "rates": [
            0.13,
            0.044,
            1.4
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 116,
            "p75": 89,
            "p90": 57,
            "p95": 41,
            "p99": 11
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/fp8",
          "tier": null,
          "rates": [
            0.15,
            0.0375,
            1.875
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 48,
            "p75": 42,
            "p90": 36,
            "p95": 33,
            "p99": 25
          }
        },
        {
          "provider": "StreamLake",
          "tag": "streamlake",
          "tier": null,
          "rates": [
            0.175,
            0.035,
            1.05
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "logs",
          "throughput": {
            "p50": 92,
            "p75": 74.75,
            "p90": 55.1,
            "p95": 48.55,
            "p99": 35
          }
        },
        {
          "provider": "ModelRun",
          "tag": "modelrun/fp4",
          "tier": null,
          "rates": [
            0.2,
            0.09,
            2.5
          ],
          "status": -2,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 239,
            "p75": 211,
            "p90": 164.9,
            "p95": 133.6,
            "p99": 99
          }
        },
        {
          "provider": "AkashML",
          "tag": "akashml/fp8",
          "tier": null,
          "rates": [
            0.225,
            0.05,
            1.98
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 41,
            "p75": 35,
            "p90": 31,
            "p95": 28,
            "p99": 20.6
          }
        },
        {
          "provider": "PrimeIntellect",
          "tag": "primeintellect/fp8",
          "tier": null,
          "rates": [
            0.24,
            0.05,
            2.2
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 109,
            "p75": 77,
            "p90": 56.9,
            "p95": 45.9,
            "p99": 30
          }
        },
        {
          "provider": "Parasail",
          "tag": "parasail/fp8",
          "tier": null,
          "rates": [
            0.24,
            0.05,
            2.2
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 104,
            "p75": 79,
            "p90": 65,
            "p95": 52,
            "p99": 40
          }
        },
        {
          "provider": "CoreWeave",
          "tag": "coreweave/fp8",
          "tier": null,
          "rates": [
            0.4,
            0.15,
            3
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 72,
            "p75": 47,
            "p90": 31,
            "p95": 26,
            "p99": 17
          }
        },
        {
          "provider": "SiliconFlow",
          "tag": "siliconflow/fp8",
          "tier": null,
          "rates": [
            0.425,
            0.085,
            2.55
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "throughput": {
            "p50": 22,
            "p75": 16,
            "p90": 12,
            "p95": 9,
            "p99": 6
          }
        },
        {
          "provider": "Alibaba",
          "tag": "alibaba",
          "tier": null,
          "rates": [
            0.425,
            0.085,
            2.55
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "logs",
          "throughput": {
            "p50": 71,
            "p75": 55.75,
            "p90": 41.3,
            "p95": 29,
            "p99": 14.63
          },
          "write": 0.53125
        },
        {
          "provider": "Nebius",
          "tag": "nebius/fp4",
          "tier": null,
          "rates": [
            0.45,
            0.1,
            3
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 246,
            "p75": 168,
            "p90": 114,
            "p95": 80,
            "p99": 36
          }
        },
        {
          "provider": "PrimeIntellect",
          "tag": "primeintellect/fast",
          "tier": "priority",
          "rates": [
            0.45,
            0.05,
            3.2
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 128,
            "p75": 92,
            "p90": 69.1,
            "p95": 61.05,
            "p99": 34.63
          }
        },
        {
          "provider": "Cloudflare",
          "tag": "cloudflare",
          "tier": null,
          "rates": [
            0.45,
            0.05,
            3.2
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 17,
            "p75": 12,
            "p90": 6,
            "p95": 4,
            "p99": 3
          }
        },
        {
          "provider": "Reka",
          "tag": "reka/fp8",
          "tier": null,
          "rates": [
            0.45,
            0.05,
            3.2
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 186,
            "p75": 137,
            "p90": 91.6,
            "p95": 74.3,
            "p99": 53.72
          }
        },
        {
          "provider": "Cerebras",
          "tag": "cerebras/fp16",
          "tier": null,
          "rates": [
            0.99,
            0.99,
            1.49
          ],
          "status": 0,
          "quantization": "fp16",
          "privacy": "private",
          "throughput": {
            "p50": 636,
            "p75": 399,
            "p90": 259.6,
            "p95": 214,
            "p99": 144.32
          }
        }
      ]
    },
    {
      "id": "moonshotai/kimi-k3",
      "name": "Kimi K3",
      "rank": 18,
      "volume": "748B",
      "endpoints": [
        {
          "provider": "Relace",
          "tag": "relace/fp4",
          "tier": null,
          "rates": [
            0.1453,
            0.14,
            12.2894
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 64,
            "p75": 25,
            "p90": 14,
            "p95": 10,
            "p99": 6
          }
        },
        {
          "provider": "Wafer",
          "tag": "wafer/fast",
          "tier": "priority",
          "rates": [
            0.153,
            0.152,
            16
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "throughput": {
            "p50": 88,
            "p75": 65,
            "p90": 28,
            "p95": 19,
            "p99": 13
          }
        },
        {
          "provider": "Wafer",
          "tag": "wafer",
          "tier": null,
          "rates": [
            0.192,
            0.182,
            16
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "throughput": {
            "p50": 86,
            "p75": 52.25,
            "p90": 22,
            "p95": 17,
            "p99": 12
          }
        },
        {
          "provider": "InferenceNet",
          "tag": "inference-net/us",
          "tier": null,
          "rates": [
            0.245,
            0.224,
            15.75
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 64,
            "p75": 24,
            "p90": 15.8,
            "p95": 13.4,
            "p99": 11
          }
        },
        {
          "provider": "InferenceNet",
          "tag": "inference-net/fp4",
          "tier": null,
          "rates": [
            0.245,
            0.224,
            15.75
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 65,
            "p75": 45,
            "p90": 17,
            "p95": 14,
            "p99": 10.96
          }
        },
        {
          "provider": "KT",
          "tag": "kt",
          "tier": null,
          "rates": [
            0.25,
            0.1,
            9
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "logs",
          "throughput": {
            "p50": 26,
            "p75": 6,
            "p90": 5,
            "p95": 4,
            "p99": 3.2
          }
        },
        {
          "provider": "Wafer",
          "tag": "wafer/us",
          "tier": null,
          "rates": [
            0.276,
            0.13,
            9.6
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "throughput": {
            "p50": 92,
            "p75": 71,
            "p90": 50,
            "p95": 33,
            "p99": 15
          }
        },
        {
          "provider": "Sail Research",
          "tag": "sail-research/fp4",
          "tier": null,
          "rates": [
            0.345,
            0.1725,
            16.58
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private"
        },
        {
          "provider": "InferenceNet",
          "tag": "inference-net/us/fast",
          "tier": "priority",
          "rates": [
            0.45,
            0.4,
            18
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 90,
            "p75": 38,
            "p90": 23,
            "p95": 19,
            "p99": 11
          }
        },
        {
          "provider": "InferenceNet",
          "tag": "inference-net/fast",
          "tier": "priority",
          "rates": [
            0.45,
            0.4,
            18
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 114,
            "p75": 49.75,
            "p90": 27,
            "p95": 22,
            "p99": 14
          }
        },
        {
          "provider": "Makora",
          "tag": "makora/fp4",
          "tier": null,
          "rates": [
            1,
            0.5,
            18
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 71,
            "p75": 25.25,
            "p90": 10,
            "p95": 7,
            "p99": 6
          }
        },
        {
          "provider": "Chutes",
          "tag": "chutes/mxfp4",
          "tier": null,
          "rates": [
            1.85,
            0.185,
            9.5
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "logs",
          "throughput": {
            "p50": 30,
            "p75": 28,
            "p90": 26.5,
            "p95": 25,
            "p99": 19.75
          }
        },
        {
          "provider": "DigitalOcean",
          "tag": "digitalocean",
          "tier": null,
          "rates": [
            2.55,
            0.255,
            12.95
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 15,
            "p75": 9,
            "p90": 7,
            "p95": 6,
            "p99": 6
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/mxfp4",
          "tier": null,
          "rates": [
            2.85,
            0.285,
            14.25
          ],
          "status": -2,
          "quantization": "mxfp4",
          "privacy": "private",
          "throughput": {
            "p50": 60,
            "p75": 7,
            "p90": 5,
            "p95": 4,
            "p99": 4
          }
        },
        {
          "provider": "Nebius",
          "tag": "nebius/fp4",
          "tier": null,
          "rates": [
            3,
            0.3,
            15
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 82,
            "p75": 61,
            "p90": 44,
            "p95": 37,
            "p99": 24
          }
        },
        {
          "provider": "River",
          "tag": "river",
          "tier": null,
          "rates": [
            3,
            0.3,
            15
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 222,
            "p75": 148,
            "p90": 93.4,
            "p95": 77,
            "p99": 47.44
          }
        },
        {
          "provider": "Amazon Bedrock",
          "tag": "amazon-bedrock/us-east-2",
          "tier": null,
          "rates": [
            3,
            0.3,
            15
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 76,
            "p75": 56,
            "p90": 37,
            "p95": 28.35,
            "p99": 17
          },
          "write": 3.75
        },
        {
          "provider": "Parasail",
          "tag": "parasail/fp4",
          "tier": null,
          "rates": [
            3,
            0.3,
            15
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 51,
            "p75": 40,
            "p90": 29,
            "p95": 10,
            "p99": 6
          }
        },
        {
          "provider": "Modal",
          "tag": "modal/mxfp4",
          "tier": null,
          "rates": [
            3,
            0.3,
            15
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "throughput": {
            "p50": 43,
            "p75": 33,
            "p90": 26,
            "p95": 24,
            "p99": 19
          }
        },
        {
          "provider": "Together",
          "tag": "together",
          "tier": null,
          "rates": [
            3,
            0.3,
            15
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 50,
            "p75": 40,
            "p90": 32,
            "p95": 28,
            "p99": 17
          }
        },
        {
          "provider": "Fireworks",
          "tag": "fireworks",
          "tier": null,
          "rates": [
            3,
            0.3,
            15
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 39,
            "p75": 31,
            "p90": 22,
            "p95": 16,
            "p99": 7
          }
        },
        {
          "provider": "BaseTen",
          "tag": "baseten/fp8",
          "tier": null,
          "rates": [
            3,
            0.3,
            15
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 153,
            "p75": 122,
            "p90": 97,
            "p95": 73.6,
            "p99": 55
          }
        },
        {
          "provider": "Moonshot AI",
          "tag": "moonshotai",
          "tier": null,
          "rates": [
            3,
            0.3,
            15
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "logs",
          "throughput": {
            "p50": 25,
            "p75": 20,
            "p90": 16,
            "p95": 14,
            "p99": 9
          }
        },
        {
          "provider": "Amazon Bedrock",
          "tag": "amazon-bedrock/us-east-1",
          "tier": null,
          "rates": [
            3.3,
            0.33,
            16.5
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 132,
            "p75": 71,
            "p90": 45,
            "p95": 38.35,
            "p99": 26.07
          },
          "write": 4.125
        },
        {
          "provider": "Alibaba",
          "tag": "alibaba",
          "tier": null,
          "rates": [
            3.45,
            0.345,
            17.25
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "logs",
          "throughput": {
            "p50": 45,
            "p75": 40,
            "p90": 33,
            "p95": 29.3,
            "p99": 25
          }
        },
        {
          "provider": "Parasail",
          "tag": "parasail/fast",
          "tier": "priority",
          "rates": [
            4.5,
            0.45,
            22.5
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 59.5,
            "p75": 48.25,
            "p90": 37.5,
            "p95": 34,
            "p99": 26.65
          }
        },
        {
          "provider": "Fireworks",
          "tag": "fireworks/us",
          "tier": null,
          "rates": [
            4.5,
            0.45,
            22.5
          ],
          "status": -5,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 35,
            "p75": 29,
            "p90": 24,
            "p95": 21,
            "p99": 15
          }
        },
        {
          "provider": "Fireworks",
          "tag": "fireworks/fast",
          "tier": "priority",
          "rates": [
            4.5,
            0.45,
            22.5
          ],
          "status": -5,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 65,
            "p75": 26,
            "p90": 16,
            "p95": 14,
            "p99": 10
          }
        }
      ]
    },
    {
      "id": "nvidia/nemotron-3.5-lightning:free",
      "name": "Nemotron 3.5 Lightning (free)",
      "rank": 19,
      "volume": "746B",
      "endpoints": [
        {
          "provider": "Nvidia",
          "tag": "nvidia/nvfp4",
          "tier": null,
          "rates": [
            0,
            null,
            0
          ],
          "status": 0,
          "quantization": "nvfp4",
          "privacy": "train",
          "throughput": {
            "p50": 125,
            "p75": 81,
            "p90": 49,
            "p95": 32,
            "p99": 11
          }
        }
      ]
    },
    {
      "id": "google/gemma-4-26b-a4b-it",
      "name": "Gemma 4 26B A4B",
      "rank": 20,
      "volume": "737B",
      "endpoints": [
        {
          "provider": "PrimeIntellect",
          "tag": "primeintellect/flex",
          "tier": "flex",
          "rates": [
            0.05,
            0.025,
            0.18
          ],
          "status": 0,
          "quantization": "bf16",
          "privacy": "private",
          "throughput": {
            "p50": 164,
            "p75": 145,
            "p90": 112.1,
            "p95": 99.1,
            "p99": 83.38
          }
        },
        {
          "provider": "Darkbloom",
          "tag": "darkbloom/int4",
          "tier": null,
          "rates": [
            0.05,
            0.0125,
            0.19
          ],
          "status": 0,
          "quantization": "int4",
          "privacy": "logs",
          "throughput": {
            "p50": 67,
            "p75": 55.75,
            "p90": 41,
            "p95": 31,
            "p99": 19.91
          }
        },
        {
          "provider": "Io Net",
          "tag": "io-net/fp8",
          "tier": null,
          "rates": [
            0.067,
            0.039,
            0.29
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 90,
            "p75": 69,
            "p90": 55,
            "p95": 47,
            "p99": 35
          }
        },
        {
          "provider": "NextBit",
          "tag": "nextbit/fp4",
          "tier": null,
          "rates": [
            0.0675,
            0.0375,
            0.225
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 129,
            "p75": 95,
            "p90": 74,
            "p95": 65,
            "p99": 51
          }
        },
        {
          "provider": "AkashML",
          "tag": "akashml/fp4",
          "tier": null,
          "rates": [
            0.07,
            0.046,
            0.24
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 64,
            "p75": 44,
            "p90": 33,
            "p95": 29,
            "p99": 23
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/fp8",
          "tier": null,
          "rates": [
            0.07,
            null,
            0.34
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 81,
            "p75": 67,
            "p90": 55,
            "p95": 49,
            "p99": 35
          }
        },
        {
          "provider": "Makora",
          "tag": "makora",
          "tier": null,
          "rates": [
            0.09,
            0.049,
            0.28
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 125,
            "p75": 86,
            "p90": 65,
            "p95": 56,
            "p99": 38
          }
        },
        {
          "provider": "PrimeIntellect",
          "tag": "primeintellect/bf16",
          "tier": null,
          "rates": [
            0.096,
            0.048,
            0.346
          ],
          "status": 0,
          "quantization": "bf16",
          "privacy": "private",
          "throughput": {
            "p50": 81,
            "p75": 37,
            "p90": 17,
            "p95": 10,
            "p99": 5
          }
        },
        {
          "provider": "CoreWeave",
          "tag": "coreweave/bf16",
          "tier": null,
          "rates": [
            0.1,
            0.05,
            0.3
          ],
          "status": 0,
          "quantization": "bf16",
          "privacy": "private",
          "throughput": {
            "p50": 118,
            "p75": 90,
            "p90": 67,
            "p95": 45,
            "p99": 25
          }
        },
        {
          "provider": "Cloudflare",
          "tag": "cloudflare",
          "tier": null,
          "rates": [
            0.1,
            0.05,
            0.3
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 44,
            "p75": 39,
            "p90": 35,
            "p95": 33,
            "p99": 24
          }
        },
        {
          "provider": "Venice",
          "tag": "venice/bf16",
          "tier": null,
          "rates": [
            0.13,
            0.05,
            0.4
          ],
          "status": 0,
          "quantization": "bf16",
          "privacy": "private",
          "throughput": {
            "p50": 74,
            "p75": 57,
            "p90": 43,
            "p95": 36,
            "p99": 24.77
          }
        },
        {
          "provider": "Parasail",
          "tag": "parasail/bf16",
          "tier": null,
          "rates": [
            0.13,
            0.05,
            0.4
          ],
          "status": 0,
          "quantization": "bf16",
          "privacy": "private",
          "throughput": {
            "p50": 71,
            "p75": 56,
            "p90": 43,
            "p95": 34,
            "p99": 19.77
          }
        },
        {
          "provider": "SiliconFlow",
          "tag": "siliconflow/fp8",
          "tier": null,
          "rates": [
            0.14,
            0.05,
            0.4
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "throughput": {
            "p50": 83,
            "p75": 55,
            "p90": 40,
            "p95": 35.2,
            "p99": 19.84
          }
        },
        {
          "provider": "Google",
          "tag": "google-vertex/global",
          "tier": null,
          "rates": [
            0.15,
            null,
            0.6
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "safety",
          "throughput": {
            "p50": 39,
            "p75": 31,
            "p90": 25,
            "p95": 23,
            "p99": 17
          }
        },
        {
          "provider": "PrimeIntellect",
          "tag": "primeintellect/fast",
          "tier": "priority",
          "rates": [
            0.2,
            0.1,
            0.72
          ],
          "status": 0,
          "quantization": "bf16",
          "privacy": "private",
          "throughput": {
            "p50": 93,
            "p75": 66,
            "p90": 48,
            "p95": 40,
            "p99": 22
          }
        }
      ]
    },
    {
      "id": "deepseek/deepseek-v4-pro-0813",
      "name": "DeepSeek V4 Pro 0813",
      "rank": 21,
      "volume": "734B",
      "endpoints": [
        {
          "provider": "Relace",
          "tag": "relace/fp4",
          "tier": null,
          "rates": [
            0.0999,
            0.0999,
            5
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 99,
            "p75": 80,
            "p90": 59,
            "p95": 45,
            "p99": 23
          }
        },
        {
          "provider": "Wafer",
          "tag": "wafer/us",
          "tier": null,
          "rates": [
            0.111,
            0.097,
            4.44
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "throughput": {
            "p50": 99,
            "p75": 77,
            "p90": 62,
            "p95": 52,
            "p99": 25
          }
        },
        {
          "provider": "Wafer",
          "tag": "wafer/mxfp4",
          "tier": null,
          "rates": [
            0.285,
            0.284,
            4.3
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "throughput": {
            "p50": 98,
            "p75": 86,
            "p90": 75,
            "p95": 69,
            "p99": 47.18
          }
        },
        {
          "provider": "Baidu",
          "tag": "baidu/fp8",
          "tier": null,
          "rates": [
            0.65868,
            0.020958,
            1.97604
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "throughput": {
            "p50": 48,
            "p75": 38,
            "p90": 28,
            "p95": 26,
            "p99": 22
          }
        },
        {
          "provider": "StreamLake",
          "tag": "streamlake",
          "tier": null,
          "rates": [
            0.66,
            0.022,
            1.98
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "logs",
          "throughput": {
            "p50": 39,
            "p75": 27,
            "p90": 23,
            "p95": 21,
            "p99": 16
          }
        },
        {
          "provider": "DeepSeek",
          "tag": "deepseek",
          "tier": null,
          "rates": [
            0.66,
            0.022,
            1.98
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "train",
          "throughput": {
            "p50": 54,
            "p75": 43,
            "p90": 34,
            "p95": 30,
            "p99": 23
          },
          "schedule": [
            {
              "rates": [
                0.66,
                0.022,
                1.98
              ],
              "utc_days": [
                "saturday",
                "sunday"
              ]
            },
            {
              "rates": [
                0.66,
                0.022,
                1.98
              ],
              "utc_days": [
                "monday",
                "tuesday",
                "wednesday",
                "thursday",
                "friday"
              ],
              "utc_start": 0,
              "utc_end": 100
            },
            {
              "rates": [
                1.32,
                0.044,
                3.96
              ],
              "utc_days": [
                "monday",
                "tuesday",
                "wednesday",
                "thursday",
                "friday"
              ],
              "utc_start": 100,
              "utc_end": 400
            },
            {
              "rates": [
                0.66,
                0.022,
                1.98
              ],
              "utc_days": [
                "monday",
                "tuesday",
                "wednesday",
                "thursday",
                "friday"
              ],
              "utc_start": 400,
              "utc_end": 600
            },
            {
              "rates": [
                1.32,
                0.044,
                3.96
              ],
              "utc_days": [
                "monday",
                "tuesday",
                "wednesday",
                "thursday",
                "friday"
              ],
              "utc_start": 600,
              "utc_end": 1000
            },
            {
              "rates": [
                0.66,
                0.022,
                1.98
              ],
              "utc_days": [
                "monday",
                "tuesday",
                "wednesday",
                "thursday",
                "friday"
              ],
              "utc_start": 1000,
              "utc_end": 0
            }
          ]
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/fp8/flex",
          "tier": "flex",
          "rates": [
            1.04,
            0.08,
            2.08
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 36,
            "p75": 31,
            "p90": 25.5,
            "p95": 23,
            "p99": 19
          }
        },
        {
          "provider": "Pearl Research",
          "tag": "pearl-research/fp8",
          "tier": null,
          "rates": [
            1.1,
            0.043,
            3.3
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 71,
            "p75": 47,
            "p90": 29,
            "p95": 22,
            "p99": 10
          }
        },
        {
          "provider": "Alibaba",
          "tag": "alibaba",
          "tier": null,
          "rates": [
            1.122,
            0.1122,
            3.366
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "logs",
          "throughput": {
            "p50": 49,
            "p75": 43.5,
            "p90": 37,
            "p95": 28.6,
            "p99": 20.66
          },
          "schedule": [
            {
              "rates": [
                1.122,
                0.1122,
                3.366
              ],
              "utc_start": 0,
              "utc_end": 1400
            },
            {
              "rates": [
                0.5808,
                0.05808,
                1.7424
              ],
              "utc_start": 1400,
              "utc_end": 0
            }
          ]
        },
        {
          "provider": "Novita",
          "tag": "novita/fp8",
          "tier": null,
          "rates": [
            1.254,
            0.0418,
            3.762
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "throughput": {
            "p50": 68,
            "p75": 64,
            "p90": 53.2,
            "p95": 47,
            "p99": 42.28
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/fp8",
          "tier": null,
          "rates": [
            1.3,
            0.1,
            2.6
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 73,
            "p75": 57,
            "p90": 45,
            "p95": 39,
            "p99": 25.72
          }
        },
        {
          "provider": "CoreWeave",
          "tag": "coreweave/fp8",
          "tier": null,
          "rates": [
            1.31,
            0.044,
            3.96
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 62,
            "p75": 40,
            "p90": 27,
            "p95": 21,
            "p99": 10
          }
        },
        {
          "provider": "BaseTen",
          "tag": "baseten/fp4",
          "tier": null,
          "rates": [
            1.32,
            0.132,
            3.96
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 74,
            "p75": 56,
            "p90": 47,
            "p95": 41.4,
            "p99": 34.68
          }
        },
        {
          "provider": "Alibaba",
          "tag": "alibaba/us-east-1",
          "tier": null,
          "rates": [
            1.32,
            0.132,
            3.96
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "logs",
          "throughput": {
            "p50": 45,
            "p75": 37,
            "p90": 25,
            "p95": 21,
            "p99": 16
          },
          "schedule": [
            {
              "rates": [
                1.32,
                0.132,
                3.96
              ],
              "utc_start": 0,
              "utc_end": 1400
            },
            {
              "rates": [
                0.66,
                0.066,
                1.98
              ],
              "utc_start": 1400,
              "utc_end": 0
            }
          ]
        },
        {
          "provider": "Nebius",
          "tag": "nebius/fp8",
          "tier": null,
          "rates": [
            1.32,
            0.04,
            3.96
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 50.5,
            "p75": 34.25,
            "p90": 18,
            "p95": 13.25,
            "p99": 4.05
          }
        },
        {
          "provider": "Parasail",
          "tag": "parasail/fp8",
          "tier": null,
          "rates": [
            1.32,
            0.044,
            3.96
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 58,
            "p75": 48,
            "p90": 31.6,
            "p95": 11,
            "p99": 4
          }
        },
        {
          "provider": "Together",
          "tag": "together",
          "tier": null,
          "rates": [
            1.32,
            0.13,
            3.96
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 79,
            "p75": 65,
            "p90": 49,
            "p95": 39,
            "p99": 20
          }
        },
        {
          "provider": "DigitalOcean",
          "tag": "digitalocean",
          "tier": null,
          "rates": [
            1.32,
            0.044,
            3.96
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 81,
            "p75": 68,
            "p90": 60,
            "p95": 55.65,
            "p99": 43.93
          }
        },
        {
          "provider": "SiliconFlow",
          "tag": "siliconflow/fp8",
          "tier": null,
          "rates": [
            1.32,
            0.044,
            3.96
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "throughput": {
            "p50": 49,
            "p75": 41,
            "p90": 25,
            "p95": 23,
            "p99": 18
          }
        },
        {
          "provider": "Venice",
          "tag": "venice",
          "tier": null,
          "rates": [
            1.65,
            0.165,
            4.95
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 63.5,
            "p75": 44,
            "p90": 27,
            "p95": 17,
            "p99": 2
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/fp8/priority",
          "tier": "priority",
          "rates": [
            1.95,
            0.15,
            3.9
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 57,
            "p75": 42,
            "p90": 8.2,
            "p95": 3,
            "p99": 1
          }
        },
        {
          "provider": "Parasail",
          "tag": "parasail/fast",
          "tier": "priority",
          "rates": [
            1.98,
            0.066,
            5.94
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 93,
            "p75": 78.5,
            "p90": 58.6,
            "p95": 36.2,
            "p99": 29
          }
        }
      ]
    },
    {
      "id": "xiaomi/mimo-v2.6-pro",
      "name": "MiMo-V2.6-Pro",
      "rank": 22,
      "volume": "726B",
      "endpoints": [
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/fp8",
          "tier": null,
          "rates": [
            0.387,
            0.00324,
            0.783
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 22,
            "p75": 15,
            "p90": 12,
            "p95": 10,
            "p99": 6
          }
        },
        {
          "provider": "Xiaomi",
          "tag": "xiaomi/fp8",
          "tier": null,
          "rates": [
            0.435,
            0.0036,
            0.87
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "throughput": {
            "p50": 32,
            "p75": 25.75,
            "p90": 19,
            "p95": 15,
            "p99": 10
          }
        },
        {
          "provider": "PrimaLabs",
          "tag": "primalabs/fp8",
          "tier": null,
          "rates": [
            2.64,
            0.024,
            5.28
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 143,
            "p75": 104,
            "p90": 70.9,
            "p95": 50,
            "p99": 21.79
          }
        }
      ]
    },
    {
      "id": "deepseek/deepseek-v4-pro",
      "name": "DeepSeek V4 Pro 0423",
      "rank": 23,
      "volume": "684B",
      "endpoints": [
        {
          "provider": "Baidu",
          "tag": "baidu/fp8",
          "tier": null,
          "rates": [
            0.20787,
            0.01722,
            0.41574
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "throughput": {
            "p50": 56,
            "p75": 47,
            "p90": 38,
            "p95": 34,
            "p99": 26
          }
        },
        {
          "provider": "StreamLake",
          "tag": "streamlake/fp8",
          "tier": null,
          "rates": [
            0.2088,
            0.0174,
            0.4176
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "throughput": {
            "p50": 43,
            "p75": 37,
            "p90": 31,
            "p95": 28,
            "p99": 21
          }
        },
        {
          "provider": "Relace",
          "tag": "relace/fp4",
          "tier": null,
          "rates": [
            0.89,
            0.2,
            1.5069
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 139,
            "p75": 102,
            "p90": 72,
            "p95": 52,
            "p99": 20
          }
        },
        {
          "provider": "SiliconFlow",
          "tag": "siliconflow/fp8",
          "tier": null,
          "rates": [
            0.9,
            0.08,
            1.7
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "throughput": {
            "p50": 39,
            "p75": 34,
            "p90": 30,
            "p95": 27,
            "p99": 23
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/fp8/flex",
          "tier": "flex",
          "rates": [
            1.04,
            0.08,
            2.08
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 57.5,
            "p75": 49,
            "p90": 28.3,
            "p95": 24.05,
            "p99": 16.61
          }
        },
        {
          "provider": "Novita",
          "tag": "novita/fp8",
          "tier": null,
          "rates": [
            1.28,
            0.108,
            2.56
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "throughput": {
            "p50": 60,
            "p75": 45,
            "p90": 37,
            "p95": 33,
            "p99": 25.34
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/fp8",
          "tier": null,
          "rates": [
            1.3,
            0.1,
            2.6
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 63,
            "p75": 48,
            "p90": 37,
            "p95": 30,
            "p99": 13.22
          }
        },
        {
          "provider": "Alibaba",
          "tag": "alibaba/fp8",
          "tier": null,
          "rates": [
            1.416,
            0.118,
            2.832
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "throughput": {
            "p50": 37,
            "p75": 30,
            "p90": 23,
            "p95": 19.5,
            "p99": 13.3
          }
        },
        {
          "provider": "Alibaba",
          "tag": "alibaba/fp8/us-east-1",
          "tier": null,
          "rates": [
            1.56,
            0.13,
            3.12
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "throughput": {
            "p50": 38,
            "p75": 28,
            "p90": 23,
            "p95": 20,
            "p99": 15
          }
        },
        {
          "provider": "Venice",
          "tag": "venice",
          "tier": null,
          "rates": [
            1.65,
            0.33,
            3.301
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 50,
            "p75": 36,
            "p90": 29.6,
            "p95": 23.2,
            "p99": 16.16
          }
        },
        {
          "provider": "Azure",
          "tag": "azure/us",
          "tier": null,
          "rates": [
            1.91,
            0.16,
            3.83
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 90,
            "p75": 70,
            "p90": 56.9,
            "p95": 49,
            "p99": 24.13
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/fp8/priority",
          "tier": "priority",
          "rates": [
            1.95,
            0.15,
            3.9
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 65,
            "p75": 51,
            "p90": 38,
            "p95": 31.6,
            "p99": 16.72
          }
        }
      ]
    },
    {
      "id": "qwen/qwen3.6-35b-a3b",
      "name": "Qwen3.6 35B A3B",
      "rank": 24,
      "volume": "661B",
      "endpoints": [
        {
          "provider": "Darkbloom",
          "tag": "darkbloom/fp4",
          "tier": null,
          "rates": [
            0.05,
            0.025,
            0.7
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "logs",
          "throughput": {
            "p50": 50,
            "p75": 43,
            "p90": 36,
            "p95": 32,
            "p99": 21
          }
        },
        {
          "provider": "PrimeIntellect",
          "tag": "primeintellect/flex",
          "tier": "flex",
          "rates": [
            0.06,
            0.054,
            0.45
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 247,
            "p75": 98,
            "p90": 60.6,
            "p95": 49,
            "p99": 27.92
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/fp8/flex",
          "tier": "flex",
          "rates": [
            0.08,
            0.08,
            0.76
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private"
        },
        {
          "provider": "Ambient",
          "tag": "ambient/fp8",
          "tier": null,
          "rates": [
            0.1,
            0.04,
            0.88
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "throughput": {
            "p50": 84.5,
            "p75": 58.25,
            "p90": 41.5,
            "p95": 36,
            "p99": 21.85
          }
        },
        {
          "provider": "CoreWeave",
          "tag": "coreweave/fp8",
          "tier": null,
          "rates": [
            0.1,
            0.035,
            0.89
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 144,
            "p75": 116,
            "p90": 68,
            "p95": 58,
            "p99": 45
          }
        },
        {
          "provider": "AkashML",
          "tag": "akashml/fp8",
          "tier": null,
          "rates": [
            0.1,
            0.05,
            0.9
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 68,
            "p75": 59,
            "p90": 50,
            "p95": 46,
            "p99": 32
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/fp8",
          "tier": null,
          "rates": [
            0.1,
            0.1,
            0.95
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 137,
            "p75": 121,
            "p90": 93,
            "p95": 76,
            "p99": 54
          }
        },
        {
          "provider": "Venice",
          "tag": "venice/fp8",
          "tier": null,
          "rates": [
            0.1,
            null,
            1
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 98,
            "p75": 67.25,
            "p90": 53,
            "p95": 44,
            "p99": 26.33
          }
        },
        {
          "provider": "PrimeIntellect",
          "tag": "primeintellect/fp8",
          "tier": null,
          "rates": [
            0.115,
            0.103,
            0.862
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 194,
            "p75": 117.75,
            "p90": 77,
            "p95": 61,
            "p99": 38
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/fp8/priority",
          "tier": "priority",
          "rates": [
            0.15,
            0.15,
            1.425
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 118,
            "p75": 90,
            "p90": 69,
            "p95": 60,
            "p99": 46.92
          }
        },
        {
          "provider": "PrimeIntellect",
          "tag": "primeintellect/fast",
          "tier": "priority",
          "rates": [
            0.24,
            0.216,
            1.8
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 392,
            "p75": 325.5,
            "p90": 264.5,
            "p95": 230.5,
            "p99": 95.95
          }
        },
        {
          "provider": "SiliconFlow",
          "tag": "siliconflow/fp8",
          "tier": null,
          "rates": [
            0.24,
            0.15,
            1.8
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "throughput": {
            "p50": 35,
            "p75": 29,
            "p90": 26,
            "p95": 24.9,
            "p99": 9.48
          }
        }
      ]
    },
    {
      "id": "google/gemma-4-31b-it",
      "name": "Gemma 4 31B",
      "rank": 25,
      "volume": "605B",
      "endpoints": [
        {
          "provider": "KT",
          "tag": "kt",
          "tier": null,
          "rates": [
            0.1,
            0.1,
            0.34
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "logs",
          "throughput": {
            "p50": 114,
            "p75": 68,
            "p90": 33,
            "p95": 18,
            "p99": 8
          }
        },
        {
          "provider": "CoreWeave",
          "tag": "coreweave/fp4",
          "tier": null,
          "rates": [
            0.1,
            0.1,
            0.34
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 61,
            "p75": 44,
            "p90": 32,
            "p95": 24,
            "p99": 12
          }
        },
        {
          "provider": "Venice",
          "tag": "venice/fp4",
          "tier": null,
          "rates": [
            0.12,
            0.05,
            0.36
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 37,
            "p75": 29,
            "p90": 21,
            "p95": 16,
            "p99": 11
          }
        },
        {
          "provider": "Chutes",
          "tag": "chutes/fp4",
          "tier": null,
          "rates": [
            0.12,
            0.012,
            0.37
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "logs",
          "throughput": {
            "p50": 22,
            "p75": 19,
            "p90": 14,
            "p95": 10,
            "p99": 6
          }
        },
        {
          "provider": "NextBit",
          "tag": "nextbit/fp4",
          "tier": null,
          "rates": [
            0.125,
            0.075,
            0.34
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 88,
            "p75": 65,
            "p90": 49,
            "p95": 40,
            "p99": 23
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/turbo",
          "tier": "priority",
          "rates": [
            0.135,
            0.075,
            0.51
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 47,
            "p75": 37,
            "p90": 30,
            "p95": 26,
            "p99": 17
          }
        },
        {
          "provider": "Crusoe",
          "tag": "crusoe/bf16",
          "tier": null,
          "rates": [
            0.14,
            0.14,
            0.4
          ],
          "status": 0,
          "quantization": "bf16",
          "privacy": "private",
          "throughput": {
            "p50": 47,
            "p75": 35,
            "p90": 22,
            "p95": 15,
            "p99": 7.62
          }
        },
        {
          "provider": "Friendli",
          "tag": "friendli",
          "tier": null,
          "rates": [
            0.14,
            null,
            0.4
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "logs",
          "throughput": {
            "p50": 92,
            "p75": 67,
            "p90": 49,
            "p95": 38,
            "p99": 21
          }
        },
        {
          "provider": "Parasail",
          "tag": "parasail/fp8",
          "tier": null,
          "rates": [
            0.15,
            0.06,
            0.4
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 44,
            "p75": 32,
            "p90": 23,
            "p95": 19,
            "p99": 13
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/fp8/flex",
          "tier": "flex",
          "rates": [
            0.16,
            null,
            0.32
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 39,
            "p75": 31,
            "p90": 26,
            "p95": 23,
            "p99": 10
          }
        },
        {
          "provider": "PrimeIntellect",
          "tag": "primeintellect/fp8",
          "tier": null,
          "rates": [
            0.2,
            0.1,
            0.335
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 37,
            "p75": 28,
            "p90": 18,
            "p95": 14.1,
            "p99": 6.02
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/fp8",
          "tier": null,
          "rates": [
            0.2,
            null,
            0.4
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 28,
            "p75": 22,
            "p90": 18,
            "p95": 15,
            "p99": 10
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/fp8/priority",
          "tier": "priority",
          "rates": [
            0.3,
            null,
            0.6
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 32,
            "p75": 26,
            "p90": 19,
            "p95": 15,
            "p99": 9.85
          }
        },
        {
          "provider": "Modal",
          "tag": "modal",
          "tier": null,
          "rates": [
            0.34,
            0.1,
            0.1
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 112,
            "p75": 82,
            "p90": 53.5,
            "p95": 43,
            "p99": 27
          }
        },
        {
          "provider": "SambaNova",
          "tag": "sambanova",
          "tier": null,
          "rates": [
            0.38,
            null,
            1.15
          ],
          "status": -5,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 141,
            "p75": 78,
            "p90": 38.6,
            "p95": 32.3,
            "p99": 22.78
          }
        },
        {
          "provider": "ModelRun",
          "tag": "modelrun/fp4",
          "tier": null,
          "rates": [
            0.75,
            0.2,
            1
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 218,
            "p75": 181,
            "p90": 148,
            "p95": 124,
            "p99": 88
          }
        },
        {
          "provider": "SiliconFlow",
          "tag": "siliconflow/fp8",
          "tier": null,
          "rates": [
            0.75,
            0.25,
            1
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "throughput": {
            "p50": 46,
            "p75": 40,
            "p90": 35.8,
            "p95": 31.8,
            "p99": 22
          }
        }
      ]
    },
    {
      "id": "thinkingmachines/inkling-2-small",
      "name": "Inkling 2 Small",
      "rank": 26,
      "volume": "583B",
      "endpoints": [
        {
          "provider": "PrimeIntellect",
          "tag": "primeintellect/flex",
          "tier": "flex",
          "rates": [
            0.075,
            0.015,
            0.25
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 146,
            "p75": 112,
            "p90": 83,
            "p95": 71,
            "p99": 52
          }
        },
        {
          "provider": "PrimeIntellect",
          "tag": "primeintellect/fp4",
          "tier": null,
          "rates": [
            0.15,
            0.03,
            0.5
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 137,
            "p75": 101,
            "p90": 67,
            "p95": 46,
            "p99": 22
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/fp4",
          "tier": null,
          "rates": [
            0.285,
            0.0285,
            0.95
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 118,
            "p75": 83,
            "p90": 49,
            "p95": 38,
            "p99": 17
          }
        },
        {
          "provider": "PrimeIntellect",
          "tag": "primeintellect/fast",
          "tier": "priority",
          "rates": [
            0.3,
            0.06,
            1
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 177,
            "p75": 148,
            "p90": 115,
            "p95": 92.3,
            "p99": 45
          }
        },
        {
          "provider": "Modal",
          "tag": "modal/nvfp4",
          "tier": null,
          "rates": [
            0.3,
            0.03,
            1
          ],
          "status": 0,
          "quantization": "nvfp4",
          "privacy": "private",
          "throughput": {
            "p50": 256,
            "p75": 201,
            "p90": 152,
            "p95": 132,
            "p99": 94.68
          }
        },
        {
          "provider": "Nebius",
          "tag": "nebius/fp4",
          "tier": null,
          "rates": [
            0.3,
            0.06,
            1
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 111,
            "p75": 81,
            "p90": 62,
            "p95": 50.2,
            "p99": 39
          }
        },
        {
          "provider": "Together",
          "tag": "together",
          "tier": null,
          "rates": [
            0.3,
            0.03,
            1
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 167,
            "p75": 118,
            "p90": 76,
            "p95": 55,
            "p99": 30.38
          }
        },
        {
          "provider": "Cloudflare",
          "tag": "cloudflare",
          "tier": null,
          "rates": [
            0.3,
            0.03,
            1
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 227,
            "p75": 168,
            "p90": 95,
            "p95": 55,
            "p99": 35
          }
        }
      ]
    },
    {
      "id": "thinkingmachines/inkling-2-mini",
      "name": "Inkling 2 Mini",
      "rank": 27,
      "volume": "552B",
      "endpoints": [
        {
          "provider": "Darkbloom",
          "tag": "darkbloom/nvfp4",
          "tier": null,
          "rates": [
            0.02625,
            0.013125,
            0.105
          ],
          "status": 0,
          "quantization": "nvfp4",
          "privacy": "logs",
          "throughput": {
            "p50": 44.5,
            "p75": 37,
            "p90": 28,
            "p95": 21,
            "p99": 14
          }
        },
        {
          "provider": "PrimeIntellect",
          "tag": "primeintellect/flex",
          "tier": "flex",
          "rates": [
            0.0375,
            0.0075,
            0.15
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 176,
            "p75": 121,
            "p90": 79,
            "p95": 56,
            "p99": 28.74
          }
        },
        {
          "provider": "PrimeIntellect",
          "tag": "primeintellect/fp4",
          "tier": null,
          "rates": [
            0.06,
            0.012,
            0.24
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 138,
            "p75": 96,
            "p90": 69,
            "p95": 57,
            "p99": 34
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/fp4",
          "tier": null,
          "rates": [
            0.075,
            0.015,
            0.3
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 150,
            "p75": 107,
            "p90": 77,
            "p95": 63,
            "p99": 41.73
          }
        },
        {
          "provider": "Io Net",
          "tag": "io-net/nvfp4",
          "tier": null,
          "rates": [
            0.08,
            0.016,
            0.35
          ],
          "status": 0,
          "quantization": "nvfp4",
          "privacy": "private",
          "throughput": {
            "p50": 114,
            "p75": 58,
            "p90": 41,
            "p95": 34,
            "p99": 20
          }
        },
        {
          "provider": "PrimeIntellect",
          "tag": "primeintellect/fast",
          "tier": "priority",
          "rates": [
            0.15,
            0.03,
            0.6
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 157.5,
            "p75": 76,
            "p90": 45,
            "p95": 38,
            "p99": 25
          }
        }
      ]
    },
    {
      "id": "minimax/minimax-m3",
      "name": "MiniMax M3",
      "rank": 28,
      "volume": "437B",
      "endpoints": [
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/fp8/flex",
          "tier": "flex",
          "rates": [
            0.224,
            0.0448,
            0.88
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 17,
            "p75": 7,
            "p90": 3,
            "p95": 2,
            "p99": 1
          }
        },
        {
          "provider": "CoreWeave",
          "tag": "coreweave/fp4",
          "tier": null,
          "rates": [
            0.23,
            0.05,
            0.96
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 174,
            "p75": 120,
            "p90": 80,
            "p95": 61,
            "p99": 38
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/fp8",
          "tier": null,
          "rates": [
            0.28,
            0.056,
            1.1
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 31,
            "p75": 22,
            "p90": 15,
            "p95": 11,
            "p99": 5
          }
        },
        {
          "provider": "Venice",
          "tag": "venice/fp8",
          "tier": null,
          "rates": [
            0.3,
            0.06,
            1.2
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 30,
            "p75": 17,
            "p90": 8,
            "p95": 5,
            "p99": 1.89
          }
        },
        {
          "provider": "Parasail",
          "tag": "parasail/fp8",
          "tier": null,
          "rates": [
            0.3,
            0.06,
            1.2
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 60,
            "p75": 35,
            "p90": 24,
            "p95": 16,
            "p99": 7.61
          }
        },
        {
          "provider": "Parasail",
          "tag": "parasail/fast",
          "tier": "priority",
          "rates": [
            0.45,
            0.09,
            1.8
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 54,
            "p75": 28,
            "p90": 17,
            "p95": 12,
            "p99": 6
          }
        }
      ]
    },
    {
      "id": "mistralai/mistral-nemo",
      "name": "Mistral Nemo",
      "rank": 29,
      "volume": "426B",
      "endpoints": [
        {
          "provider": "Io Net",
          "tag": "io-net/fp8",
          "tier": null,
          "rates": [
            0.01656,
            0.0108,
            0.0216
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 45,
            "p75": 36,
            "p90": 30,
            "p95": 27,
            "p99": 16
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/fp8/flex",
          "tier": "flex",
          "rates": [
            0.0232,
            null,
            0.024
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 26,
            "p75": 23,
            "p90": 21,
            "p95": 18.5,
            "p99": 16.65
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/fp8",
          "tier": null,
          "rates": [
            0.029,
            null,
            0.03
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 28,
            "p75": 24,
            "p90": 22,
            "p95": 20,
            "p99": 17
          }
        },
        {
          "provider": "NextBit",
          "tag": "nextbit/int4",
          "tier": null,
          "rates": [
            0.03,
            0.03,
            0.03
          ],
          "status": 0,
          "quantization": "int4",
          "privacy": "private",
          "throughput": {
            "p50": 43,
            "p75": 38,
            "p90": 30.1,
            "p95": 22,
            "p99": 9
          }
        },
        {
          "provider": "Parasail",
          "tag": "parasail/fp8",
          "tier": null,
          "rates": [
            0.03,
            null,
            0.03
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 53,
            "p75": 28,
            "p90": 18,
            "p95": 16,
            "p99": 11
          }
        },
        {
          "provider": "Mistral",
          "tag": "mistral/eu",
          "tier": null,
          "rates": [
            0.15,
            0.015,
            0.15
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 117,
            "p75": 93,
            "p90": 74,
            "p95": 64,
            "p99": 46.73
          }
        }
      ]
    },
    {
      "id": "openai/gpt-oss-120b",
      "name": "gpt-oss-120b",
      "rank": 30,
      "volume": "370B",
      "endpoints": [
        {
          "provider": "Near AI",
          "tag": "near-ai/fp4",
          "tier": null,
          "rates": [
            0.03,
            0.015,
            0.15
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 80,
            "p75": 58,
            "p90": 42,
            "p95": 28,
            "p99": 13
          }
        },
        {
          "provider": "Venice",
          "tag": "venice/int4",
          "tier": null,
          "rates": [
            0.03,
            0.03,
            0.15
          ],
          "status": 0,
          "quantization": "int4",
          "privacy": "private",
          "throughput": {
            "p50": 47,
            "p75": 40,
            "p90": 35,
            "p95": 30,
            "p99": 26.67
          }
        },
        {
          "provider": "CoreWeave",
          "tag": "coreweave/fp4",
          "tier": null,
          "rates": [
            0.03,
            0.03,
            0.17
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 69,
            "p75": 53,
            "p90": 42,
            "p95": 38,
            "p99": 32
          }
        },
        {
          "provider": "AkashML",
          "tag": "akashml/fp4",
          "tier": null,
          "rates": [
            0.03,
            0.03,
            0.187
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 89,
            "p75": 79,
            "p90": 70,
            "p95": 65,
            "p99": 53
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/bf16",
          "tier": null,
          "rates": [
            0.037,
            0.0185,
            0.17
          ],
          "status": 0,
          "quantization": "bf16",
          "privacy": "private",
          "throughput": {
            "p50": 18,
            "p75": 14,
            "p90": 12,
            "p95": 11,
            "p99": 7.91
          }
        },
        {
          "provider": "Crusoe",
          "tag": "crusoe/bf16",
          "tier": null,
          "rates": [
            0.05,
            0.05,
            0.25
          ],
          "status": 0,
          "quantization": "bf16",
          "privacy": "private",
          "throughput": {
            "p50": 205,
            "p75": 161,
            "p90": 129,
            "p95": 113,
            "p99": 85
          }
        },
        {
          "provider": "DigitalOcean",
          "tag": "digitalocean",
          "tier": null,
          "rates": [
            0.06,
            0.012,
            0.42
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 58,
            "p75": 51,
            "p90": 46,
            "p95": 41,
            "p99": 33
          }
        },
        {
          "provider": "Mancer 2",
          "tag": "mancer/fp8",
          "tier": null,
          "rates": [
            0.085,
            0.085,
            0.375
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 68,
            "p75": 60,
            "p90": 34,
            "p95": 26,
            "p99": 16
          }
        },
        {
          "provider": "Google",
          "tag": "google-vertex/global",
          "tier": null,
          "rates": [
            0.09,
            null,
            0.36
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "safety",
          "throughput": {
            "p50": 207,
            "p75": 185,
            "p90": 159,
            "p95": 139,
            "p99": 96
          }
        },
        {
          "provider": "BaseTen",
          "tag": "baseten/fp4/us",
          "tier": null,
          "rates": [
            0.1,
            0.1,
            0.5
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 182,
            "p75": 160,
            "p90": 138,
            "p95": 123,
            "p99": 97
          }
        },
        {
          "provider": "BaseTen",
          "tag": "baseten/fp4",
          "tier": null,
          "rates": [
            0.1,
            0.1,
            0.5
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 182,
            "p75": 160,
            "p90": 138,
            "p95": 124,
            "p99": 98
          }
        },
        {
          "provider": "Parasail",
          "tag": "parasail/fp4",
          "tier": null,
          "rates": [
            0.1,
            0.055,
            0.75
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 99,
            "p75": 75,
            "p90": 65.1,
            "p95": 60.05,
            "p99": 46.21
          }
        },
        {
          "provider": "SambaNova",
          "tag": "sambanova",
          "tier": null,
          "rates": [
            0.14,
            null,
            0.95
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 263,
            "p75": 103.5,
            "p90": 65.4,
            "p95": 42.7,
            "p99": 26.66
          }
        },
        {
          "provider": "Fireworks",
          "tag": "fireworks",
          "tier": null,
          "rates": [
            0.15,
            0.015,
            0.6
          ],
          "status": -5,
          "quantization": "unknown",
          "privacy": "private"
        },
        {
          "provider": "Amazon Bedrock",
          "tag": "amazon-bedrock/eu-west-1",
          "tier": null,
          "rates": [
            0.15,
            null,
            0.6
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 180,
            "p75": 145,
            "p90": 117,
            "p95": 95.5,
            "p99": 59
          }
        },
        {
          "provider": "Nebius",
          "tag": "nebius/fp4",
          "tier": null,
          "rates": [
            0.15,
            0.1,
            0.6
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 233,
            "p75": 159.25,
            "p90": 126,
            "p95": 109.85,
            "p99": 83.97
          }
        },
        {
          "provider": "Amazon Bedrock",
          "tag": "amazon-bedrock",
          "tier": null,
          "rates": [
            0.15,
            null,
            0.6
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 300,
            "p75": 232,
            "p90": 172,
            "p95": 142,
            "p99": 78.46
          }
        },
        {
          "provider": "SiliconFlow",
          "tag": "siliconflow/fp8",
          "tier": null,
          "rates": [
            0.15,
            0.075,
            0.6
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "throughput": {
            "p50": 72,
            "p75": 53,
            "p90": 40,
            "p95": 35,
            "p99": 25.42
          }
        },
        {
          "provider": "Together",
          "tag": "together",
          "tier": null,
          "rates": [
            0.15,
            null,
            0.6
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 97,
            "p75": 89,
            "p90": 81.9,
            "p95": 78,
            "p99": 64.29
          }
        },
        {
          "provider": "Groq",
          "tag": "groq",
          "tier": null,
          "rates": [
            0.15,
            0.075,
            0.6
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 359,
            "p75": 283,
            "p90": 212.1,
            "p95": 164,
            "p99": 91
          }
        },
        {
          "provider": "Parasail",
          "tag": "parasail/fast",
          "tier": "priority",
          "rates": [
            0.15,
            null,
            0.75
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 202,
            "p75": 167,
            "p90": 137,
            "p95": 118,
            "p99": 93
          }
        },
        {
          "provider": "PrimeIntellect",
          "tag": "primeintellect/fp4",
          "tier": null,
          "rates": [
            0.35,
            0.315,
            0.75
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 158,
            "p75": 127.5,
            "p90": 104.2,
            "p95": 90.8,
            "p99": 77.18
          }
        },
        {
          "provider": "Cerebras",
          "tag": "cerebras/fp16",
          "tier": null,
          "rates": [
            0.35,
            0.35,
            0.75
          ],
          "status": 0,
          "quantization": "fp16",
          "privacy": "private",
          "throughput": {
            "p50": 671.5,
            "p75": 405,
            "p90": 247,
            "p95": 184,
            "p99": 131
          }
        }
      ]
    },
    {
      "id": "deepseek/deepseek-v3.2",
      "name": "DeepSeek V3.2",
      "rank": 31,
      "volume": "295B",
      "endpoints": [
        {
          "provider": "SiliconFlow",
          "tag": "siliconflow/fp8",
          "tier": null,
          "rates": [
            0.259,
            0.14,
            0.8
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "throughput": {
            "p50": 15,
            "p75": 13,
            "p90": 10,
            "p95": 8,
            "p99": 5
          }
        },
        {
          "provider": "Venice",
          "tag": "venice",
          "tier": null,
          "rates": [
            0.26,
            0.13,
            0.38
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 27,
            "p75": 23,
            "p90": 19,
            "p95": 17,
            "p99": 13
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/fp4",
          "tier": null,
          "rates": [
            0.26,
            0.13,
            0.38
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 27,
            "p75": 23,
            "p90": 20,
            "p95": 17,
            "p99": 12
          }
        },
        {
          "provider": "Baidu",
          "tag": "baidu/fp8",
          "tier": null,
          "rates": [
            0.28,
            0.028,
            0.42
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "throughput": {
            "p50": 35,
            "p75": 30,
            "p90": 24,
            "p95": 21,
            "p99": 17
          }
        },
        {
          "provider": "Featherless",
          "tag": "featherless/fp8",
          "tier": null,
          "rates": [
            0.9,
            0.1,
            1.6
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 40,
            "p75": 34,
            "p90": 26,
            "p95": 21,
            "p99": 12
          }
        }
      ]
    },
    {
      "id": "recursive/flint-v1.0:free",
      "name": "Flint (free)",
      "rank": 32,
      "volume": "195B",
      "endpoints": [
        {
          "provider": "Recursive",
          "tag": "recursive/bf16",
          "tier": null,
          "rates": [
            0,
            null,
            0
          ],
          "status": 0,
          "quantization": "bf16",
          "privacy": "logs",
          "throughput": {
            "p50": 41,
            "p75": 29,
            "p90": 21,
            "p95": 17,
            "p99": 10
          }
        }
      ]
    },
    {
      "id": "nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free",
      "name": "Nemotron 3 Nano Omni (free)",
      "rank": 33,
      "volume": "184B",
      "endpoints": [
        {
          "provider": "Nvidia",
          "tag": "nvidia",
          "tier": null,
          "rates": [
            0,
            null,
            0
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "train",
          "throughput": {
            "p50": 86,
            "p75": 58,
            "p90": 40,
            "p95": 31,
            "p99": 16
          }
        }
      ]
    },
    {
      "id": "openai/gpt-oss-20b",
      "name": "gpt-oss-20b",
      "rank": 34,
      "volume": "156B",
      "endpoints": [
        {
          "provider": "Darkbloom",
          "tag": "darkbloom/fp4",
          "tier": null,
          "rates": [
            0.017,
            0.0085,
            0.085
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "logs",
          "throughput": {
            "p50": 76,
            "p75": 58,
            "p90": 42,
            "p95": 30,
            "p99": 13
          }
        },
        {
          "provider": "AkashML",
          "tag": "akashml/fp4",
          "tier": null,
          "rates": [
            0.018,
            0.009,
            0.09
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 68,
            "p75": 55,
            "p90": 43,
            "p95": 36,
            "p99": 28
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/bf16/flex",
          "tier": "flex",
          "rates": [
            0.024,
            0.012,
            0.112
          ],
          "status": 0,
          "quantization": "bf16",
          "privacy": "private"
        },
        {
          "provider": "CoreWeave",
          "tag": "coreweave/fp4",
          "tier": null,
          "rates": [
            0.03,
            0.03,
            0.13
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 229,
            "p75": 196,
            "p90": 168,
            "p95": 146,
            "p99": 110
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/bf16",
          "tier": null,
          "rates": [
            0.03,
            0.015,
            0.14
          ],
          "status": 0,
          "quantization": "bf16",
          "privacy": "private",
          "throughput": {
            "p50": 81,
            "p75": 73,
            "p90": 63,
            "p95": 57,
            "p99": 45
          }
        },
        {
          "provider": "Parasail",
          "tag": "parasail/fp4",
          "tier": null,
          "rates": [
            0.03,
            0.02,
            0.15
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 23,
            "p75": 13,
            "p90": 10,
            "p95": 9,
            "p99": 7
          }
        },
        {
          "provider": "SiliconFlow",
          "tag": "siliconflow/fp8",
          "tier": null,
          "rates": [
            0.04,
            null,
            0.18
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "throughput": {
            "p50": 52,
            "p75": 28,
            "p90": 22,
            "p95": 21,
            "p99": 17
          }
        },
        {
          "provider": "Amazon Bedrock",
          "tag": "amazon-bedrock/eu-west-1",
          "tier": null,
          "rates": [
            0.07,
            null,
            0.15
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 146,
            "p75": 116,
            "p90": 91,
            "p95": 75,
            "p99": 55
          }
        },
        {
          "provider": "Amazon Bedrock",
          "tag": "amazon-bedrock",
          "tier": null,
          "rates": [
            0.07,
            null,
            0.15
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 395,
            "p75": 349,
            "p90": 228.3,
            "p95": 142,
            "p99": 49.86
          }
        },
        {
          "provider": "Groq",
          "tag": "groq",
          "tier": null,
          "rates": [
            0.075,
            0.0375,
            0.3
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 453,
            "p75": 282,
            "p90": 174.1,
            "p95": 132,
            "p99": 85.91
          }
        },
        {
          "provider": "PrimeIntellect",
          "tag": "primeintellect/fp4",
          "tier": null,
          "rates": [
            0.195,
            0.176,
            0.293
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 221,
            "p75": 182,
            "p90": 130.2,
            "p95": 104.1,
            "p99": 76.1
          }
        }
      ]
    },
    {
      "id": "nvidia/nemotron-3.5-super-vl",
      "name": "Nemotron 3.5 Super VL",
      "rank": 35,
      "volume": "155B",
      "endpoints": [
        {
          "provider": "Darkbloom",
          "tag": "darkbloom/nvfp4",
          "tier": null,
          "rates": [
            0.06,
            0.01,
            0.35
          ],
          "status": 0,
          "quantization": "nvfp4",
          "privacy": "logs",
          "throughput": {
            "p50": 17,
            "p75": 15,
            "p90": 13,
            "p95": 12,
            "p99": 10
          }
        },
        {
          "provider": "Crusoe",
          "tag": "crusoe/bf16",
          "tier": null,
          "rates": [
            0.1,
            0.08,
            0.4
          ],
          "status": 0,
          "quantization": "bf16",
          "privacy": "private",
          "throughput": {
            "p50": 183,
            "p75": 166,
            "p90": 151,
            "p95": 137,
            "p99": 82
          }
        },
        {
          "provider": "PrimeIntellect",
          "tag": "primeintellect/nvfp4",
          "tier": null,
          "rates": [
            0.15,
            0.02,
            0.45
          ],
          "status": 0,
          "quantization": "nvfp4",
          "privacy": "private",
          "throughput": {
            "p50": 64,
            "p75": 49,
            "p90": 28,
            "p95": 18.5,
            "p99": 8
          }
        },
        {
          "provider": "CoreWeave",
          "tag": "coreweave/nvfp4",
          "tier": null,
          "rates": [
            0.15,
            0.02,
            0.47
          ],
          "status": 0,
          "quantization": "nvfp4",
          "privacy": "private",
          "throughput": {
            "p50": 475,
            "p75": 382,
            "p90": 174.6,
            "p95": 118.4,
            "p99": 89.48
          }
        },
        {
          "provider": "PrimaLabs",
          "tag": "primalabs/nvfp4",
          "tier": null,
          "rates": [
            0.15,
            0.02,
            0.5
          ],
          "status": 0,
          "quantization": "nvfp4",
          "privacy": "private",
          "throughput": {
            "p50": 278,
            "p75": 201,
            "p90": 135.9,
            "p95": 87.9,
            "p99": 40.17
          }
        },
        {
          "provider": "Together",
          "tag": "together",
          "tier": null,
          "rates": [
            0.15,
            0.02,
            0.5
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 157,
            "p75": 131,
            "p90": 108,
            "p95": 88,
            "p99": 49
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/fp4",
          "tier": null,
          "rates": [
            0.15,
            0.02,
            0.5
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 164,
            "p75": 131,
            "p90": 96,
            "p95": 67.15,
            "p99": 29.63
          }
        },
        {
          "provider": "Venice",
          "tag": "venice/fp4",
          "tier": null,
          "rates": [
            0.2,
            0.04,
            0.5
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 179,
            "p75": 117,
            "p90": 80,
            "p95": 64,
            "p99": 36.4
          }
        },
        {
          "provider": "BaseTen",
          "tag": "baseten/fp4",
          "tier": null,
          "rates": [
            0.2,
            0.04,
            0.5
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 442.5,
            "p75": 375.75,
            "p90": 302.6,
            "p95": 193.95,
            "p99": 97.06
          }
        },
        {
          "provider": "Nebius",
          "tag": "nebius/fp4",
          "tier": null,
          "rates": [
            0.3,
            0.06,
            0.9
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 289,
            "p75": 184,
            "p90": 118,
            "p95": 89.55,
            "p99": 45
          }
        },
        {
          "provider": "Io Net",
          "tag": "io-net/nvfp4",
          "tier": null,
          "rates": [
            1.25,
            0.22,
            3
          ],
          "status": 0,
          "quantization": "nvfp4",
          "privacy": "private",
          "throughput": {
            "p50": 186,
            "p75": 121.5,
            "p90": 71,
            "p95": 56,
            "p99": 31.76
          }
        }
      ]
    },
    {
      "id": "dots-studio/dots-3-note-preview:free",
      "name": "Dots3-Note Preview (free)",
      "rank": 36,
      "volume": "148B",
      "endpoints": []
    },
    {
      "id": "inclusionai/ling-3.0-flash",
      "name": "Ling 3.0 Flash",
      "rank": 37,
      "volume": "116B",
      "endpoints": [
        {
          "provider": "Ant Digital",
          "tag": "antdigital/fp8",
          "tier": null,
          "rates": [
            0.021,
            0.0042,
            0.063
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "throughput": {
            "p50": 96,
            "p75": 82,
            "p90": 68,
            "p95": 58,
            "p99": 41
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/fp4",
          "tier": null,
          "rates": [
            0.06,
            0.012,
            0.18
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 112,
            "p75": 81,
            "p90": 55,
            "p95": 45,
            "p99": 32
          }
        }
      ]
    },
    {
      "id": "mistralai/mistral-large-4-0",
      "name": "Mistral Large 4",
      "rank": 38,
      "volume": "89.5B",
      "endpoints": [
        {
          "provider": "Mistral",
          "tag": "mistral/zdr",
          "tier": null,
          "rates": [
            0.7,
            0.07,
            2.1
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 75,
            "p75": 53,
            "p90": 33,
            "p95": 23,
            "p99": 10
          }
        },
        {
          "provider": "Mistral",
          "tag": "mistral/eu",
          "tier": null,
          "rates": [
            0.77,
            0.077,
            2.31
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 71,
            "p75": 50,
            "p90": 28,
            "p95": 18,
            "p99": 8
          }
        }
      ]
    },
    {
      "id": "moonshotai/kimi-k2.6",
      "name": "Kimi K2.6",
      "rank": 39,
      "volume": "74.9B",
      "endpoints": [
        {
          "provider": "Chutes",
          "tag": "chutes/int4",
          "tier": null,
          "rates": [
            0.39,
            0.039,
            1.8
          ],
          "status": 0,
          "quantization": "int4",
          "privacy": "logs",
          "throughput": {
            "p50": 43,
            "p75": 34,
            "p90": 24,
            "p95": 21.35,
            "p99": 15
          }
        },
        {
          "provider": "DigitalOcean",
          "tag": "digitalocean",
          "tier": null,
          "rates": [
            0.57,
            0.114,
            2.4
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 50,
            "p75": 43.5,
            "p90": 39,
            "p95": 37.9,
            "p99": 33.72
          }
        },
        {
          "provider": "StreamLake",
          "tag": "streamlake/fp8",
          "tier": null,
          "rates": [
            0.5985,
            0.1008,
            2.52
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "throughput": {
            "p50": 46,
            "p75": 42,
            "p90": 37,
            "p95": 31.65,
            "p99": 27.93
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/fp4/flex",
          "tier": "flex",
          "rates": [
            0.6,
            0.12,
            2.8
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 27,
            "p75": 23,
            "p90": 20,
            "p95": 17,
            "p99": 9
          }
        },
        {
          "provider": "Inceptron",
          "tag": "inceptron/int4",
          "tier": null,
          "rates": [
            0.6045,
            0.15,
            3.384
          ],
          "status": 0,
          "quantization": "int4",
          "privacy": "private",
          "throughput": {
            "p50": 78,
            "p75": 61,
            "p90": 50,
            "p95": 43,
            "p99": 26
          }
        },
        {
          "provider": "CoreWeave",
          "tag": "coreweave/fp4",
          "tier": null,
          "rates": [
            0.65,
            0.15,
            3.41
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 107,
            "p75": 73,
            "p90": 49,
            "p95": 39,
            "p99": 16.08
          }
        },
        {
          "provider": "Crusoe",
          "tag": "crusoe/bf16",
          "tier": null,
          "rates": [
            0.7,
            0.35,
            3.5
          ],
          "status": 0,
          "quantization": "bf16",
          "privacy": "private",
          "throughput": {
            "p50": 71,
            "p75": 60,
            "p90": 50,
            "p95": 40.55,
            "p99": 31
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/fp4",
          "tier": null,
          "rates": [
            0.75,
            0.15,
            3.5
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 54,
            "p75": 33,
            "p90": 21,
            "p95": 17.85,
            "p99": 13
          }
        },
        {
          "provider": "Venice",
          "tag": "venice/int4",
          "tier": null,
          "rates": [
            0.75,
            0.16,
            3.5
          ],
          "status": 0,
          "quantization": "int4",
          "privacy": "private",
          "throughput": {
            "p50": 39,
            "p75": 27,
            "p90": 20,
            "p95": 16,
            "p99": 8
          }
        },
        {
          "provider": "Parasail",
          "tag": "parasail/int4",
          "tier": null,
          "rates": [
            0.75,
            0.16,
            3.5
          ],
          "status": 0,
          "quantization": "int4",
          "privacy": "private",
          "throughput": {
            "p50": 30.5,
            "p75": 22,
            "p90": 11.9,
            "p95": 10,
            "p99": 6.49
          }
        },
        {
          "provider": "SiliconFlow",
          "tag": "siliconflow/fp8",
          "tier": null,
          "rates": [
            0.77,
            0.14,
            3.4
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "throughput": {
            "p50": 19,
            "p75": 16,
            "p90": 14,
            "p95": 12,
            "p99": 8
          }
        },
        {
          "provider": "Moonshot AI",
          "tag": "moonshotai",
          "tier": null,
          "rates": [
            0.95,
            0.16,
            4
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "logs",
          "throughput": {
            "p50": 31,
            "p75": 26,
            "p90": 22,
            "p95": 19,
            "p99": 11
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/fp4/priority",
          "tier": "priority",
          "rates": [
            1.125,
            0.225,
            5.25
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 54,
            "p75": 39,
            "p90": 25,
            "p95": 16,
            "p99": 11.28
          }
        }
      ]
    },
    {
      "id": "liquid/lfm-3-1.7b:free",
      "name": "LFM3-1.7B (free)",
      "rank": 40,
      "volume": "59.3B",
      "endpoints": [
        {
          "provider": "Liquid",
          "tag": "liquid",
          "tier": null,
          "rates": [
            0,
            null,
            0
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "train",
          "throughput": {
            "p50": 219,
            "p75": 147,
            "p90": 83,
            "p95": 58,
            "p99": 28
          }
        }
      ]
    },
    {
      "id": "deepseek/deepseek-v4-flash-vision-exp",
      "name": "DeepSeek V4 Flash Vision Exp",
      "rank": 41,
      "volume": "56.7B",
      "endpoints": [
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/fp8/flex",
          "tier": "flex",
          "rates": [
            0.17248,
            0.005488,
            0.51744
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private"
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/fp8",
          "tier": null,
          "rates": [
            0.2156,
            0.00686,
            0.6468
          ],
          "status": -2,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 15,
            "p75": 10,
            "p90": 6,
            "p95": 4,
            "p99": 3
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/fp8/priority",
          "tier": "priority",
          "rates": [
            0.3234,
            0.01029,
            0.9702
          ],
          "status": -5,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 12,
            "p75": 5,
            "p90": 2,
            "p95": 1,
            "p99": 0
          }
        }
      ]
    },
    {
      "id": "moonshotai/kimi-k2.7-code",
      "name": "Kimi K2.7 Code",
      "rank": 42,
      "volume": "54.8B",
      "endpoints": [
        {
          "provider": "CoreWeave",
          "tag": "coreweave/int4",
          "tier": null,
          "rates": [
            0.6,
            0.12,
            3
          ],
          "status": 0,
          "quantization": "int4",
          "privacy": "private",
          "throughput": {
            "p50": 100,
            "p75": 70,
            "p90": 49,
            "p95": 41,
            "p99": 18.26
          }
        },
        {
          "provider": "Inceptron",
          "tag": "inceptron/int4",
          "tier": null,
          "rates": [
            0.65,
            0.17,
            3.55
          ],
          "status": 0,
          "quantization": "int4",
          "privacy": "private",
          "throughput": {
            "p50": 60,
            "p75": 42,
            "p90": 26.7,
            "p95": 17,
            "p99": 7
          }
        },
        {
          "provider": "StreamLake",
          "tag": "streamlake",
          "tier": null,
          "rates": [
            0.7125,
            0.1425,
            3
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "logs",
          "throughput": {
            "p50": 79,
            "p75": 42.5,
            "p90": 15,
            "p95": 10.75,
            "p99": 8.5
          }
        },
        {
          "provider": "SiliconFlow",
          "tag": "siliconflow/fp8",
          "tier": null,
          "rates": [
            0.85916,
            0.17993,
            3.8
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "throughput": {
            "p50": 19,
            "p75": 16,
            "p90": 12,
            "p95": 10,
            "p99": 9
          }
        },
        {
          "provider": "Alibaba",
          "tag": "alibaba/fp8",
          "tier": null,
          "rates": [
            0.95,
            0.19,
            4
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "throughput": {
            "p50": 83,
            "p75": 76,
            "p90": 64,
            "p95": 53,
            "p99": 32
          }
        },
        {
          "provider": "Moonshot AI",
          "tag": "moonshotai",
          "tier": null,
          "rates": [
            0.95,
            0.19,
            4
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "logs",
          "throughput": {
            "p50": 85,
            "p75": 73.5,
            "p90": 55,
            "p95": 47.75,
            "p99": 34.62
          }
        },
        {
          "provider": "Moonshot AI",
          "tag": "moonshotai/highspeed",
          "tier": "priority",
          "rates": [
            1.9,
            0.38,
            8
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "logs",
          "throughput": {
            "p50": 105,
            "p75": 46,
            "p90": 21.7,
            "p95": 17,
            "p99": 13.67
          }
        }
      ]
    },
    {
      "id": "deepseek/deepseek-chat-v3.1",
      "name": "DeepSeek V3.1",
      "rank": 43,
      "volume": "51.9B",
      "endpoints": [
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/fp4",
          "tier": null,
          "rates": [
            0.25,
            0.13,
            0.95
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 32,
            "p75": 23,
            "p90": 17,
            "p95": 14,
            "p99": 9
          }
        },
        {
          "provider": "SiliconFlow",
          "tag": "siliconflow/fp8",
          "tier": null,
          "rates": [
            0.27,
            null,
            1
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "throughput": {
            "p50": 21,
            "p75": 18,
            "p90": 17,
            "p95": 15,
            "p99": 10.05
          }
        },
        {
          "provider": "CoreWeave",
          "tag": "coreweave/fp8",
          "tier": null,
          "rates": [
            0.5,
            0.2,
            1.5
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 78,
            "p75": 66,
            "p90": 56,
            "p95": 50,
            "p99": 37
          }
        }
      ]
    },
    {
      "id": "meta/muse-spark-open",
      "name": "Muse Spark Open",
      "rank": 44,
      "volume": "51.3B",
      "endpoints": [
        {
          "provider": "Modal",
          "tag": "modal",
          "tier": null,
          "rates": [
            1.25,
            0.15,
            4.25
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 209,
            "p75": 135,
            "p90": 45.8,
            "p95": 18,
            "p99": 14
          }
        },
        {
          "provider": "Together",
          "tag": "together",
          "tier": null,
          "rates": [
            1.25,
            0.15,
            4.25
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 158.5,
            "p75": 110.75,
            "p90": 81,
            "p95": 69.7,
            "p99": 54.27
          }
        },
        {
          "provider": "Nebius",
          "tag": "nebius/fp4",
          "tier": null,
          "rates": [
            1.25,
            0.15,
            4.25
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 127,
            "p75": 90,
            "p90": 60,
            "p95": 47,
            "p99": 25
          }
        },
        {
          "provider": "Fireworks",
          "tag": "fireworks",
          "tier": null,
          "rates": [
            1.25,
            0.15,
            4.25
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 153,
            "p75": 119,
            "p90": 88,
            "p95": 72,
            "p99": 47.29
          }
        },
        {
          "provider": "BaseTen",
          "tag": "baseten/fp4",
          "tier": null,
          "rates": [
            1.25,
            0.15,
            4.25
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 201,
            "p75": 144,
            "p90": 102,
            "p95": 82,
            "p99": 60
          }
        }
      ]
    },
    {
      "id": "qwen/qwen3-235b-a22b-2507",
      "name": "Qwen3 235B A22B Instruct 2507",
      "rank": 45,
      "volume": "48.3B",
      "endpoints": [
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/fp8/flex",
          "tier": "flex",
          "rates": [
            0.072,
            null,
            0.44
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 20,
            "p75": 16,
            "p90": 13,
            "p95": 9.65,
            "p99": 4.66
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/fp8",
          "tier": null,
          "rates": [
            0.09,
            null,
            0.55
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 26,
            "p75": 23,
            "p90": 20,
            "p95": 18,
            "p99": 13
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/fp8/priority",
          "tier": "priority",
          "rates": [
            0.135,
            null,
            0.825
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 26,
            "p75": 24,
            "p90": 21,
            "p95": 19,
            "p99": 14
          }
        },
        {
          "provider": "Parasail",
          "tag": "parasail/fp8",
          "tier": null,
          "rates": [
            0.14,
            0.05,
            0.8
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 37,
            "p75": 31,
            "p90": 25,
            "p95": 22,
            "p99": 16
          }
        },
        {
          "provider": "Venice",
          "tag": "venice/fp8",
          "tier": null,
          "rates": [
            0.15,
            null,
            0.75
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 28,
            "p75": 25,
            "p90": 23,
            "p95": 21,
            "p99": 16
          }
        }
      ]
    },
    {
      "id": "inclusionai/ling-3.1-flash",
      "name": "Ling 3.1 Flash",
      "rank": 46,
      "volume": "46.9B",
      "endpoints": [
        {
          "provider": "Ant Digital",
          "tag": "antdigital/fp8",
          "tier": null,
          "rates": [
            0.075,
            0.015,
            0.225
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "throughput": {
            "p50": 84,
            "p75": 70,
            "p90": 53,
            "p95": 43,
            "p99": 29
          }
        }
      ]
    },
    {
      "id": "qwen/qwen3.5-397b-a17b",
      "name": "Qwen3.5 397B A17B",
      "rank": 47,
      "volume": "46.7B",
      "endpoints": [
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/fp8/flex",
          "tier": "flex",
          "rates": [
            0.36,
            0.176,
            2.4
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private"
        },
        {
          "provider": "Alibaba",
          "tag": "alibaba",
          "tier": null,
          "rates": [
            0.39,
            null,
            2.34
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "logs",
          "throughput": {
            "p50": 54,
            "p75": 54,
            "p90": 53,
            "p95": 53,
            "p99": 46
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/fp8",
          "tier": null,
          "rates": [
            0.45,
            0.22,
            3
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 51,
            "p75": 48,
            "p90": 42,
            "p95": 36,
            "p99": 28
          }
        },
        {
          "provider": "Parasail",
          "tag": "parasail/fp8",
          "tier": null,
          "rates": [
            0.5,
            0.3,
            3.6
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 90,
            "p75": 84,
            "p90": 78,
            "p95": 68,
            "p99": 41
          }
        },
        {
          "provider": "StreamLake",
          "tag": "streamlake",
          "tier": null,
          "rates": [
            0.6,
            0.12,
            3.6
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "logs",
          "throughput": {
            "p50": 36,
            "p75": 26,
            "p90": 18,
            "p95": 15,
            "p99": 4.91
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/fp8/priority",
          "tier": "priority",
          "rates": [
            0.675,
            0.33,
            4.5
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 51,
            "p75": 48,
            "p90": 45,
            "p95": 40.05,
            "p99": 30.22
          }
        },
        {
          "provider": "Venice",
          "tag": "venice",
          "tier": null,
          "rates": [
            0.75,
            null,
            4.5
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 56,
            "p75": 41.5,
            "p90": 29.4,
            "p95": 25.7,
            "p99": 21.48
          }
        }
      ]
    },
    {
      "id": "tencent/hy4-preview",
      "name": "Hy4 preview",
      "rank": 48,
      "volume": "42.9B",
      "endpoints": [
        {
          "provider": "SiliconFlow",
          "tag": "siliconflow/fp8",
          "tier": null,
          "rates": [
            0.834,
            0.042,
            2.501
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "throughput": {
            "p50": 65.5,
            "p75": 49,
            "p90": 38,
            "p95": 33,
            "p99": 24.95
          }
        },
        {
          "provider": "Tencent",
          "tag": "tencent/fp8",
          "tier": null,
          "rates": [
            0.834,
            0.042,
            2.501
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "throughput": {
            "p50": 37,
            "p75": 22,
            "p90": 15,
            "p95": 12,
            "p99": 6.64
          },
          "schedule": [
            {
              "rates": [
                0.834,
                0.042,
                2.501
              ],
              "utc_start": 0,
              "utc_end": 1600
            },
            {
              "rates": [
                0.7506,
                0.0378,
                2.2509
              ],
              "utc_start": 1600,
              "utc_end": 0
            }
          ]
        },
        {
          "provider": "Venice",
          "tag": "venice/fp4",
          "tier": null,
          "rates": [
            1.0425,
            0.0525,
            3.12625
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 49,
            "p75": 38,
            "p90": 26,
            "p95": 23,
            "p99": 12.12
          }
        }
      ]
    },
    {
      "id": "qwen/qwen3.5-9b",
      "name": "Qwen3.5-9B",
      "rank": 49,
      "volume": "40B",
      "endpoints": [
        {
          "provider": "PrimeIntellect",
          "tag": "primeintellect/flex",
          "tier": "flex",
          "rates": [
            0.0425,
            0.03825,
            0.0625
          ],
          "status": 0,
          "quantization": "bf16",
          "privacy": "private"
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/bf16/flex",
          "tier": "flex",
          "rates": [
            0.08,
            null,
            0.12
          ],
          "status": 0,
          "quantization": "bf16",
          "privacy": "private"
        },
        {
          "provider": "Darkbloom",
          "tag": "darkbloom/fp4",
          "tier": null,
          "rates": [
            0.08,
            0.04,
            0.13
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "logs",
          "throughput": {
            "p50": 80,
            "p75": 67.75,
            "p90": 56,
            "p95": 49.05,
            "p99": 21.08
          }
        },
        {
          "provider": "PrimeIntellect",
          "tag": "primeintellect/bf16",
          "tier": null,
          "rates": [
            0.085,
            0.0765,
            0.125
          ],
          "status": 0,
          "quantization": "bf16",
          "privacy": "private",
          "throughput": {
            "p50": 136,
            "p75": 84,
            "p90": 47,
            "p95": 33,
            "p99": 19.14
          }
        },
        {
          "provider": "SiliconFlow",
          "tag": "siliconflow/fp8",
          "tier": null,
          "rates": [
            0.1,
            null,
            0.15
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "throughput": {
            "p50": 39,
            "p75": 30,
            "p90": 22,
            "p95": 17,
            "p99": 13
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/bf16",
          "tier": null,
          "rates": [
            0.1,
            null,
            0.15
          ],
          "status": 0,
          "quantization": "bf16",
          "privacy": "private",
          "throughput": {
            "p50": 20,
            "p75": 16,
            "p90": 14,
            "p95": 12,
            "p99": 9
          }
        },
        {
          "provider": "Parasail",
          "tag": "parasail/bf16",
          "tier": null,
          "rates": [
            0.1,
            null,
            0.25
          ],
          "status": 0,
          "quantization": "bf16",
          "privacy": "private",
          "throughput": {
            "p50": 103,
            "p75": 83.25,
            "p90": 49,
            "p95": 35,
            "p99": 24.16
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/bf16/priority",
          "tier": "priority",
          "rates": [
            0.15,
            null,
            0.225
          ],
          "status": 0,
          "quantization": "bf16",
          "privacy": "private",
          "throughput": {
            "p50": 16,
            "p75": 13,
            "p90": 10,
            "p95": 8.4,
            "p99": 6
          }
        },
        {
          "provider": "PrimeIntellect",
          "tag": "primeintellect/fast",
          "tier": "priority",
          "rates": [
            0.17,
            0.153,
            0.25
          ],
          "status": 0,
          "quantization": "bf16",
          "privacy": "private",
          "throughput": {
            "p50": 204,
            "p75": 132.5,
            "p90": 94.6,
            "p95": 78.4,
            "p99": 46.24
          }
        },
        {
          "provider": "Together",
          "tag": "together",
          "tier": null,
          "rates": [
            0.17,
            null,
            0.25
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 136,
            "p75": 106,
            "p90": 67.2,
            "p95": 19.4,
            "p99": 18
          }
        }
      ]
    },
    {
      "id": "reflection/beam-1.0-501b-a23b",
      "name": "Beam 1.0 501B A23B",
      "rank": 50,
      "volume": "38.7B",
      "endpoints": [
        {
          "provider": "Nebius",
          "tag": "nebius/fp4",
          "tier": null,
          "rates": [
            0.25,
            0.05,
            1
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 254,
            "p75": 130.25,
            "p90": 81,
            "p95": 64.25,
            "p99": 45
          }
        },
        {
          "provider": "CoreWeave",
          "tag": "coreweave/nvfp4",
          "tier": null,
          "rates": [
            0.3,
            0.04,
            1
          ],
          "status": 0,
          "quantization": "nvfp4",
          "privacy": "private",
          "throughput": {
            "p50": 162,
            "p75": 106,
            "p90": 74,
            "p95": 64.4,
            "p99": 46.48
          }
        },
        {
          "provider": "DigitalOcean",
          "tag": "digitalocean",
          "tier": null,
          "rates": [
            0.4,
            0.04,
            1.2
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 173,
            "p75": 123,
            "p90": 90,
            "p95": 68,
            "p99": 35.68
          }
        },
        {
          "provider": "BaseTen",
          "tag": "baseten/fp4",
          "tier": null,
          "rates": [
            0.4,
            0.04,
            1.2
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 485,
            "p75": 395,
            "p90": 333,
            "p95": 292,
            "p99": 198.13
          }
        },
        {
          "provider": "Together",
          "tag": "together",
          "tier": null,
          "rates": [
            0.4,
            0.04,
            1.2
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 261,
            "p75": 193,
            "p90": 145,
            "p95": 125,
            "p99": 74
          }
        }
      ]
    }
  ],
  "refreshedAt": "2026-11-28T13:56:38.280Z"
};
