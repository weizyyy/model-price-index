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
            "p50": 158,
            "p75": 112,
            "p90": 68,
            "p95": 42,
            "p99": 18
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
            "p50": 111,
            "p75": 74,
            "p90": 52,
            "p95": 43,
            "p99": 29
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
            "p50": 117,
            "p75": 79,
            "p90": 54,
            "p95": 43,
            "p99": 27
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
            "p50": 182,
            "p75": 145,
            "p90": 104,
            "p95": 81.55,
            "p99": 48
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
            "p50": 98,
            "p75": 65,
            "p90": 40,
            "p95": 28,
            "p99": 15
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
            "p50": 181,
            "p75": 130,
            "p90": 70,
            "p95": 47,
            "p99": 19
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
            "p50": 141,
            "p75": 99,
            "p90": 63,
            "p95": 48,
            "p99": 28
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
            "p50": 201,
            "p75": 141,
            "p90": 93,
            "p95": 66,
            "p99": 25.91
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
            "p50": 80,
            "p75": 63,
            "p90": 42,
            "p95": 30,
            "p99": 13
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
            "p50": 114,
            "p75": 93,
            "p90": 74,
            "p95": 61,
            "p99": 39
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
            "p50": 210,
            "p75": 160,
            "p90": 116,
            "p95": 89,
            "p99": 39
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
            "p50": 101,
            "p75": 75,
            "p90": 53,
            "p95": 43,
            "p99": 20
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
            "p50": 118,
            "p75": 79,
            "p90": 51,
            "p95": 37,
            "p99": 18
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
            "p50": 97,
            "p75": 65,
            "p90": 41,
            "p95": 30,
            "p99": 15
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
            "p50": 135,
            "p75": 105,
            "p90": 83,
            "p95": 73,
            "p99": 53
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
            "p50": 138,
            "p75": 107,
            "p90": 79,
            "p95": 66,
            "p99": 45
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
            "p50": 92,
            "p75": 62,
            "p90": 38,
            "p95": 27,
            "p99": 15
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
          "status": -2,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 30,
            "p75": 15,
            "p90": 8,
            "p95": 6,
            "p99": 3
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
            "p50": 132,
            "p75": 99,
            "p90": 69,
            "p95": 56,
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
            "p50": 108,
            "p75": 70,
            "p90": 39.5,
            "p95": 22,
            "p99": 10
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
            "p50": 131,
            "p75": 101,
            "p90": 78,
            "p95": 62,
            "p99": 33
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
            "p50": 127,
            "p75": 107,
            "p90": 81,
            "p95": 63,
            "p99": 39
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
            "p50": 157,
            "p75": 110,
            "p90": 70,
            "p95": 52,
            "p99": 28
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
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 55,
            "p75": 29,
            "p90": 15,
            "p95": 11,
            "p99": 6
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
            "p50": 139,
            "p75": 91,
            "p90": 60,
            "p95": 44,
            "p99": 23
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
            "p50": 136,
            "p75": 108,
            "p90": 83,
            "p95": 69.5,
            "p99": 51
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
          "privacy": "private",
          "throughput": {
            "p50": 118,
            "p75": 91,
            "p90": 65,
            "p95": 53,
            "p99": 28.91
          }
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
            "p50": 38,
            "p75": 32,
            "p90": 26,
            "p95": 23,
            "p99": 18.27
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
            "p50": 142,
            "p75": 99,
            "p90": 65,
            "p95": 51,
            "p99": 34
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
            "p50": 172,
            "p75": 112,
            "p90": 67,
            "p95": 47,
            "p99": 22.41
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
            "p50": 198,
            "p75": 136,
            "p90": 94,
            "p95": 75.55,
            "p99": 42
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
            "p50": 252,
            "p75": 194,
            "p90": 138,
            "p95": 102,
            "p99": 48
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
            "p50": 102,
            "p75": 80,
            "p90": 63,
            "p95": 52,
            "p99": 25.8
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
            "p50": 196,
            "p75": 144,
            "p90": 96,
            "p95": 74,
            "p99": 44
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
            "p50": 208,
            "p75": 156,
            "p90": 111,
            "p95": 89,
            "p99": 43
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
            "p50": 194,
            "p75": 136,
            "p90": 89,
            "p95": 68,
            "p99": 39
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
            "p50": 187,
            "p75": 138,
            "p90": 98,
            "p95": 78,
            "p99": 46.91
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
            "p50": 73,
            "p75": 57,
            "p90": 40.2,
            "p95": 32,
            "p99": 6.22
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
            "p50": 114,
            "p75": 60,
            "p90": 40.8,
            "p95": 31.4,
            "p99": 21.44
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
            "p50": 161,
            "p75": 118,
            "p90": 83,
            "p95": 65,
            "p99": 39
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
            "p50": 247,
            "p75": 196,
            "p90": 129.9,
            "p95": 85,
            "p99": 21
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
            "p50": 120,
            "p75": 102,
            "p90": 85,
            "p95": 72,
            "p99": 31.68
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
            "p50": 249,
            "p75": 202,
            "p90": 148,
            "p95": 117,
            "p99": 76.91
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
            "p50": 30,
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
            "p50": 106,
            "p75": 65,
            "p90": 44.1,
            "p95": 39,
            "p99": 30.62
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
            "p50": 151,
            "p75": 97,
            "p90": 60,
            "p95": 45,
            "p99": 25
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
            "p50": 252,
            "p75": 136,
            "p90": 86,
            "p95": 63,
            "p99": 30.86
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
            "p50": 182,
            "p75": 128,
            "p90": 84,
            "p95": 61.55,
            "p99": 31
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
            "p50": 157,
            "p75": 108,
            "p90": 70,
            "p95": 52,
            "p99": 28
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
            "p50": 131,
            "p75": 96,
            "p90": 69,
            "p95": 53.7,
            "p99": 30.62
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
            "p50": 207,
            "p75": 142,
            "p90": 97,
            "p95": 77.55,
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
            "p50": 194,
            "p75": 140,
            "p90": 93,
            "p95": 72,
            "p99": 44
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
            "p50": 151,
            "p75": 95,
            "p90": 64,
            "p95": 53.55,
            "p99": 37.91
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
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 232,
            "p75": 113,
            "p90": 55,
            "p95": 38,
            "p99": 20.94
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
            "p50": 270,
            "p75": 198,
            "p90": 133,
            "p95": 98,
            "p99": 58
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
            "p50": 523,
            "p75": 302,
            "p90": 186,
            "p95": 137,
            "p99": 80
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
            "p50": 627,
            "p75": 359,
            "p90": 196,
            "p95": 135,
            "p99": 74.96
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
            "p50": 63,
            "p75": 33,
            "p90": 20,
            "p95": 15,
            "p99": 7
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
            "p50": 125,
            "p75": 90,
            "p90": 61,
            "p95": 47,
            "p99": 25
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
            "p50": 66,
            "p75": 39,
            "p90": 22,
            "p95": 15,
            "p99": 7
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
            "p50": 100,
            "p75": 64,
            "p90": 45,
            "p95": 37,
            "p99": 24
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
            "p50": 217,
            "p75": 158,
            "p90": 115,
            "p95": 90,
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
            "p50": 165,
            "p75": 99.75,
            "p90": 58,
            "p95": 40,
            "p99": 18.91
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
            "p50": 101,
            "p75": 71,
            "p90": 50,
            "p95": 40.8,
            "p99": 25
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
            "p50": 164,
            "p75": 123,
            "p90": 101,
            "p95": 86,
            "p99": 48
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
            "p50": 180,
            "p75": 131,
            "p90": 97,
            "p95": 78,
            "p99": 42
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
            "p50": 105,
            "p75": 76,
            "p90": 52,
            "p95": 41,
            "p99": 26.6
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
            "p50": 191,
            "p75": 145.5,
            "p90": 104.6,
            "p95": 86,
            "p99": 62.86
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
            "p50": 131,
            "p75": 91,
            "p90": 62,
            "p95": 51,
            "p99": 34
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
            "p50": 136,
            "p75": 105,
            "p90": 80,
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
            0.002,
            0.59
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 254,
            "p75": 175,
            "p90": 118,
            "p95": 96,
            "p99": 66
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
            "p50": 127,
            "p75": 94,
            "p90": 68,
            "p95": 57,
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
            "p50": 82,
            "p75": 56,
            "p90": 37,
            "p95": 30,
            "p99": 15.86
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
            "p75": 95,
            "p90": 65,
            "p95": 52,
            "p99": 33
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
            "p50": 90,
            "p75": 82,
            "p90": 72,
            "p95": 65,
            "p99": 49.84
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
            "p50": 116,
            "p75": 71,
            "p90": 52,
            "p95": 45,
            "p99": 30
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
            "p50": 168,
            "p75": 133,
            "p90": 100,
            "p95": 80,
            "p99": 36.35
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
            "p50": 221,
            "p75": 167,
            "p90": 125.1,
            "p95": 103,
            "p99": 58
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
            "p50": 168,
            "p75": 130,
            "p90": 91,
            "p95": 73,
            "p99": 36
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
            "p50": 164,
            "p75": 118,
            "p90": 84,
            "p95": 65,
            "p99": 17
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
            "p50": 104,
            "p75": 90,
            "p90": 75,
            "p95": 63.4,
            "p99": 43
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
            "p50": 85,
            "p75": 54.5,
            "p90": 46,
            "p95": 42,
            "p99": 29.5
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
            "p50": 190,
            "p75": 132,
            "p90": 86,
            "p95": 66,
            "p99": 38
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
            "p50": 179,
            "p75": 120,
            "p90": 75,
            "p95": 53.55,
            "p99": 19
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
            "p50": 185,
            "p75": 123,
            "p90": 75,
            "p95": 49,
            "p99": 22.88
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
            "p50": 94,
            "p75": 68,
            "p90": 37,
            "p95": 20,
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
            "p50": 122,
            "p75": 89,
            "p90": 68,
            "p95": 53,
            "p99": 32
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
            "p50": 195,
            "p75": 158,
            "p90": 118.5,
            "p95": 86,
            "p99": 39.1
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
            "p50": 279,
            "p75": 206,
            "p90": 147,
            "p95": 113,
            "p99": 55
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
            "p50": 42,
            "p75": 34,
            "p90": 25,
            "p95": 19,
            "p99": 15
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
            "p50": 162.5,
            "p75": 111.75,
            "p90": 74.9,
            "p95": 58.15,
            "p99": 44.32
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
            "p50": 223,
            "p75": 168,
            "p90": 116,
            "p95": 89,
            "p99": 48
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
            "p50": 202,
            "p75": 144,
            "p90": 96,
            "p95": 66,
            "p99": 32.91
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
            "p50": 189,
            "p75": 160,
            "p90": 121.3,
            "p95": 107,
            "p99": 72.15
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
            "p50": 190,
            "p75": 138,
            "p90": 98,
            "p95": 79,
            "p99": 48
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
            "p50": 284,
            "p75": 205,
            "p90": 125,
            "p95": 85,
            "p99": 44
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
            "p50": 237,
            "p75": 199.25,
            "p90": 160.7,
            "p95": 137,
            "p99": 73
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
            "p75": 166,
            "p90": 128,
            "p95": 103.95,
            "p99": 62.99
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
            "p50": 23,
            "p75": 12.75,
            "p90": 8.1,
            "p95": 6,
            "p99": 5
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
            "p50": 71,
            "p75": 58.75,
            "p90": 44,
            "p95": 36,
            "p99": 23.91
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
            "p50": 134,
            "p75": 105,
            "p90": 73,
            "p95": 55,
            "p99": 27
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
            "p50": 159,
            "p75": 123,
            "p90": 93,
            "p95": 74,
            "p99": 39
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
            "p50": 27,
            "p75": 22,
            "p90": 16.4,
            "p95": 13.4,
            "p99": 9.76
          }
        },
        {
          "provider": "Morph",
          "tag": "morph/fp8",
          "tier": null,
          "rates": [
            0.065,
            0.033,
            0.189
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 32,
            "p75": 15,
            "p90": 8,
            "p95": 6,
            "p99": 4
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
            "p50": 174,
            "p75": 137,
            "p90": 104,
            "p95": 85,
            "p99": 45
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
            "p50": 144,
            "p75": 98,
            "p90": 68.4,
            "p95": 52.2,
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
            "p50": 64,
            "p75": 45,
            "p90": 31,
            "p95": 21,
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
          "status": -2,
          "quantization": "fp8",
          "privacy": "logs",
          "throughput": {
            "p50": 35,
            "p75": 20,
            "p90": 12,
            "p95": 8,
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
            "p50": 43,
            "p75": 31,
            "p90": 19,
            "p95": 13,
            "p99": 8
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
            "p50": 122,
            "p75": 91,
            "p90": 64,
            "p95": 50,
            "p99": 29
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
            "p50": 48,
            "p75": 34,
            "p90": 29,
            "p95": 27,
            "p99": 22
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
            "p50": 166,
            "p75": 102,
            "p90": 56,
            "p95": 34,
            "p99": 17.91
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
            "p50": 103,
            "p75": 79,
            "p90": 57,
            "p95": 47,
            "p99": 31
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
            "p50": 114,
            "p75": 87,
            "p90": 64,
            "p95": 52,
            "p99": 31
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
            "p50": 130,
            "p75": 101,
            "p90": 71,
            "p95": 54,
            "p99": 25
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
            "p50": 148,
            "p75": 115,
            "p90": 86,
            "p95": 70,
            "p99": 32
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
            "p50": 191,
            "p75": 135,
            "p90": 89,
            "p95": 66.55,
            "p99": 21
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
            "p50": 125,
            "p75": 100,
            "p90": 74,
            "p95": 62,
            "p99": 40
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
            "p50": 78,
            "p75": 64.25,
            "p90": 51,
            "p95": 41,
            "p99": 20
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
            "p50": 206,
            "p75": 156,
            "p90": 113,
            "p95": 89,
            "p99": 49.91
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
            "p50": 147,
            "p75": 107,
            "p90": 79,
            "p95": 65,
            "p99": 45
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
            "p50": 90,
            "p75": 66,
            "p90": 41,
            "p95": 28,
            "p99": 9.58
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
            "p50": 49,
            "p75": 35,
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
            "p50": 152,
            "p75": 93,
            "p90": 54,
            "p95": 38,
            "p99": 16.82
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
            "p50": 158.5,
            "p75": 79,
            "p90": 49.5,
            "p95": 31.1,
            "p99": 12.61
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
            "p50": 26,
            "p75": 19,
            "p90": 9,
            "p95": 6,
            "p99": 5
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
            "p50": 130,
            "p75": 98,
            "p90": 73,
            "p95": 53,
            "p99": 18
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
            "p50": 118,
            "p75": 86,
            "p90": 57,
            "p95": 42,
            "p99": 20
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
            "p50": 126,
            "p75": 101,
            "p90": 78,
            "p95": 62,
            "p99": 35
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
            "p50": 149,
            "p75": 103,
            "p90": 67,
            "p95": 43,
            "p99": 28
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
            "p50": 98,
            "p75": 61,
            "p90": 38,
            "p95": 29,
            "p99": 17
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
            "p50": 123,
            "p75": 94,
            "p90": 70,
            "p95": 57,
            "p99": 37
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
            "p50": 122,
            "p75": 86,
            "p90": 51,
            "p95": 39,
            "p99": 20.89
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
            "p50": 39,
            "p75": 32,
            "p90": 25,
            "p95": 19,
            "p99": 10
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
            "p90": 27,
            "p95": 23,
            "p99": 15.91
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
            "p50": 49,
            "p75": 38,
            "p90": 30,
            "p95": 26,
            "p99": 15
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
            "p50": 193,
            "p75": 135.75,
            "p90": 90,
            "p95": 69,
            "p99": 44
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
            "p90": 11,
            "p95": 9,
            "p99": 7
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
            "p50": 121,
            "p75": 86,
            "p90": 62,
            "p95": 49,
            "p99": 31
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
            "p50": 94,
            "p75": 63,
            "p90": 42,
            "p95": 29,
            "p99": 11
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
            "p50": 110,
            "p75": 84,
            "p90": 55,
            "p95": 42,
            "p99": 24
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
          "privacy": "private",
          "throughput": {
            "p50": 55,
            "p75": 41,
            "p90": 29,
            "p95": 22,
            "p99": 10
          }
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
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "throughput": {
            "p50": 35,
            "p75": 31,
            "p90": 29,
            "p95": 26,
            "p99": 21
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
            "p50": 81,
            "p75": 54,
            "p90": 36,
            "p95": 26,
            "p99": 16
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
            "p50": 76,
            "p75": 61,
            "p90": 45,
            "p95": 33.2,
            "p99": 18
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
            "p50": 35,
            "p75": 30,
            "p90": 26,
            "p95": 24,
            "p99": 19.03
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
            "p50": 20,
            "p75": 15,
            "p90": 13,
            "p95": 12,
            "p99": 10.07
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
            "p50": 115,
            "p75": 88,
            "p90": 61,
            "p95": 44,
            "p99": 19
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
            "p50": 112,
            "p75": 85,
            "p90": 52,
            "p95": 31,
            "p99": 11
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
            "p50": 112,
            "p75": 84,
            "p90": 50,
            "p95": 31,
            "p99": 10.27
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
            "p50": 38,
            "p75": 31,
            "p90": 28,
            "p95": 25,
            "p99": 19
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
            "p50": 89.5,
            "p75": 70,
            "p90": 51,
            "p95": 40,
            "p99": 23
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
            "p50": 29,
            "p75": 25,
            "p90": 23,
            "p95": 21,
            "p99": 17.92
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
            "p50": 103,
            "p75": 70,
            "p90": 45,
            "p95": 31,
            "p99": 18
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
            "p50": 130,
            "p75": 94,
            "p90": 55,
            "p95": 36,
            "p99": 14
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
            "p50": 93,
            "p75": 77,
            "p90": 64,
            "p95": 55,
            "p99": 36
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
            "p50": 71,
            "p75": 63,
            "p90": 55,
            "p95": 47,
            "p99": 29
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
            "p50": 43,
            "p75": 34,
            "p90": 20,
            "p95": 8,
            "p99": 5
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
            "p50": 94,
            "p75": 80,
            "p90": 65,
            "p95": 52,
            "p99": 37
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
            "p50": 74,
            "p75": 54,
            "p90": 41,
            "p95": 34,
            "p99": 23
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
            "p50": 114,
            "p75": 87,
            "p90": 66,
            "p95": 50,
            "p99": 27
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
            "p50": 32,
            "p75": 29,
            "p90": 25,
            "p95": 22,
            "p99": 11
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
            "p50": 26,
            "p75": 17,
            "p90": 9,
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
            "p50": 31,
            "p75": 24,
            "p90": 16,
            "p95": 13,
            "p99": 8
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
            "p50": 88,
            "p75": 66,
            "p90": 38,
            "p95": 18.3,
            "p99": 4.86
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
            "p50": 119,
            "p75": 85,
            "p90": 47,
            "p95": 29,
            "p99": 9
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
            "p50": 110,
            "p75": 76,
            "p90": 39,
            "p95": 22,
            "p99": 9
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
            "p50": 49,
            "p75": 37,
            "p90": 30,
            "p95": 26,
            "p99": 21.44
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
            "p50": 62,
            "p75": 45,
            "p90": 28,
            "p95": 16,
            "p99": 9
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
            "p50": 104,
            "p75": 83,
            "p90": 61,
            "p95": 47,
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
            "p50": 40,
            "p75": 25,
            "p90": 19.4,
            "p95": 16,
            "p99": 10.44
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
            "p50": 222,
            "p75": 148,
            "p90": 90,
            "p95": 36,
            "p99": 18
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
            "p50": 213,
            "p75": 159.5,
            "p90": 103,
            "p95": 74,
            "p99": 46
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
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 96,
            "p75": 73,
            "p90": 31,
            "p95": 18,
            "p99": 7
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
            "p50": 63,
            "p75": 47,
            "p90": 33,
            "p95": 25,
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
            "p50": 213.5,
            "p75": 96.75,
            "p90": 63,
            "p95": 51.15,
            "p99": 39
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
            "p50": 145,
            "p75": 93.5,
            "p90": 61.2,
            "p95": 42.1,
            "p99": 22.42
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
            "p50": 55,
            "p75": 43,
            "p90": 19,
            "p95": 13,
            "p99": 7.71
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
            "p50": 195,
            "p75": 144,
            "p90": 85.6,
            "p95": 67,
            "p99": 40.92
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
            "p50": 189,
            "p75": 126,
            "p90": 83,
            "p95": 61,
            "p99": 36.76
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
            "p50": 80,
            "p75": 63,
            "p90": 50.4,
            "p95": 35.8,
            "p99": 29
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
            "p50": 151,
            "p75": 101,
            "p90": 64,
            "p95": 47,
            "p99": 24.01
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
            "p50": 44,
            "p75": 32,
            "p90": 23,
            "p95": 17,
            "p99": 8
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
            "p50": 111,
            "p75": 87,
            "p90": 66,
            "p95": 53,
            "p99": 31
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
            "p50": 84,
            "p75": 62,
            "p90": 50,
            "p95": 45.15,
            "p99": 37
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
            "p50": 89,
            "p75": 66,
            "p90": 43,
            "p95": 31.85,
            "p99": 13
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
            "p50": 81,
            "p75": 61,
            "p90": 42,
            "p95": 30,
            "p99": 13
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
            "p50": 118,
            "p75": 91,
            "p90": 72,
            "p95": 62,
            "p99": 38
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
            "p50": 84,
            "p75": 61,
            "p90": 44,
            "p95": 35,
            "p99": 22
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
            "p50": 46,
            "p75": 35,
            "p90": 22,
            "p95": 16,
            "p99": 7.1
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
            "p50": 50,
            "p75": 37,
            "p90": 25,
            "p95": 20,
            "p99": 10.54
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
            "p50": 86,
            "p75": 48,
            "p90": 28,
            "p95": 20,
            "p99": 10
          }
        },
        {
          "provider": "Decart",
          "tag": "decart/fp4",
          "tier": null,
          "rates": [
            0.56,
            0.1,
            1.81
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 189,
            "p75": 129,
            "p90": 87,
            "p95": 60.75,
            "p99": 39.75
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
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 74,
            "p75": 50,
            "p90": 32,
            "p95": 19,
            "p99": 8.8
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
            "p50": 46.5,
            "p75": 38.75,
            "p90": 34,
            "p95": 32.75,
            "p99": 29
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
          "status": -2,
          "quantization": "fp8",
          "privacy": "unreported"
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
            "p50": 64,
            "p75": 49,
            "p90": 42,
            "p95": 37,
            "p99": 23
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
            "p50": 60,
            "p75": 39.25,
            "p90": 34,
            "p95": 30.65,
            "p99": 27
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
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 89,
            "p75": 75,
            "p90": 54,
            "p95": 40,
            "p99": 22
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
            "p50": 112,
            "p75": 88,
            "p90": 60.6,
            "p95": 44.9,
            "p99": 21.48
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
            "p50": 131,
            "p75": 84,
            "p90": 66,
            "p95": 58,
            "p99": 37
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
            "p50": 81,
            "p75": 58,
            "p90": 47,
            "p95": 42,
            "p99": 30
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
            "p50": 119,
            "p75": 82,
            "p90": 67,
            "p95": 59,
            "p99": 44
          }
        },
        {
          "provider": "Morph",
          "tag": "morph/fp8",
          "tier": null,
          "rates": [
            0.996,
            0.202,
            4.648
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 88,
            "p75": 68,
            "p90": 52,
            "p95": 45,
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
            "p50": 105,
            "p75": 77,
            "p90": 52,
            "p95": 36,
            "p99": 13.38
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
            "p50": 115,
            "p75": 85,
            "p90": 72,
            "p95": 66,
            "p99": 49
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
            "p50": 59,
            "p75": 47,
            "p90": 39,
            "p95": 33,
            "p99": 21.68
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
            "p50": 61.5,
            "p75": 49,
            "p90": 35.1,
            "p95": 29,
            "p99": 14.62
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
            "p50": 69,
            "p75": 55,
            "p90": 48,
            "p95": 44,
            "p99": 34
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
            "p50": 81,
            "p75": 71,
            "p90": 61,
            "p95": 54.5,
            "p99": 36.9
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
            "p50": 134,
            "p75": 99,
            "p90": 86,
            "p95": 79,
            "p99": 61.88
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
            "p50": 66,
            "p75": 46,
            "p90": 28,
            "p95": 18,
            "p99": 9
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
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 48.5,
            "p75": 30,
            "p90": 17,
            "p95": 11.55,
            "p99": 7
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
            "p50": 83,
            "p75": 57,
            "p90": 36.3,
            "p95": 26,
            "p99": 14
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
            "p50": 108,
            "p75": 71,
            "p90": 44,
            "p95": 34,
            "p99": 23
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
            "p50": 85,
            "p75": 60.75,
            "p90": 48,
            "p95": 41,
            "p99": 25.07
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
            "p50": 118,
            "p75": 76,
            "p90": 41,
            "p95": 28,
            "p99": 10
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
            "p50": 167,
            "p75": 118,
            "p90": 83,
            "p95": 69,
            "p99": 49.8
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
            "p50": 136,
            "p75": 103,
            "p90": 86,
            "p95": 79,
            "p99": 66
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
            "p50": 110,
            "p75": 67,
            "p90": 48,
            "p95": 37.35,
            "p99": 26.74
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
            "p50": 82,
            "p75": 59,
            "p90": 46,
            "p95": 39,
            "p99": 26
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
            "p50": 56,
            "p75": 42,
            "p90": 31,
            "p95": 24,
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
            "p50": 148,
            "p75": 113,
            "p90": 88,
            "p95": 77,
            "p99": 59.85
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
            "p50": 85,
            "p75": 55,
            "p90": 35,
            "p95": 26,
            "p99": 12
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
            "p50": 87,
            "p75": 53,
            "p90": 32,
            "p95": 23.4,
            "p99": 13.28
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
            "p50": 84.5,
            "p75": 60,
            "p90": 43,
            "p95": 37,
            "p99": 31.13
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
            "p50": 92,
            "p75": 77,
            "p90": 66,
            "p95": 59,
            "p99": 38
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
            "p50": 152,
            "p75": 103.25,
            "p90": 79.9,
            "p95": 64.45,
            "p99": 46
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
            "p50": 144,
            "p75": 112,
            "p90": 85,
            "p95": 69,
            "p99": 33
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
            "p50": 120,
            "p75": 68,
            "p90": 28.6,
            "p95": 18,
            "p99": 7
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
            "p50": 207,
            "p75": 121.75,
            "p90": 72,
            "p95": 61,
            "p99": 41.23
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
            "p50": 218.5,
            "p75": 123.25,
            "p90": 80,
            "p95": 66.25,
            "p99": 46.95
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
            "p50": 98,
            "p75": 52,
            "p90": 32,
            "p95": 24,
            "p99": 14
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
            "p50": 100,
            "p75": 68,
            "p90": 42,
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
            "p90": 65,
            "p95": 55,
            "p99": 36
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
            "p50": 102,
            "p75": 84,
            "p90": 70,
            "p95": 63,
            "p99": 47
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
          "privacy": "private",
          "throughput": {
            "p50": 125,
            "p75": 74,
            "p90": 47,
            "p95": 32,
            "p99": 4.27
          }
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
            "p50": 84,
            "p75": 65,
            "p90": 50,
            "p95": 39,
            "p99": 22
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
            "p50": 174,
            "p75": 118,
            "p90": 79,
            "p95": 60,
            "p99": 30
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
            "p50": 104,
            "p75": 65,
            "p90": 44,
            "p95": 34,
            "p99": 20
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
            "p50": 133,
            "p75": 98,
            "p90": 69,
            "p95": 56,
            "p99": 35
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
            "p50": 172,
            "p75": 133,
            "p90": 101,
            "p95": 84,
            "p99": 47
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
            "p50": 186,
            "p75": 138,
            "p90": 101,
            "p95": 76,
            "p99": 47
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
            "p50": 174,
            "p75": 125,
            "p90": 103,
            "p95": 93,
            "p99": 70.71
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
            "p50": 204,
            "p75": 126,
            "p90": 86,
            "p95": 68,
            "p99": 44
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
            "p50": 131,
            "p75": 93,
            "p90": 66,
            "p95": 55,
            "p99": 38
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
            "p50": 188,
            "p75": 133,
            "p90": 95,
            "p95": 76,
            "p99": 48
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
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 55,
            "p75": 39,
            "p90": 33,
            "p95": 29,
            "p99": 22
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
            "p50": 92,
            "p75": 38,
            "p90": 24,
            "p95": 18.75,
            "p99": 15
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
            "p50": 149,
            "p75": 104,
            "p90": 66,
            "p95": 51,
            "p99": 29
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
            "p50": 91,
            "p75": 68,
            "p90": 40,
            "p95": 29,
            "p99": 14.91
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
            "p50": 42,
            "p75": 39,
            "p90": 36,
            "p95": 34,
            "p99": 31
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
            "p50": 51,
            "p75": 46.5,
            "p90": 42,
            "p95": 40.5,
            "p99": 35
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
            "p50": 99,
            "p75": 72,
            "p90": 53.6,
            "p95": 43.3,
            "p99": 31.52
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
            "p50": 86,
            "p75": 65,
            "p90": 48.4,
            "p95": 38,
            "p99": 20.74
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
            "p50": 143,
            "p75": 107,
            "p90": 68,
            "p95": 57.2,
            "p99": 48.72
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
            "p50": 117,
            "p75": 79,
            "p90": 55,
            "p95": 44,
            "p99": 28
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
            "p50": 64,
            "p75": 56,
            "p90": 49,
            "p95": 44,
            "p99": 34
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
            "p50": 30,
            "p75": 23,
            "p90": 15.5,
            "p95": 10.25,
            "p99": 4.45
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
            0.0268,
            0.0268,
            0.45
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 182,
            "p75": 113,
            "p90": 64,
            "p95": 48,
            "p99": 26
          }
        },
        {
          "provider": "Baidu",
          "tag": "baidu/fp8",
          "tier": null,
          "rates": [
            0.02828,
            0.005656,
            0.05656
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "throughput": {
            "p50": 90,
            "p75": 75,
            "p90": 59,
            "p95": 51,
            "p99": 39.91
          }
        },
        {
          "provider": "StreamLake",
          "tag": "streamlake/fp8",
          "tier": null,
          "rates": [
            0.02996,
            0.005992,
            0.05992
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "throughput": {
            "p50": 62,
            "p75": 52,
            "p90": 41,
            "p95": 30,
            "p99": 10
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
            "p50": 95,
            "p75": 69,
            "p90": 47,
            "p95": 32,
            "p99": 12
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
            "p75": 49,
            "p90": 32,
            "p95": 24.6,
            "p99": 23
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
            "p50": 84,
            "p75": 57,
            "p90": 37,
            "p95": 29,
            "p99": 19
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
            "p50": 182.5,
            "p75": 136,
            "p90": 106,
            "p95": 90,
            "p99": 62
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
            "p50": 117,
            "p75": 99,
            "p90": 75,
            "p95": 55,
            "p99": 30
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
            "p50": 80,
            "p75": 55,
            "p90": 36,
            "p95": 28,
            "p99": 18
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
            "p50": 64,
            "p75": 44,
            "p90": 29,
            "p95": 23,
            "p99": 15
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
            "p50": 64,
            "p75": 54,
            "p90": 42.4,
            "p95": 26,
            "p99": 8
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
            "p50": 137,
            "p75": 112,
            "p90": 89,
            "p95": 75,
            "p99": 50.91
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
            "p50": 98,
            "p75": 70,
            "p90": 50,
            "p95": 39,
            "p99": 29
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
            "p50": 108.5,
            "p75": 80,
            "p90": 62,
            "p95": 53.55,
            "p99": 42.22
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
            "p50": 22,
            "p75": 16,
            "p90": 12,
            "p95": 9,
            "p99": 6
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
            "p50": 70,
            "p75": 43,
            "p90": 27,
            "p95": 18,
            "p99": 7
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
            "p50": 115,
            "p75": 75,
            "p90": 49,
            "p95": 37,
            "p99": 16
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
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 42,
            "p75": 19.25,
            "p90": 9,
            "p95": 6,
            "p99": 2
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
            "p50": 56,
            "p75": 27,
            "p90": 12,
            "p95": 8,
            "p99": 3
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
            "p50": 34,
            "p75": 27,
            "p90": 20,
            "p95": 15,
            "p99": 8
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
            "p50": 197,
            "p75": 93.75,
            "p90": 50,
            "p95": 37,
            "p99": 16.23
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
            "p50": 39,
            "p75": 24,
            "p90": 20,
            "p95": 18.6,
            "p99": 13.12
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
            "p50": 63,
            "p75": 38,
            "p90": 22,
            "p95": 17,
            "p99": 9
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
            "p50": 47,
            "p75": 42,
            "p90": 37,
            "p95": 34,
            "p99": 20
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
            "p50": 72,
            "p75": 58,
            "p90": 44,
            "p95": 34,
            "p99": 12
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
            "p50": 63,
            "p75": 45,
            "p90": 29,
            "p95": 19,
            "p99": 8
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
            "p50": 67,
            "p75": 49,
            "p90": 33,
            "p95": 21,
            "p99": 11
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
          "status": -2,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 13,
            "p75": 6,
            "p90": 4,
            "p95": 3,
            "p99": 2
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
            "p50": 110,
            "p75": 92,
            "p90": 72,
            "p95": 59,
            "p99": 32.25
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
            "p50": 147,
            "p75": 109,
            "p90": 71,
            "p95": 45.9,
            "p99": 24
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
            "p50": 56,
            "p75": 51,
            "p90": 45,
            "p95": 41,
            "p99": 27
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
            "p50": 152,
            "p75": 112,
            "p90": 54.9,
            "p95": 35.95,
            "p99": 25.98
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
            "p50": 52,
            "p75": 40,
            "p90": 28,
            "p95": 22,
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
            "p50": 90.5,
            "p75": 66.75,
            "p90": 54.9,
            "p95": 41.3,
            "p99": 32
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
            "p50": 98,
            "p75": 76,
            "p90": 55.1,
            "p95": 41,
            "p99": 21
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
            "p50": 235,
            "p75": 155,
            "p90": 92,
            "p95": 64,
            "p99": 37.91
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
            "p50": 79,
            "p75": 60,
            "p90": 50.1,
            "p95": 44,
            "p99": 35.82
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
            "p95": 54,
            "p99": 47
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
            "p50": 66,
            "p75": 45,
            "p90": 29,
            "p95": 22,
            "p99": 10.91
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
            "p50": 89,
            "p75": 79,
            "p90": 63,
            "p95": 52.2,
            "p99": 27.08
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
            "p50": 79,
            "p75": 65,
            "p90": 53,
            "p95": 41.55,
            "p99": 28.14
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
            "p50": 78,
            "p75": 49,
            "p90": 29.8,
            "p95": 21.9,
            "p99": 9.54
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
            "p50": 61,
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
            "p50": 56,
            "p75": 51.5,
            "p90": 47,
            "p95": 41.9,
            "p99": 33.8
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
            "p50": 84,
            "p75": 21,
            "p90": 9,
            "p95": 6,
            "p99": 3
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
            "p50": 94,
            "p75": 66,
            "p90": 42,
            "p95": 28.2,
            "p99": 11.34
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
            "p50": 150,
            "p75": 119,
            "p90": 94.2,
            "p95": 77.2,
            "p99": 45.38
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
            "p50": 142,
            "p75": 114,
            "p90": 92,
            "p95": 78,
            "p99": 45.36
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
            "p50": 79,
            "p75": 62,
            "p90": 48,
            "p95": 40,
            "p99": 29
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
            "p50": 129,
            "p75": 100,
            "p90": 80.4,
            "p95": 63.7,
            "p99": 15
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
            "p50": 140,
            "p75": 112,
            "p90": 91,
            "p95": 71.75,
            "p99": 7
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
            "p50": 134,
            "p75": 109,
            "p90": 86.9,
            "p95": 76,
            "p99": 32.92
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
            "p50": 37,
            "p75": 26,
            "p90": 19,
            "p95": 15,
            "p99": 6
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
            "p50": 124,
            "p75": 87,
            "p90": 68,
            "p95": 50.6,
            "p99": 36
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
            "p50": 279,
            "p75": 186,
            "p90": 135.2,
            "p95": 101.4,
            "p99": 53.44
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
            "p50": 402,
            "p75": 252.5,
            "p90": 176.2,
            "p95": 135,
            "p99": 74.02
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
            "p50": 99,
            "p75": 55,
            "p90": 33,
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
            "p50": 34,
            "p75": 26,
            "p90": 19,
            "p95": 16,
            "p99": 8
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
            "p50": 37,
            "p75": 30,
            "p90": 19,
            "p95": 13,
            "p99": 7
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
            "p50": 66,
            "p75": 46,
            "p90": 32,
            "p95": 24,
            "p99": 13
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
            "p50": 65,
            "p75": 55,
            "p90": 49,
            "p95": 44,
            "p99": 38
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
            "p50": 134,
            "p75": 94.5,
            "p90": 69,
            "p95": 42.5,
            "p99": 15.6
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
            "p50": 158,
            "p75": 111,
            "p90": 83,
            "p95": 69,
            "p99": 48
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
            "p50": 321,
            "p75": 161.75,
            "p90": 104,
            "p95": 85,
            "p99": 48.91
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
            "p50": 84,
            "p75": 75,
            "p90": 68,
            "p95": 63,
            "p99": 56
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
            "p50": 68,
            "p75": 59.75,
            "p90": 51.3,
            "p95": 49,
            "p99": 33.43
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
            "p50": 113,
            "p75": 85,
            "p90": 64,
            "p95": 51,
            "p99": 32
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
            "p50": 45,
            "p75": 37,
            "p90": 29,
            "p95": 25,
            "p99": 18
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
            "p50": 60,
            "p75": 41,
            "p90": 27.3,
            "p95": 22.15,
            "p99": 13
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
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "throughput": {
            "p50": 188,
            "p75": 160.5,
            "p90": 116,
            "p95": 102.1,
            "p99": 62.24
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
            "p50": 38,
            "p75": 34,
            "p90": 30,
            "p95": 27,
            "p99": 22
          }
        },
        {
          "provider": "PrimeIntellect",
          "tag": "primeintellect/fp8",
          "tier": null,
          "rates": [
            0.233,
            0.049,
            2.137
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "throughput": {
            "p50": 113,
            "p75": 83.75,
            "p90": 62.3,
            "p95": 38,
            "p99": 8.29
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
            "p50": 89,
            "p75": 72.5,
            "p90": 46.2,
            "p95": 39,
            "p99": 31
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
            "p50": 78,
            "p75": 48,
            "p90": 33,
            "p95": 27,
            "p99": 18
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
            "p50": 21,
            "p75": 15.5,
            "p90": 11,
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
            "p50": 56,
            "p75": 41,
            "p90": 29,
            "p95": 24,
            "p99": 17.18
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
            "p50": 216,
            "p75": 165,
            "p90": 126,
            "p95": 99,
            "p99": 48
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
            "p50": 164,
            "p75": 122,
            "p90": 92,
            "p95": 76,
            "p99": 46.6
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
            "p50": 26,
            "p75": 18,
            "p90": 9,
            "p95": 7,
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
            "p50": 141,
            "p75": 98.25,
            "p90": 61.3,
            "p95": 44.65,
            "p99": 31.53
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
            "p50": 569,
            "p75": 425,
            "p90": 296.9,
            "p95": 251,
            "p99": 135.09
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
            "p50": 78.5,
            "p75": 61,
            "p90": 48,
            "p95": 41,
            "p99": 26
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
            "p50": 130,
            "p75": 108,
            "p90": 85,
            "p95": 73,
            "p99": 34.38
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
            "p50": 134,
            "p75": 112,
            "p90": 93,
            "p95": 76.6,
            "p99": 41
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
            "p50": 72,
            "p75": 58,
            "p90": 48.6,
            "p95": 43.8,
            "p99": 36.38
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
            "p50": 83,
            "p75": 67,
            "p90": 51,
            "p95": 41,
            "p99": 26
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
            "p50": 100,
            "p75": 73,
            "p90": 47,
            "p95": 36,
            "p99": 15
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
            "p50": 121,
            "p75": 91,
            "p90": 61,
            "p95": 52,
            "p99": 39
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
            "p50": 58,
            "p75": 41.25,
            "p90": 35,
            "p95": 31.25,
            "p99": 27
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
            "p50": 133,
            "p75": 105,
            "p90": 75,
            "p95": 58,
            "p99": 25.88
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
            "p50": 119,
            "p75": 55,
            "p90": 14,
            "p95": 12,
            "p99": 6.73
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
            "p50": 26,
            "p75": 24,
            "p90": 20,
            "p95": 18.8,
            "p99": 13.98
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
            "p50": 40,
            "p75": 33,
            "p90": 28,
            "p95": 24,
            "p99": 13.41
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
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "throughput": {
            "p50": 88,
            "p75": 72,
            "p90": 65,
            "p95": 59.05,
            "p99": 49.61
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
            "p50": 155,
            "p75": 142,
            "p90": 127,
            "p95": 108,
            "p99": 87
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
            "p50": 242,
            "p75": 178,
            "p90": 132.6,
            "p95": 119.6,
            "p99": 78.16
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
            "p50": 85,
            "p75": 58.5,
            "p90": 42.6,
            "p95": 36,
            "p99": 26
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
            "p50": 57,
            "p75": 48,
            "p90": 42,
            "p95": 39,
            "p99": 35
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
            "p50": 58,
            "p75": 46.5,
            "p90": 35,
            "p95": 21.5,
            "p99": 14.08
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
            "p50": 51,
            "p75": 40,
            "p90": 34,
            "p95": 30,
            "p99": 25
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
            "p50": 38,
            "p75": 33,
            "p90": 27,
            "p95": 20,
            "p99": 8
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
            "p50": 134,
            "p75": 117,
            "p90": 107,
            "p95": 97.4,
            "p99": 79.14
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
            "p50": 34,
            "p75": 29,
            "p90": 23,
            "p95": 18,
            "p99": 11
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
            "p50": 92,
            "p75": 66,
            "p90": 44,
            "p95": 36,
            "p99": 23.68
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
            "p50": 36,
            "p75": 30,
            "p90": 25,
            "p95": 21,
            "p99": 13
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
            "p50": 59,
            "p75": 49.75,
            "p90": 47,
            "p95": 40.75,
            "p99": 20.77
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
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 49,
            "p75": 43,
            "p90": 38,
            "p95": 34,
            "p99": 28.56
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
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "throughput": {
            "p50": 121,
            "p75": 102,
            "p90": 88,
            "p95": 80,
            "p99": 63.2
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
            "p50": 126,
            "p75": 82,
            "p90": 50,
            "p95": 34.55,
            "p99": 12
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
            0.045,
            0.023,
            0.163
          ],
          "status": 0,
          "quantization": "bf16",
          "privacy": "private",
          "throughput": {
            "p50": 174,
            "p75": 107,
            "p90": 84.8,
            "p95": 77.4,
            "p99": 66.16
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
            "p50": 70,
            "p75": 58,
            "p90": 44,
            "p95": 34,
            "p99": 22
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
            "p75": 65,
            "p90": 50,
            "p95": 42,
            "p99": 28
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
            "p50": 132,
            "p75": 99,
            "p90": 76,
            "p95": 65,
            "p99": 50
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
            "p50": 130,
            "p75": 99,
            "p90": 72,
            "p95": 61,
            "p99": 45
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
            "p50": 61,
            "p75": 49,
            "p90": 37,
            "p95": 27,
            "p99": 15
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
            "p50": 112,
            "p75": 64,
            "p90": 26,
            "p95": 17,
            "p99": 7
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
            "p50": 125,
            "p75": 100,
            "p90": 76,
            "p95": 57,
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
            "p50": 50,
            "p75": 45,
            "p90": 40,
            "p95": 37,
            "p99": 28
          }
        },
        {
          "provider": "PrimeIntellect",
          "tag": "primeintellect/bf16",
          "tier": null,
          "rates": [
            0.1,
            0.05,
            0.36
          ],
          "status": 0,
          "quantization": "bf16",
          "privacy": "private",
          "throughput": {
            "p50": 118,
            "p75": 79,
            "p90": 45,
            "p95": 23,
            "p99": 6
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
            "p50": 79.5,
            "p75": 67,
            "p90": 54,
            "p95": 46,
            "p99": 35.82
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
            "p50": 74,
            "p75": 62,
            "p90": 50,
            "p95": 42,
            "p99": 20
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
            "p50": 78,
            "p75": 48.5,
            "p90": 39.4,
            "p95": 34,
            "p99": 18.32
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
            "p50": 37,
            "p75": 30,
            "p90": 25,
            "p95": 22,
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
            "p50": 137,
            "p75": 98,
            "p90": 74.8,
            "p95": 53,
            "p99": 28.44
          }
        }
      ]
    }
  ],
  "refreshedAt": "2026-11-28T10:33:47.891Z"
};
