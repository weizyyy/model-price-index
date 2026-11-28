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
          "cacheHitRate": 0.93966053850753,
          "streamCancellation": true,
          "throughput": {
            "p50": 142,
            "p75": 105,
            "p90": 79,
            "p95": 64.55,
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
          "cacheHitRate": 0.8805684720314512,
          "streamCancellation": true,
          "throughput": {
            "p50": 108,
            "p75": 67,
            "p90": 48,
            "p95": 39,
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
          "cacheHitRate": 0.9428126690580505,
          "streamCancellation": true,
          "throughput": {
            "p50": 126,
            "p75": 83,
            "p90": 52,
            "p95": 40,
            "p99": 25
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
          "cacheHitRate": 0.7367665642203508,
          "streamCancellation": true,
          "throughput": {
            "p50": 148,
            "p75": 118,
            "p90": 86,
            "p95": 67,
            "p99": 36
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
          "cacheHitRate": 0.8499001264504539,
          "streamCancellation": false,
          "throughput": {
            "p50": 87,
            "p75": 60,
            "p90": 37,
            "p95": 25,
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
          "cacheHitRate": 0.9257833994474804,
          "streamCancellation": true,
          "throughput": {
            "p50": 169,
            "p75": 128,
            "p90": 68,
            "p95": 46,
            "p99": 20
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
          "cacheHitRate": 0.8420433851832122,
          "streamCancellation": false,
          "throughput": {
            "p50": 143,
            "p75": 102,
            "p90": 62,
            "p95": 46,
            "p99": 29.91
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
          "cacheHitRate": 0.9343510539606339,
          "streamCancellation": true,
          "throughput": {
            "p50": 166,
            "p75": 120,
            "p90": 82,
            "p95": 60,
            "p99": 26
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
          "cacheHitRate": 0.9490097630676477,
          "streamCancellation": false,
          "throughput": {
            "p50": 77,
            "p75": 57,
            "p90": 35,
            "p95": 23,
            "p99": 7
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
          "cacheHitRate": 0.9494752711996159,
          "streamCancellation": true,
          "throughput": {
            "p50": 122,
            "p75": 97,
            "p90": 74,
            "p95": 62,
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
          "cacheHitRate": 0.9477722876216924,
          "streamCancellation": true,
          "throughput": {
            "p50": 170,
            "p75": 135,
            "p90": 96,
            "p95": 73,
            "p99": 28.91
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
          "cacheHitRate": 0.9751564270122551,
          "streamCancellation": false,
          "throughput": {
            "p50": 80,
            "p75": 64,
            "p90": 43,
            "p95": 29,
            "p99": 14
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
          "cacheHitRate": 0.951472748912795,
          "streamCancellation": true,
          "throughput": {
            "p50": 120,
            "p75": 80,
            "p90": 50,
            "p95": 36,
            "p99": 16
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
          "cacheHitRate": 0.9406833047686793,
          "streamCancellation": true,
          "throughput": {
            "p50": 77,
            "p75": 51,
            "p90": 32,
            "p95": 23.55,
            "p99": 12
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
          "cacheHitRate": 0.9182911363035692,
          "streamCancellation": true,
          "throughput": {
            "p50": 141,
            "p75": 115,
            "p90": 91,
            "p95": 79,
            "p99": 54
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
          "cacheHitRate": 0.9331476967418558,
          "streamCancellation": true,
          "throughput": {
            "p50": 148,
            "p75": 123,
            "p90": 92,
            "p95": 77,
            "p99": 53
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
          "cacheHitRate": 0.970099118159381,
          "streamCancellation": true,
          "throughput": {
            "p50": 92,
            "p75": 63,
            "p90": 39,
            "p95": 29,
            "p99": 17
          }
        },
        {
          "provider": "Alibaba",
          "tag": "alibaba",
          "tier": null,
          "rates": [
            0.09,
            0.0018,
            0.36
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "logs",
          "cacheHitRate": 0.9512782773041452,
          "streamCancellation": false,
          "throughput": {
            "p50": 124,
            "p75": 97,
            "p90": 72,
            "p95": 60,
            "p99": 41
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
          "cacheHitRate": 0.9658951262771787,
          "streamCancellation": true,
          "throughput": {
            "p50": 32,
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
          "cacheHitRate": 0.9331032556007701,
          "streamCancellation": true,
          "throughput": {
            "p50": 124,
            "p75": 93,
            "p90": 65,
            "p95": 52,
            "p99": 29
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
          "cacheHitRate": 0.9334516631687023,
          "streamCancellation": false,
          "throughput": {
            "p50": 95,
            "p75": 60,
            "p90": 36,
            "p95": 22,
            "p99": 8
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
          "cacheHitRate": 0.9311006719552674,
          "streamCancellation": true,
          "throughput": {
            "p50": 131,
            "p75": 105,
            "p90": 79,
            "p95": 61,
            "p99": 32.91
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
          "cacheHitRate": 0.9527065755103102,
          "streamCancellation": false,
          "throughput": {
            "p50": 114,
            "p75": 89,
            "p90": 64,
            "p95": 49,
            "p99": 29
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
          "cacheHitRate": 0.9420403812306133,
          "streamCancellation": true,
          "throughput": {
            "p50": 159,
            "p75": 107,
            "p90": 68,
            "p95": 51.55,
            "p99": 27.91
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
          "cacheHitRate": 0.9629173103263768,
          "streamCancellation": true,
          "throughput": {
            "p50": 29,
            "p75": 14,
            "p90": 7,
            "p95": 5,
            "p99": 3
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
          "cacheHitRate": 0.908001364310215,
          "streamCancellation": true,
          "throughput": {
            "p50": 146,
            "p75": 94,
            "p90": 58,
            "p95": 41,
            "p99": 21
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
          "cacheHitRate": 0.7807288406950503,
          "streamCancellation": true,
          "throughput": {
            "p50": 137,
            "p75": 108,
            "p90": 87,
            "p95": 72.4,
            "p99": 53.88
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
          "cacheHitRate": 0.9169360699557065,
          "streamCancellation": true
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
          "cacheHitRate": 0.956443164083273,
          "streamCancellation": false,
          "throughput": {
            "p50": 29,
            "p75": 22,
            "p90": 14,
            "p95": 10.6,
            "p99": 6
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
          "cacheHitRate": 0.9869436837278025,
          "streamCancellation": true,
          "throughput": {
            "p50": 152,
            "p75": 112,
            "p90": 73,
            "p95": 56,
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
          "cacheHitRate": 0.9197320674548618,
          "streamCancellation": true,
          "throughput": {
            "p50": 128,
            "p75": 88,
            "p90": 58,
            "p95": 43,
            "p99": 23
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
          "cacheHitRate": 0.9387290541813915,
          "streamCancellation": true,
          "throughput": {
            "p50": 225,
            "p75": 154,
            "p90": 101,
            "p95": 78,
            "p99": 43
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
          "cacheHitRate": 0.9401514803003939,
          "streamCancellation": false,
          "throughput": {
            "p50": 252,
            "p75": 196,
            "p90": 134,
            "p95": 97,
            "p99": 47.91
          }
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
          "cacheHitRate": 0.9088900466821356,
          "streamCancellation": true,
          "throughput": {
            "p50": 177,
            "p75": 114,
            "p90": 66,
            "p95": 36,
            "p99": 15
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
          "cacheHitRate": 0.9339440560610418,
          "streamCancellation": false,
          "throughput": {
            "p50": 176,
            "p75": 135,
            "p90": 99,
            "p95": 81,
            "p99": 46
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
          "cacheHitRate": 0.9563210595435319,
          "streamCancellation": true,
          "throughput": {
            "p50": 176,
            "p75": 125,
            "p90": 82,
            "p95": 63,
            "p99": 35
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
          "cacheHitRate": 0.939464263349396,
          "streamCancellation": true,
          "throughput": {
            "p50": 183,
            "p75": 129,
            "p90": 85,
            "p95": 65,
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
          "cacheHitRate": 0.7611761984368771,
          "streamCancellation": true,
          "throughput": {
            "p50": 75,
            "p75": 50,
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
          "cacheHitRate": 0.9794985758681899,
          "streamCancellation": false,
          "throughput": {
            "p50": 202,
            "p75": 140,
            "p90": 91,
            "p95": 68.2,
            "p99": 40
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
          "cacheHitRate": 0.9437861273202278,
          "streamCancellation": true,
          "throughput": {
            "p50": 154,
            "p75": 114,
            "p90": 80,
            "p95": 62,
            "p99": 28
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
          "cacheHitRate": 0.9439442417431558,
          "streamCancellation": false,
          "throughput": {
            "p50": 234,
            "p75": 179,
            "p90": 124,
            "p95": 99,
            "p99": 53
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
          "cacheHitRate": 0.9194946861095756,
          "streamCancellation": false,
          "throughput": {
            "p50": 110,
            "p75": 91,
            "p90": 69,
            "p95": 58,
            "p99": 35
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
          "cacheHitRate": 0.9285412892628128,
          "streamCancellation": true,
          "throughput": {
            "p50": 248,
            "p75": 198,
            "p90": 142.1,
            "p95": 110,
            "p99": 70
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
          "cacheHitRate": 0.5611698815331273,
          "streamCancellation": true,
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
          "cacheHitRate": 0.9669116465441439,
          "streamCancellation": true,
          "throughput": {
            "p50": 118.5,
            "p75": 83,
            "p90": 58,
            "p95": 39.65,
            "p99": 9.53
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
          "cacheHitRate": 0.9497335556404577,
          "streamCancellation": false,
          "throughput": {
            "p50": 130,
            "p75": 70,
            "p90": 40,
            "p95": 26,
            "p99": 8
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
          "cacheHitRate": 0.8904440577546766,
          "streamCancellation": true,
          "throughput": {
            "p50": 240,
            "p75": 148,
            "p90": 101,
            "p95": 78,
            "p99": 47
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
          "cacheHitRate": 0.9572512791941491,
          "streamCancellation": true,
          "throughput": {
            "p50": 177,
            "p75": 122,
            "p90": 77,
            "p95": 54,
            "p99": 27.91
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
          "cacheHitRate": 0.9360163475298627,
          "streamCancellation": true,
          "throughput": {
            "p50": 159,
            "p75": 119,
            "p90": 88,
            "p95": 72,
            "p99": 41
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
          "cacheHitRate": 0.9440343603198694,
          "streamCancellation": true,
          "throughput": {
            "p50": 137,
            "p75": 103,
            "p90": 75,
            "p95": 61,
            "p99": 30.01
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
          "cacheHitRate": 0.9185283800645709,
          "streamCancellation": true,
          "throughput": {
            "p50": 152,
            "p75": 99,
            "p90": 53,
            "p95": 32,
            "p99": 17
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
          "cacheHitRate": 0.9617797138210046,
          "streamCancellation": true,
          "throughput": {
            "p50": 179,
            "p75": 125,
            "p90": 78,
            "p95": 59,
            "p99": 26.72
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
          "cacheHitRate": 0.8839989090606358,
          "streamCancellation": true,
          "throughput": {
            "p50": 178,
            "p75": 120,
            "p90": 79,
            "p95": 60,
            "p99": 44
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
          "cacheHitRate": 0.7987439073781111,
          "streamCancellation": true,
          "throughput": {
            "p50": 220,
            "p75": 102,
            "p90": 46,
            "p95": 32.6,
            "p99": 17.44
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
          "cacheHitRate": 0.798262432582222,
          "streamCancellation": true,
          "throughput": {
            "p50": 255,
            "p75": 192,
            "p90": 128,
            "p95": 96,
            "p99": 54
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
          "cacheHitRate": 0.873101004280133,
          "streamCancellation": true,
          "throughput": {
            "p50": 513,
            "p75": 292,
            "p90": 171.8,
            "p95": 126.9,
            "p99": 78.78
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
          "cacheHitRate": 0.9597555258926567,
          "streamCancellation": true,
          "throughput": {
            "p50": 576,
            "p75": 314,
            "p90": 157,
            "p95": 110,
            "p99": 66.56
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
          "cacheHitRate": 0.9551980450590113,
          "streamCancellation": false,
          "throughput": {
            "p50": 58,
            "p75": 32,
            "p90": 19,
            "p95": 13.55,
            "p99": 6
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
          "cacheHitRate": 0.9461830440800273,
          "streamCancellation": true,
          "throughput": {
            "p50": 146,
            "p75": 114,
            "p90": 83,
            "p95": 66.3,
            "p99": 36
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
          "cacheHitRate": 0.942988007573624,
          "streamCancellation": true,
          "throughput": {
            "p50": 62,
            "p75": 33,
            "p90": 16,
            "p95": 10,
            "p99": 4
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
          "cacheHitRate": 0.8670923859636925,
          "streamCancellation": true,
          "throughput": {
            "p50": 100,
            "p75": 63,
            "p90": 41,
            "p95": 33,
            "p99": 23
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
          "cacheHitRate": 0.9110010144418009,
          "streamCancellation": true,
          "throughput": {
            "p50": 181.5,
            "p75": 133,
            "p90": 100,
            "p95": 79,
            "p99": 33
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
          "cacheHitRate": 0.8954139130083213,
          "streamCancellation": true,
          "throughput": {
            "p50": 146,
            "p75": 84,
            "p90": 52,
            "p95": 38,
            "p99": 18
          }
        },
        {
          "provider": "Alibaba",
          "tag": "alibaba",
          "tier": null,
          "rates": [
            0.09,
            0.0018,
            0.36
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "logs",
          "cacheHitRate": 0.9106254966878281,
          "streamCancellation": false,
          "throughput": {
            "p50": 97,
            "p75": 69,
            "p90": 50,
            "p95": 42,
            "p99": 31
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
          "cacheHitRate": 0.914863285276923,
          "streamCancellation": true,
          "throughput": {
            "p50": 94.5,
            "p75": 56.75,
            "p90": 41,
            "p95": 35.55,
            "p99": 23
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
          "cacheHitRate": 0.9122489686420399,
          "streamCancellation": true,
          "throughput": {
            "p50": 133,
            "p75": 105,
            "p90": 89,
            "p95": 77,
            "p99": 47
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
          "cacheHitRate": 0.901123670404988,
          "streamCancellation": true,
          "throughput": {
            "p50": 153,
            "p75": 120,
            "p90": 93,
            "p95": 78,
            "p99": 44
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
          "cacheHitRate": 0.9321317636508313,
          "streamCancellation": true,
          "throughput": {
            "p50": 106,
            "p75": 74,
            "p90": 50,
            "p95": 39,
            "p99": 26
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
          "cacheHitRate": 0.9741213745022802,
          "streamCancellation": false,
          "throughput": {
            "p50": 192,
            "p75": 154,
            "p90": 108,
            "p95": 85,
            "p99": 55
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
          "cacheHitRate": 0.9150739376667328,
          "streamCancellation": true,
          "throughput": {
            "p50": 114,
            "p75": 85,
            "p90": 61,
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
          "cacheHitRate": 0.8095383220661323,
          "streamCancellation": true,
          "throughput": {
            "p50": 106,
            "p75": 83,
            "p90": 62,
            "p95": 51,
            "p99": 30.91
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
          "cacheHitRate": 0.8868764542624564,
          "streamCancellation": true,
          "throughput": {
            "p50": 258,
            "p75": 150,
            "p90": 106,
            "p95": 85,
            "p99": 64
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
          "cacheHitRate": 0.8941460515810434,
          "streamCancellation": true,
          "throughput": {
            "p50": 114,
            "p75": 81,
            "p90": 58,
            "p95": 48,
            "p99": 33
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
          "cacheHitRate": 0.9115973411279072,
          "streamCancellation": true,
          "throughput": {
            "p50": 82,
            "p75": 54,
            "p90": 34,
            "p95": 23.05,
            "p99": 11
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
          "cacheHitRate": 0.8861690328959184,
          "streamCancellation": true,
          "throughput": {
            "p50": 118,
            "p75": 81,
            "p90": 53,
            "p95": 38,
            "p99": 19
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
          "cacheHitRate": 0.7358985628243296,
          "streamCancellation": true,
          "throughput": {
            "p50": 82,
            "p75": 70,
            "p90": 55,
            "p95": 45,
            "p99": 26.81
          }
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
          "cacheHitRate": 0.952949994179735,
          "streamCancellation": true,
          "throughput": {
            "p50": 220,
            "p75": 168,
            "p90": 126,
            "p95": 104,
            "p99": 66.91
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
          "cacheHitRate": 0.9185965570742192,
          "streamCancellation": true,
          "throughput": {
            "p50": 187,
            "p75": 141,
            "p90": 109,
            "p95": 92,
            "p99": 45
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
          "cacheHitRate": 0.9218464270200415,
          "streamCancellation": true,
          "throughput": {
            "p50": 156,
            "p75": 124,
            "p90": 94,
            "p95": 78,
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
          "cacheHitRate": 0.8907172231669898,
          "streamCancellation": true,
          "throughput": {
            "p50": 128,
            "p75": 99,
            "p90": 78,
            "p95": 65,
            "p99": 39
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
          "cacheHitRate": 0.7867885863358692,
          "streamCancellation": true,
          "throughput": {
            "p50": 95,
            "p75": 84,
            "p90": 71,
            "p95": 60,
            "p99": 39.4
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
          "cacheHitRate": 0.8161049859433561,
          "streamCancellation": true,
          "throughput": {
            "p50": 82,
            "p75": 64,
            "p90": 46,
            "p95": 43,
            "p99": 38.12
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
          "cacheHitRate": 0.9334523830017525,
          "streamCancellation": true,
          "throughput": {
            "p50": 184,
            "p75": 121,
            "p90": 83,
            "p95": 67,
            "p99": 39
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
          "cacheHitRate": 0.8737899396135476,
          "streamCancellation": false,
          "throughput": {
            "p50": 158,
            "p75": 106,
            "p90": 72,
            "p95": 55,
            "p99": 25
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
          "cacheHitRate": 0.9053903549683114,
          "streamCancellation": true,
          "throughput": {
            "p50": 152,
            "p75": 102,
            "p90": 62,
            "p95": 41,
            "p99": 21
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
          "cacheHitRate": 0.6564564844855458,
          "streamCancellation": true,
          "throughput": {
            "p50": 93,
            "p75": 68,
            "p90": 40,
            "p95": 21,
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
          "cacheHitRate": 0.7186191334950423,
          "streamCancellation": false,
          "throughput": {
            "p50": 55,
            "p75": 41,
            "p90": 29,
            "p95": 23,
            "p99": 16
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
          "cacheHitRate": 0.874168173390023,
          "streamCancellation": true,
          "throughput": {
            "p50": 228,
            "p75": 178,
            "p90": 129,
            "p95": 105,
            "p99": 51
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
          "cacheHitRate": 0.8742845945083607,
          "streamCancellation": true,
          "throughput": {
            "p50": 284,
            "p75": 209,
            "p90": 145,
            "p95": 105,
            "p99": 52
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
          "cacheHitRate": 0.8497706812582382,
          "streamCancellation": false,
          "throughput": {
            "p50": 36,
            "p75": 29,
            "p90": 22,
            "p95": 18,
            "p99": 14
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
          "cacheHitRate": 0.9135896430220561,
          "streamCancellation": true,
          "throughput": {
            "p50": 147.5,
            "p75": 110,
            "p90": 79,
            "p95": 56.35,
            "p99": 30.47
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
          "cacheHitRate": 0.9334036317553438,
          "streamCancellation": true,
          "throughput": {
            "p50": 212,
            "p75": 154,
            "p90": 110,
            "p95": 85,
            "p99": 46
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
          "cacheHitRate": 0.8983881692990605,
          "streamCancellation": true,
          "throughput": {
            "p50": 211,
            "p75": 149,
            "p90": 105,
            "p95": 83,
            "p99": 36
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
          "cacheHitRate": 0.8911899745318835,
          "streamCancellation": true,
          "throughput": {
            "p50": 186,
            "p75": 143,
            "p90": 107,
            "p95": 91,
            "p99": 63.99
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
          "cacheHitRate": 0.882309133576721,
          "streamCancellation": true,
          "throughput": {
            "p50": 177,
            "p75": 125,
            "p90": 87,
            "p95": 69.45,
            "p99": 39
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
          "cacheHitRate": 0.887439040370487,
          "streamCancellation": true,
          "throughput": {
            "p50": 287,
            "p75": 209,
            "p90": 143,
            "p95": 104,
            "p99": 51.91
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
          "cacheHitRate": 0.7264360203252788,
          "streamCancellation": true,
          "throughput": {
            "p50": 234,
            "p75": 188,
            "p90": 148,
            "p95": 127,
            "p99": 72.99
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
          "cacheHitRate": 0.8909746777442511,
          "streamCancellation": true,
          "throughput": {
            "p50": 229,
            "p75": 153,
            "p90": 114,
            "p95": 94,
            "p99": 62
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
          "cacheHitRate": 0.8020194533230212,
          "streamCancellation": true,
          "throughput": {
            "p50": 86,
            "p75": 64,
            "p90": 46,
            "p95": 37,
            "p99": 22.91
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
          "cacheHitRate": 0.8808498105448045,
          "streamCancellation": false,
          "throughput": {
            "p50": 68,
            "p75": 52,
            "p90": 39,
            "p95": 32,
            "p99": 22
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
          "cacheHitRate": 0.9254311565060607,
          "streamCancellation": true,
          "throughput": {
            "p50": 121,
            "p75": 86,
            "p90": 55,
            "p95": 35.55,
            "p99": 19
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
          "cacheHitRate": 0.8537654571767161,
          "streamCancellation": true,
          "throughput": {
            "p50": 150,
            "p75": 115,
            "p90": 80,
            "p95": 54,
            "p99": 20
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
          "cacheHitRate": 0.5277855359338053,
          "streamCancellation": false,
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
          "cacheHitRate": 0.832464929664489,
          "streamCancellation": true,
          "throughput": {
            "p50": 163,
            "p75": 125,
            "p90": 87,
            "p95": 61,
            "p99": 22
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
          "cacheHitRate": 0.5418329480776248,
          "streamCancellation": true,
          "throughput": {
            "p50": 125.5,
            "p75": 91.75,
            "p90": 74,
            "p95": 64,
            "p99": 51.06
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
          "cacheHitRate": 0.607176510954741,
          "streamCancellation": true,
          "throughput": {
            "p50": 63,
            "p75": 34,
            "p90": 15,
            "p95": 10,
            "p99": 5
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
          "cacheHitRate": 0.8410652529796188,
          "streamCancellation": true,
          "throughput": {
            "p50": 44,
            "p75": 16,
            "p90": 8,
            "p95": 6,
            "p99": 3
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
          "cacheHitRate": 0.5920609062589197,
          "streamCancellation": true,
          "throughput": {
            "p50": 54,
            "p75": 43,
            "p90": 31,
            "p95": 24,
            "p99": 12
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
          "cacheHitRate": 0.7115579767049107,
          "streamCancellation": true,
          "throughput": {
            "p50": 108,
            "p75": 82,
            "p90": 55,
            "p95": 41,
            "p99": 25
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
          "cacheHitRate": 0.6259260748651582,
          "streamCancellation": false,
          "throughput": {
            "p50": 32,
            "p75": 25,
            "p90": 13.4,
            "p95": 10,
            "p99": 6.82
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
          "cacheHitRate": 0.6461074176888035,
          "streamCancellation": true,
          "throughput": {
            "p50": 164,
            "p75": 104,
            "p90": 66,
            "p95": 45,
            "p99": 22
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
          "cacheHitRate": 0.7407125763042378,
          "streamCancellation": true,
          "throughput": {
            "p50": 119,
            "p75": 92,
            "p90": 71,
            "p95": 59,
            "p99": 39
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
          "cacheHitRate": 0.9085564946228472,
          "streamCancellation": true,
          "throughput": {
            "p50": 126,
            "p75": 97,
            "p90": 71,
            "p95": 56,
            "p99": 33.57
          }
        },
        {
          "provider": "Morph",
          "tag": "morph/fp8",
          "tier": null,
          "rates": [
            0.111,
            0.055,
            0.32
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "cacheHitRate": 0.7709807940778487,
          "streamCancellation": true,
          "throughput": {
            "p50": 96,
            "p75": 68,
            "p90": 47,
            "p95": 37,
            "p99": 21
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
          "cacheHitRate": 0.9004042235980568,
          "streamCancellation": true,
          "throughput": {
            "p50": 121,
            "p75": 81,
            "p90": 46,
            "p95": 27,
            "p99": 9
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
          "cacheHitRate": 0.7857159813255165,
          "streamCancellation": true,
          "throughput": {
            "p50": 133,
            "p75": 100,
            "p90": 71,
            "p95": 53,
            "p99": 28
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
          "cacheHitRate": 0.6782317824312406,
          "streamCancellation": true,
          "throughput": {
            "p50": 171,
            "p75": 117,
            "p90": 77,
            "p95": 54,
            "p99": 13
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
          "cacheHitRate": 0.9228266513690327,
          "streamCancellation": false,
          "throughput": {
            "p50": 119,
            "p75": 94,
            "p90": 70,
            "p95": 58,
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
          "cacheHitRate": 0.8327365152394374,
          "streamCancellation": true,
          "throughput": {
            "p50": 111,
            "p75": 84,
            "p90": 60,
            "p95": 48,
            "p99": 23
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
          "cacheHitRate": 0.9068028375910613,
          "streamCancellation": true,
          "throughput": {
            "p50": 220,
            "p75": 163,
            "p90": 117,
            "p95": 90,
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
          "cacheHitRate": 0.8740719741173749,
          "streamCancellation": true,
          "throughput": {
            "p50": 120,
            "p75": 94,
            "p90": 75,
            "p95": 66,
            "p99": 47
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
          "cacheHitRate": 0.8481250891442038,
          "streamCancellation": false,
          "throughput": {
            "p50": 99,
            "p75": 74,
            "p90": 52,
            "p95": 40,
            "p99": 19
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
          "cacheHitRate": 0.46426069805118075,
          "streamCancellation": true,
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
          "cacheHitRate": 0.8351416051834022,
          "streamCancellation": false,
          "throughput": {
            "p50": 134,
            "p75": 80,
            "p90": 36,
            "p95": 21,
            "p99": 6.03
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
          "cacheHitRate": 0.7555859502663471,
          "streamCancellation": false,
          "throughput": {
            "p50": 147,
            "p75": 92,
            "p90": 50,
            "p95": 31,
            "p99": 2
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
          "cacheHitRate": 0.31159727215486377,
          "streamCancellation": false,
          "throughput": {
            "p50": 75,
            "p75": 57.5,
            "p90": 46,
            "p95": 39.6,
            "p99": 18.02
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
          "cacheHitRate": 0.9023707753192618,
          "streamCancellation": true,
          "throughput": {
            "p50": 125,
            "p75": 93,
            "p90": 65,
            "p95": 39.05,
            "p99": 13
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
          "cacheHitRate": 0.7412191345062253,
          "streamCancellation": true,
          "throughput": {
            "p50": 118,
            "p75": 85,
            "p90": 54,
            "p95": 40,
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
          "cacheHitRate": 0.8484184599741132,
          "streamCancellation": true,
          "throughput": {
            "p50": 114,
            "p75": 84,
            "p90": 51.4,
            "p95": 34,
            "p99": 17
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
          "cacheHitRate": 0.8385225120709013,
          "streamCancellation": true,
          "throughput": {
            "p50": 170,
            "p75": 108,
            "p90": 56,
            "p95": 37,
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
          "cacheHitRate": 0.8098950236985972,
          "streamCancellation": true,
          "throughput": {
            "p50": 133,
            "p75": 94,
            "p90": 63,
            "p95": 48,
            "p99": 26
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
          "cacheHitRate": 0.7695110445771562,
          "streamCancellation": true,
          "throughput": {
            "p50": 125,
            "p75": 92,
            "p90": 66,
            "p95": 53,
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
          "cacheHitRate": 0.8856404566414153,
          "streamCancellation": true,
          "throughput": {
            "p50": 131,
            "p75": 99,
            "p90": 68.7,
            "p95": 51,
            "p99": 27.97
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
          "cacheHitRate": 0.5564706270064669,
          "streamCancellation": true,
          "throughput": {
            "p50": 37,
            "p75": 28,
            "p90": 17,
            "p95": 12,
            "p99": 5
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
          "cacheHitRate": 0.9165770581307285,
          "streamCancellation": true,
          "throughput": {
            "p50": 65,
            "p75": 51.5,
            "p90": 43.6,
            "p95": 37.9,
            "p99": 34.12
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
          "cacheHitRate": 0.3802813073383728,
          "streamCancellation": true,
          "throughput": {
            "p50": 52,
            "p75": 39,
            "p90": 33,
            "p95": 28,
            "p99": 18.04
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
          "cacheHitRate": 0.9021642631556448,
          "streamCancellation": true,
          "throughput": {
            "p50": 182,
            "p75": 129,
            "p90": 88,
            "p95": 70,
            "p99": 42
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
          "cacheHitRate": 0.22410521534743486,
          "streamCancellation": true,
          "throughput": {
            "p50": 20,
            "p75": 14,
            "p90": 10,
            "p95": 9,
            "p99": 6.79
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
          "cacheHitRate": 0.838202447427118,
          "streamCancellation": true,
          "throughput": {
            "p50": 134,
            "p75": 86,
            "p90": 61,
            "p95": 47,
            "p99": 28.91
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
          "cacheHitRate": 0.9207714037394599,
          "streamCancellation": true,
          "throughput": {
            "p50": 74,
            "p75": 55,
            "p90": 37,
            "p95": 27,
            "p99": 12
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
          "cacheHitRate": 0.9159710180837423,
          "streamCancellation": true,
          "throughput": {
            "p50": 84,
            "p75": 67,
            "p90": 48,
            "p95": 36,
            "p99": 22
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
          "cacheHitRate": 0.7914825994768802,
          "streamCancellation": true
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
          "cacheHitRate": 0.6562403945681795,
          "streamCancellation": false,
          "throughput": {
            "p50": 38,
            "p75": 32,
            "p90": 26,
            "p95": 23,
            "p99": 15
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
          "cacheHitRate": 0.8578188796364291,
          "streamCancellation": true,
          "throughput": {
            "p50": 21,
            "p75": 11,
            "p90": 7,
            "p95": 5,
            "p99": 4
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
          "cacheHitRate": 0.9125868552834514,
          "streamCancellation": false,
          "throughput": {
            "p50": 44,
            "p75": 36,
            "p90": 27,
            "p95": 20,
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
          "privacy": "private",
          "cacheHitRate": 0.9076901307169055,
          "streamCancellation": true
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
          "cacheHitRate": 0.4891704180094804,
          "streamCancellation": true,
          "throughput": {
            "p50": 21,
            "p75": 17,
            "p90": 14,
            "p95": 12.3,
            "p99": 9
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
          "cacheHitRate": 0.9212384372616319,
          "streamCancellation": true,
          "throughput": {
            "p50": 93,
            "p75": 65,
            "p90": 35,
            "p95": 25,
            "p99": 13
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
          "cacheHitRate": 0.9400001172597173,
          "streamCancellation": true,
          "throughput": {
            "p50": 36,
            "p75": 24,
            "p90": 14.4,
            "p95": 11,
            "p99": 6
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
          "cacheHitRate": 0.8870974000009281,
          "streamCancellation": true,
          "throughput": {
            "p50": 36,
            "p75": 26,
            "p90": 20,
            "p95": 16,
            "p99": 10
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
          "cacheHitRate": 0.6892598618378437,
          "streamCancellation": true,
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
          "cacheHitRate": 0.8550025473781591,
          "streamCancellation": true,
          "throughput": {
            "p50": 41,
            "p75": 31,
            "p90": 19,
            "p95": 14,
            "p99": 9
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
          "cacheHitRate": 0.8737691957859458,
          "streamCancellation": true,
          "throughput": {
            "p50": 19,
            "p75": 16,
            "p90": 13,
            "p95": 11,
            "p99": 6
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
          "cacheHitRate": 0.7894167331201228,
          "streamCancellation": true,
          "throughput": {
            "p50": 41,
            "p75": 26,
            "p90": 18,
            "p95": 14,
            "p99": 9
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
          "cacheHitRate": 0.8619618435196373,
          "streamCancellation": false,
          "throughput": {
            "p50": 39,
            "p75": 23,
            "p90": 13,
            "p95": 10,
            "p99": 7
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
          "cacheHitRate": 0.925595572635626,
          "streamCancellation": false,
          "throughput": {
            "p50": 74,
            "p75": 56,
            "p90": 36.4,
            "p95": 26,
            "p99": 9.84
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
          "cacheHitRate": 0.5569883154003679,
          "streamCancellation": false,
          "throughput": {
            "p50": 38,
            "p75": 30,
            "p90": 20,
            "p95": 14,
            "p99": 8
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
          "status": -2,
          "quantization": "unknown",
          "privacy": "private",
          "cacheHitRate": 0.9419666087041072,
          "streamCancellation": true,
          "throughput": {
            "p50": 16,
            "p75": 12,
            "p90": 7,
            "p95": 5,
            "p99": 2.11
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
          "cacheHitRate": 0.818177837147343,
          "streamCancellation": false,
          "throughput": {
            "p50": 67,
            "p75": 51,
            "p90": 31,
            "p95": 22.85,
            "p99": 8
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
          "cacheHitRate": 0.7541345707682012,
          "streamCancellation": true,
          "throughput": {
            "p50": 20,
            "p75": 15,
            "p90": 12,
            "p95": 9,
            "p99": 5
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
          "cacheHitRate": 0.7652729531564532,
          "streamCancellation": true,
          "throughput": {
            "p50": 63,
            "p75": 48,
            "p90": 33,
            "p95": 25,
            "p99": 15.91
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
          "cacheHitRate": 0.08984990771389419,
          "streamCancellation": true,
          "throughput": {
            "p50": 32,
            "p75": 27,
            "p90": 21,
            "p95": 17,
            "p99": 12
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
          "cacheHitRate": 0.9290187653193559,
          "streamCancellation": true,
          "throughput": {
            "p50": 19,
            "p75": 11,
            "p90": 8,
            "p95": 7,
            "p99": 6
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
          "cacheHitRate": 0.9373401730537788,
          "streamCancellation": false,
          "throughput": {
            "p50": 52,
            "p75": 41,
            "p90": 29,
            "p95": 20.4,
            "p99": 15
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
          "cacheHitRate": 0.7840235236292741,
          "streamCancellation": true,
          "throughput": {
            "p50": 59,
            "p75": 47,
            "p90": 30,
            "p95": 21,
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
          "cacheHitRate": 0.9434257022933892,
          "streamCancellation": true,
          "throughput": {
            "p50": 79,
            "p75": 51,
            "p90": 22,
            "p95": 12,
            "p99": 4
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
          "cacheHitRate": 0.94435855568244,
          "streamCancellation": true,
          "throughput": {
            "p50": 72,
            "p75": 44,
            "p90": 20,
            "p95": 12,
            "p99": 4.33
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
          "cacheHitRate": 0.6681300910505809,
          "streamCancellation": false,
          "throughput": {
            "p50": 71,
            "p75": 49,
            "p90": 29,
            "p95": 21.1,
            "p99": 11.82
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
          "cacheHitRate": 0.9181518524637694,
          "streamCancellation": true,
          "throughput": {
            "p50": 61,
            "p75": 43,
            "p90": 23,
            "p95": 16,
            "p99": 11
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
          "cacheHitRate": 0.934539549954019,
          "streamCancellation": false,
          "throughput": {
            "p50": 104,
            "p75": 82,
            "p90": 59,
            "p95": 46,
            "p99": 24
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
          "cacheHitRate": 0.9322532733414131,
          "streamCancellation": false,
          "throughput": {
            "p50": 45,
            "p75": 28,
            "p90": 19,
            "p95": 14,
            "p99": 9.57
          }
        },
        {
          "provider": "Io Net",
          "tag": "io-net/fp4",
          "tier": null,
          "rates": [
            4.7,
            0.29,
            23
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "cacheHitRate": 0.8544088116747935,
          "streamCancellation": true,
          "throughput": {
            "p50": 55,
            "p75": 33,
            "p90": 17,
            "p95": 14,
            "p99": 7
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
          "cacheHitRate": 0.6357539719048624,
          "streamCancellation": false,
          "throughput": {
            "p50": 185,
            "p75": 124,
            "p90": 105,
            "p95": 86,
            "p99": 48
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
          "cacheHitRate": 0.8659334386092746,
          "streamCancellation": true,
          "throughput": {
            "p50": 213,
            "p75": 154,
            "p90": 104,
            "p95": 73,
            "p99": 29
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
          "cacheHitRate": 0.34989700089305253,
          "streamCancellation": true,
          "throughput": {
            "p50": 116,
            "p75": 98,
            "p90": 86,
            "p95": 79,
            "p99": 47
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
          "cacheHitRate": 0.7824459146628081,
          "streamCancellation": true,
          "throughput": {
            "p50": 61,
            "p75": 48,
            "p90": 34,
            "p95": 26,
            "p99": 12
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
          "cacheHitRate": 0.9213862774809197,
          "streamCancellation": true,
          "throughput": {
            "p50": 182,
            "p75": 140,
            "p90": 78.5,
            "p95": 59.75,
            "p99": 38.75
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
          "cacheHitRate": 0.48956307963516876,
          "streamCancellation": false,
          "throughput": {
            "p50": 185.5,
            "p75": 143,
            "p90": 112,
            "p95": 97,
            "p99": 75.09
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
          "cacheHitRate": 0.2546546805439099,
          "streamCancellation": false,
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
          "cacheHitRate": 0.6101264379922889,
          "streamCancellation": true,
          "throughput": {
            "p50": 87,
            "p75": 27,
            "p90": 13,
            "p95": 9,
            "p99": 4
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
          "cacheHitRate": 0.8277376962877666,
          "streamCancellation": true,
          "throughput": {
            "p50": 179,
            "p75": 113,
            "p90": 73,
            "p95": 50.3,
            "p99": 22.06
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
          "cacheHitRate": 0.7895637168763688,
          "streamCancellation": true,
          "throughput": {
            "p50": 67,
            "p75": 46,
            "p90": 31,
            "p95": 23,
            "p99": 8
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
          "cacheHitRate": 0.4269973878171857,
          "streamCancellation": true,
          "throughput": {
            "p50": 136,
            "p75": 104,
            "p90": 79.7,
            "p95": 64.7,
            "p99": 12.85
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
          "cacheHitRate": 0.8959235530955703,
          "streamCancellation": true,
          "throughput": {
            "p50": 38,
            "p75": 28,
            "p90": 20,
            "p95": 15,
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
          "cacheHitRate": 0.8044008279471859,
          "streamCancellation": true,
          "throughput": {
            "p50": 24,
            "p75": 15,
            "p90": 9,
            "p95": 7,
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
          "cacheHitRate": 0.8476824084917421,
          "streamCancellation": true,
          "throughput": {
            "p50": 74,
            "p75": 56,
            "p90": 45,
            "p95": 39,
            "p99": 27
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
          "cacheHitRate": 0.910025286692602,
          "streamCancellation": true,
          "throughput": {
            "p50": 85,
            "p75": 64,
            "p90": 45,
            "p95": 33,
            "p99": 17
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
          "cacheHitRate": 0.9295063260366209,
          "streamCancellation": true,
          "throughput": {
            "p50": 82,
            "p75": 61,
            "p90": 31,
            "p95": 25,
            "p99": 18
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
          "cacheHitRate": 0.7737682191456876,
          "streamCancellation": true,
          "throughput": {
            "p50": 24,
            "p75": 15,
            "p90": 10,
            "p95": 7,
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
          "cacheHitRate": 0.7397423101590406,
          "streamCancellation": true,
          "throughput": {
            "p50": 77,
            "p75": 54,
            "p90": 39,
            "p95": 32,
            "p99": 22.39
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
          "cacheHitRate": 0.1438696035151876,
          "streamCancellation": true,
          "throughput": {
            "p50": 32,
            "p75": 24,
            "p90": 16,
            "p95": 12,
            "p99": 6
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
          "cacheHitRate": 0.6114486936660914,
          "streamCancellation": true,
          "throughput": {
            "p50": 7,
            "p75": 3,
            "p90": 2,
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
          "cacheHitRate": 0.7813879542204316,
          "streamCancellation": true,
          "throughput": {
            "p50": 74,
            "p75": 55,
            "p90": 37,
            "p95": 29,
            "p99": 17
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
          "cacheHitRate": 0.8708724977609783,
          "streamCancellation": true,
          "throughput": {
            "p50": 39,
            "p75": 29,
            "p90": 19,
            "p95": 13.05,
            "p99": 5.81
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
          "cacheHitRate": 0.14689950176086636,
          "streamCancellation": false,
          "throughput": {
            "p50": 51,
            "p75": 41,
            "p90": 29,
            "p95": 22,
            "p99": 14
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
          "cacheHitRate": 0.9095938668538445,
          "streamCancellation": false,
          "throughput": {
            "p50": 94,
            "p75": 70,
            "p90": 60,
            "p95": 52,
            "p99": 33.91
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
          "cacheHitRate": 0.9268804843116383,
          "streamCancellation": true,
          "throughput": {
            "p50": 53,
            "p75": 45,
            "p90": 38,
            "p95": 30,
            "p99": 17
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
          "cacheHitRate": 0.6983767962104762,
          "streamCancellation": false,
          "throughput": {
            "p50": 52,
            "p75": 34,
            "p90": 29,
            "p95": 27,
            "p99": 18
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
          "cacheHitRate": 0.11732952492706122,
          "streamCancellation": true,
          "throughput": {
            "p50": 13.5,
            "p75": 5,
            "p90": 2,
            "p95": 1,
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
          "cacheHitRate": 0.20214491994856548,
          "streamCancellation": true,
          "throughput": {
            "p50": 48,
            "p75": 25,
            "p90": 12,
            "p95": 7,
            "p99": 3
          }
        },
        {
          "provider": "Decart",
          "tag": "decart/fp4",
          "tier": null,
          "rates": [
            0.75,
            0.13,
            2.41
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "cacheHitRate": 0.6934547641220731,
          "streamCancellation": false,
          "throughput": {
            "p50": 186,
            "p75": 145,
            "p90": 112.2,
            "p95": 88.1,
            "p99": 50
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
          "cacheHitRate": 0.9000321211027087,
          "streamCancellation": true,
          "throughput": {
            "p50": 110,
            "p75": 84,
            "p90": 68,
            "p95": 60,
            "p99": 39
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
          "privacy": "private",
          "cacheHitRate": 0,
          "streamCancellation": true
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
          "cacheHitRate": 0.7402920514810872,
          "streamCancellation": false,
          "throughput": {
            "p50": 70,
            "p75": 54,
            "p90": 44,
            "p95": 37,
            "p99": 17.24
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
          "cacheHitRate": 0.9100392648228153,
          "streamCancellation": true,
          "throughput": {
            "p50": 97,
            "p75": 78,
            "p90": 64,
            "p95": 56,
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
          "cacheHitRate": 0.9155480665916536,
          "streamCancellation": false,
          "throughput": {
            "p50": 108,
            "p75": 78,
            "p90": 53,
            "p95": 38,
            "p99": 13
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
          "cacheHitRate": 0.9125400242029509,
          "streamCancellation": true,
          "throughput": {
            "p50": 78,
            "p75": 65,
            "p90": 51,
            "p95": 43,
            "p99": 30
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
          "privacy": "private",
          "streamCancellation": true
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
          "cacheHitRate": 0.7110325870550666,
          "streamCancellation": false,
          "throughput": {
            "p50": 87,
            "p75": 74,
            "p90": 62,
            "p95": 53,
            "p99": 39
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
          "cacheHitRate": 0.49619150456273875,
          "streamCancellation": true,
          "throughput": {
            "p50": 50,
            "p75": 41,
            "p90": 34,
            "p95": 29,
            "p99": 21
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
          "cacheHitRate": 0.7252760330994745,
          "streamCancellation": false,
          "throughput": {
            "p50": 52,
            "p75": 40,
            "p90": 34,
            "p95": 30,
            "p99": 22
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
          "cacheHitRate": 0.9030329384438213,
          "streamCancellation": true,
          "throughput": {
            "p50": 62,
            "p75": 53,
            "p90": 47,
            "p95": 42.4,
            "p99": 31.36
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
          "cacheHitRate": 0.6236376944039147,
          "streamCancellation": true,
          "throughput": {
            "p50": 70,
            "p75": 60,
            "p90": 48,
            "p95": 41,
            "p99": 23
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
          "cacheHitRate": 0.7432611123017212,
          "streamCancellation": false,
          "throughput": {
            "p50": 109,
            "p75": 92,
            "p90": 80,
            "p95": 71,
            "p99": 47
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
          "cacheHitRate": 0.42278232369971797,
          "streamCancellation": true,
          "throughput": {
            "p50": 69,
            "p75": 49,
            "p90": 31,
            "p95": 20,
            "p99": 8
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
          "cacheHitRate": 0.06748825505702,
          "streamCancellation": false,
          "throughput": {
            "p50": 51,
            "p75": 30.5,
            "p90": 16.2,
            "p95": 10,
            "p99": 6.78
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
          "cacheHitRate": 0.8986120605994881,
          "streamCancellation": false,
          "throughput": {
            "p50": 73,
            "p75": 51,
            "p90": 35,
            "p95": 24,
            "p99": 8.67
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
          "cacheHitRate": 0.9044576363885107,
          "streamCancellation": true,
          "throughput": {
            "p50": 78.5,
            "p75": 59.75,
            "p90": 38,
            "p95": 32,
            "p99": 19.87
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
          "cacheHitRate": 0.6229483619571612,
          "streamCancellation": true,
          "throughput": {
            "p50": 113,
            "p75": 85.75,
            "p90": 14.7,
            "p95": 7,
            "p99": 6.59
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
          "cacheHitRate": 0.9681041620992767,
          "streamCancellation": true,
          "throughput": {
            "p50": 100,
            "p75": 60,
            "p90": 30,
            "p95": 17,
            "p99": 6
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
          "cacheHitRate": 0.8082928865066751,
          "streamCancellation": true,
          "throughput": {
            "p50": 123,
            "p75": 103,
            "p90": 84.8,
            "p95": 71,
            "p99": 34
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
          "cacheHitRate": 0.8857310280473653,
          "streamCancellation": true,
          "throughput": {
            "p50": 115,
            "p75": 94,
            "p90": 74,
            "p95": 61,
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
          "cacheHitRate": 0.928931872154832,
          "streamCancellation": true,
          "throughput": {
            "p50": 83,
            "p75": 61,
            "p90": 47,
            "p95": 37.15,
            "p99": 25.03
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
          "cacheHitRate": 0.9142153668981543,
          "streamCancellation": true,
          "throughput": {
            "p50": 76,
            "p75": 56,
            "p90": 39.4,
            "p95": 31.4,
            "p99": 23.28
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
          "cacheHitRate": 0.9154942099750837,
          "streamCancellation": true,
          "throughput": {
            "p50": 55,
            "p75": 43,
            "p90": 31,
            "p95": 24.75,
            "p99": 12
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
          "cacheHitRate": 0.8206345778502223,
          "streamCancellation": true,
          "throughput": {
            "p50": 100,
            "p75": 78,
            "p90": 59,
            "p95": 44,
            "p99": 18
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
          "cacheHitRate": 0.9782710818443895,
          "streamCancellation": false,
          "throughput": {
            "p50": 85,
            "p75": 53,
            "p90": 31,
            "p95": 22,
            "p99": 9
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
          "cacheHitRate": 0.9846761119620323,
          "streamCancellation": false,
          "throughput": {
            "p50": 62,
            "p75": 31,
            "p90": 19.6,
            "p95": 14,
            "p99": 9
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
          "cacheHitRate": 0.8698496765903434,
          "streamCancellation": false,
          "throughput": {
            "p50": 99,
            "p75": 42.25,
            "p90": 33.9,
            "p95": 30.9,
            "p99": 27.29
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
          "cacheHitRate": 0.6671790748622595,
          "streamCancellation": true,
          "throughput": {
            "p50": 67,
            "p75": 52,
            "p90": 40,
            "p95": 35,
            "p99": 24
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
          "cacheHitRate": 0.9376946975545339,
          "streamCancellation": true,
          "throughput": {
            "p50": 130.5,
            "p75": 98,
            "p90": 76,
            "p95": 62.05,
            "p99": 43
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
          "cacheHitRate": 0.8921142745898114,
          "streamCancellation": true,
          "throughput": {
            "p50": 141,
            "p75": 112,
            "p90": 85,
            "p95": 68,
            "p99": 32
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
          "cacheHitRate": 0.7274764058142139,
          "streamCancellation": true,
          "throughput": {
            "p50": 90,
            "p75": 45,
            "p90": 27.9,
            "p95": 19.95,
            "p99": 13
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
          "cacheHitRate": 0.8699031360784021,
          "streamCancellation": true,
          "throughput": {
            "p50": 215,
            "p75": 110,
            "p90": 74,
            "p95": 61,
            "p99": 30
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
          "cacheHitRate": 0.8422552495036666,
          "streamCancellation": true,
          "throughput": {
            "p50": 205,
            "p75": 112.5,
            "p90": 65,
            "p95": 56,
            "p99": 45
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
          "cacheHitRate": 0.9034641526868114,
          "streamCancellation": true,
          "throughput": {
            "p50": 96,
            "p75": 53,
            "p90": 33,
            "p95": 25,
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
          "cacheHitRate": 0.899880193523044,
          "streamCancellation": true,
          "throughput": {
            "p50": 94,
            "p75": 62,
            "p90": 40,
            "p95": 29,
            "p99": 14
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
          "cacheHitRate": 0.7902456457702128,
          "streamCancellation": true,
          "throughput": {
            "p50": 100,
            "p75": 81,
            "p90": 65,
            "p95": 56,
            "p99": 38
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
          "cacheHitRate": 0.5859496617935328,
          "streamCancellation": true,
          "throughput": {
            "p50": 97,
            "p75": 80,
            "p90": 68,
            "p95": 61,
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
          "cacheHitRate": 0.8971970104994655,
          "streamCancellation": true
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
          "cacheHitRate": 0.5288488676123908,
          "streamCancellation": true,
          "throughput": {
            "p50": 67,
            "p75": 51,
            "p90": 37,
            "p95": 28.55,
            "p99": 18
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
          "cacheHitRate": 0.8018883797362237,
          "streamCancellation": true,
          "throughput": {
            "p50": 160,
            "p75": 114,
            "p90": 81,
            "p95": 64,
            "p99": 38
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
          "cacheHitRate": 0.8578056882284228,
          "streamCancellation": true,
          "throughput": {
            "p50": 106,
            "p75": 70,
            "p90": 46,
            "p95": 32,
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
          "cacheHitRate": 0.5857673436025798,
          "streamCancellation": true,
          "throughput": {
            "p50": 106,
            "p75": 75,
            "p90": 54,
            "p95": 44,
            "p99": 28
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
          "cacheHitRate": 0.6924927814010198,
          "streamCancellation": true,
          "throughput": {
            "p50": 147,
            "p75": 120,
            "p90": 97,
            "p95": 84,
            "p99": 60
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
          "cacheHitRate": 0.8074096672067813,
          "streamCancellation": true,
          "throughput": {
            "p50": 155,
            "p75": 111.75,
            "p90": 83,
            "p95": 66,
            "p99": 41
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
          "cacheHitRate": 0.5262451058953423,
          "streamCancellation": true,
          "throughput": {
            "p50": 140,
            "p75": 113,
            "p90": 97,
            "p95": 88,
            "p99": 69.77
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
          "cacheHitRate": 0.5936589770681734,
          "streamCancellation": true,
          "throughput": {
            "p50": 163,
            "p75": 108,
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
          "cacheHitRate": 0.6279411825730281,
          "streamCancellation": true,
          "throughput": {
            "p50": 151,
            "p75": 94,
            "p90": 64,
            "p95": 52,
            "p99": 33.44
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
          "cacheHitRate": 0.8086002823043648,
          "streamCancellation": true,
          "throughput": {
            "p50": 161,
            "p75": 115,
            "p90": 83,
            "p95": 65,
            "p99": 37.91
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
          "cacheHitRate": 0.6135272177709191,
          "streamCancellation": true,
          "throughput": {
            "p50": 92,
            "p75": 73,
            "p90": 57,
            "p95": 49,
            "p99": 34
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
          "cacheHitRate": 0.9170142561459816,
          "streamCancellation": false,
          "throughput": {
            "p50": 46.5,
            "p75": 28,
            "p90": 21,
            "p95": 17,
            "p99": 9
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
          "cacheHitRate": 0.819069235210553,
          "streamCancellation": false,
          "throughput": {
            "p50": 136,
            "p75": 96,
            "p90": 63,
            "p95": 46,
            "p99": 23.91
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
          "cacheHitRate": 0.31595927678812286,
          "streamCancellation": true,
          "throughput": {
            "p50": 94,
            "p75": 65,
            "p90": 36,
            "p95": 27,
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
          "cacheHitRate": 0.5648987011904548,
          "streamCancellation": true,
          "throughput": {
            "p50": 47,
            "p75": 40,
            "p90": 33,
            "p95": 30,
            "p99": 26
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
          "cacheHitRate": 0.7149422807630359,
          "streamCancellation": true,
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
          "cacheHitRate": 0.622995831523736,
          "streamCancellation": true,
          "throughput": {
            "p50": 83,
            "p75": 63.75,
            "p90": 52,
            "p95": 42.15,
            "p99": 35.23
          }
        },
        {
          "provider": "Alibaba",
          "tag": "alibaba",
          "tier": null,
          "rates": [
            0.176,
            0.0176,
            0.528
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "logs",
          "cacheHitRate": 0.891941159845073,
          "streamCancellation": false,
          "throughput": {
            "p50": 133.5,
            "p75": 95,
            "p90": 57,
            "p95": 39,
            "p99": 15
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
            0.187,
            0.0187,
            0.561
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "logs",
          "cacheHitRate": 0.8696455497833048,
          "streamCancellation": false,
          "throughput": {
            "p50": 115,
            "p75": 76,
            "p90": 51,
            "p95": 42,
            "p99": 23.06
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
          "cacheHitRate": 0.9620253258319111,
          "streamCancellation": false,
          "throughput": {
            "p50": 40.5,
            "p75": 34,
            "p90": 24,
            "p95": 19.1,
            "p99": 10.22
          }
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
          "cacheHitRate": 0.46887843165038484,
          "streamCancellation": true,
          "throughput": {
            "p50": 60,
            "p75": 50,
            "p90": 42,
            "p95": 37,
            "p99": 29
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
          "cacheHitRate": 0.4807594481608549,
          "streamCancellation": true,
          "throughput": {
            "p50": 39,
            "p75": 28,
            "p90": 21,
            "p95": 18,
            "p99": 10.52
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
          "cacheHitRate": 0.7552568543119693,
          "streamCancellation": true,
          "throughput": {
            "p50": 170,
            "p75": 104,
            "p90": 62,
            "p95": 45,
            "p99": 28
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
          "cacheHitRate": 0.7150545414759721,
          "streamCancellation": true,
          "throughput": {
            "p50": 85,
            "p75": 71,
            "p90": 57,
            "p95": 50,
            "p99": 38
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
          "cacheHitRate": 0.6509593115156013,
          "streamCancellation": true,
          "throughput": {
            "p50": 59,
            "p75": 50,
            "p90": 43,
            "p95": 38,
            "p99": 29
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
          "cacheHitRate": 0.5543853201136751,
          "streamCancellation": true,
          "throughput": {
            "p50": 5,
            "p75": 2,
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
          "cacheHitRate": 0.6500320605014324,
          "streamCancellation": true,
          "throughput": {
            "p50": 70,
            "p75": 45,
            "p90": 29,
            "p95": 22,
            "p99": 11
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
          "cacheHitRate": 0.5549272682894778,
          "streamCancellation": true,
          "throughput": {
            "p50": 64,
            "p75": 42,
            "p90": 29,
            "p95": 23,
            "p99": 16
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
          "cacheHitRate": 0.6698734341589339,
          "streamCancellation": true,
          "throughput": {
            "p50": 162,
            "p75": 121,
            "p90": 99,
            "p95": 87,
            "p99": 63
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
          "cacheHitRate": 0.656694652275197,
          "streamCancellation": false,
          "throughput": {
            "p50": 103,
            "p75": 87,
            "p90": 59.3,
            "p95": 50,
            "p99": 35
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
          "cacheHitRate": 0.5466427022924513,
          "streamCancellation": true,
          "throughput": {
            "p50": 60,
            "p75": 45,
            "p90": 31,
            "p95": 25,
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
          "cacheHitRate": 0.4044309977930387,
          "streamCancellation": true,
          "throughput": {
            "p50": 50,
            "p75": 34,
            "p90": 23,
            "p95": 19,
            "p99": 14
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
          "cacheHitRate": 0.7349605511019736,
          "streamCancellation": true,
          "throughput": {
            "p50": 59,
            "p75": 41,
            "p90": 29,
            "p95": 22,
            "p99": 9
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
          "cacheHitRate": 0.46061698889642716,
          "streamCancellation": true,
          "throughput": {
            "p50": 111,
            "p75": 80,
            "p90": 56,
            "p95": 46,
            "p99": 29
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
          "cacheHitRate": 0.40018321645536653,
          "streamCancellation": true,
          "throughput": {
            "p50": 59,
            "p75": 44,
            "p90": 33,
            "p95": 28,
            "p99": 21.45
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
          "cacheHitRate": 0.7779663207190513,
          "streamCancellation": true,
          "throughput": {
            "p50": 117,
            "p75": 77,
            "p90": 49,
            "p95": 40,
            "p99": 24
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
          "cacheHitRate": 0.147156170541999,
          "streamCancellation": false,
          "throughput": {
            "p50": 20,
            "p75": 14,
            "p90": 10,
            "p95": 8,
            "p99": 4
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
          "cacheHitRate": 0.7728592296439292,
          "streamCancellation": true,
          "throughput": {
            "p50": 73,
            "p75": 48,
            "p90": 31,
            "p95": 21.3,
            "p99": 9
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
          "cacheHitRate": 0.7260772754363781,
          "streamCancellation": true,
          "throughput": {
            "p50": 58,
            "p75": 33,
            "p90": 21,
            "p95": 17,
            "p99": 11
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
          "cacheHitRate": 0.9586298454505437,
          "streamCancellation": true,
          "throughput": {
            "p50": 47,
            "p75": 24,
            "p90": 14,
            "p95": 9,
            "p99": 4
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
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "cacheHitRate": 0.7504035390774163,
          "streamCancellation": true,
          "throughput": {
            "p50": 60,
            "p75": 37,
            "p90": 17.4,
            "p95": 11,
            "p99": 4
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
          "cacheHitRate": 0.9418617654774353,
          "streamCancellation": false,
          "throughput": {
            "p50": 33,
            "p75": 26,
            "p90": 19,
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
          "cacheHitRate": 0.25293760742110655,
          "streamCancellation": true,
          "throughput": {
            "p50": 203,
            "p75": 109.25,
            "p90": 53,
            "p95": 38,
            "p99": 7.89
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
          "cacheHitRate": 0.6991254429179374,
          "streamCancellation": false,
          "throughput": {
            "p50": 48,
            "p75": 26,
            "p90": 21,
            "p95": 19,
            "p99": 15.85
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
          "cacheHitRate": 0.9637820387409035,
          "streamCancellation": false,
          "throughput": {
            "p50": 58,
            "p75": 36,
            "p90": 21.6,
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
          "cacheHitRate": 0.9470299251894494,
          "streamCancellation": true,
          "throughput": {
            "p50": 57,
            "p75": 45,
            "p90": 34,
            "p95": 27,
            "p99": 16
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
          "cacheHitRate": 0.9463170964559923,
          "streamCancellation": true,
          "throughput": {
            "p50": 85,
            "p75": 71,
            "p90": 57,
            "p95": 46,
            "p99": 24.53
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
          "cacheHitRate": 0.870007967343242,
          "streamCancellation": false,
          "throughput": {
            "p50": 63,
            "p75": 46,
            "p90": 31,
            "p95": 19,
            "p99": 10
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
          "cacheHitRate": 0.8926978561551078,
          "streamCancellation": false,
          "throughput": {
            "p50": 77,
            "p75": 57,
            "p90": 46,
            "p95": 38,
            "p99": 18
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
          "cacheHitRate": 0.9246689191127687,
          "streamCancellation": true,
          "throughput": {
            "p50": 36,
            "p75": 31,
            "p90": 24,
            "p95": 14,
            "p99": 4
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
          "cacheHitRate": 0.7404623391266534,
          "streamCancellation": true,
          "throughput": {
            "p50": 107,
            "p75": 86,
            "p90": 67,
            "p95": 58,
            "p99": 44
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
          "cacheHitRate": 0.8823326339925646,
          "streamCancellation": true,
          "throughput": {
            "p50": 163,
            "p75": 124,
            "p90": 85,
            "p95": 59,
            "p99": 27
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
          "cacheHitRate": 0.8290534471955336,
          "streamCancellation": true,
          "throughput": {
            "p50": 58,
            "p75": 52,
            "p90": 44,
            "p95": 38,
            "p99": 24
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
          "cacheHitRate": 0.906547470506699,
          "streamCancellation": true,
          "throughput": {
            "p50": 155,
            "p75": 118.5,
            "p90": 82.2,
            "p95": 61.2,
            "p99": 32.64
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
          "cacheHitRate": 0.9059480133165634,
          "streamCancellation": true,
          "throughput": {
            "p50": 51,
            "p75": 40,
            "p90": 26,
            "p95": 21,
            "p99": 12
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
          "cacheHitRate": 0.582981913981285,
          "streamCancellation": true,
          "throughput": {
            "p50": 58,
            "p75": 42,
            "p90": 28,
            "p95": 19.25,
            "p99": 10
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
          "cacheHitRate": 0.7621959379348664,
          "streamCancellation": true,
          "throughput": {
            "p50": 43,
            "p75": 27,
            "p90": 14.5,
            "p95": 10,
            "p99": 4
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
          "cacheHitRate": 0.7733967078907935,
          "streamCancellation": true,
          "throughput": {
            "p50": 217,
            "p75": 160,
            "p90": 111,
            "p95": 70,
            "p99": 50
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
          "cacheHitRate": 0.8026437263032226,
          "streamCancellation": true,
          "throughput": {
            "p50": 78,
            "p75": 63,
            "p90": 50.2,
            "p95": 41,
            "p99": 30.96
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
          "cacheHitRate": 0.817716464250822,
          "streamCancellation": false,
          "throughput": {
            "p50": 67,
            "p75": 62,
            "p90": 57,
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
          "cacheHitRate": 0.8126244256177202,
          "streamCancellation": true,
          "throughput": {
            "p50": 99,
            "p75": 76,
            "p90": 55,
            "p95": 46,
            "p99": 24.2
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
          "cacheHitRate": 0.6575098669863625,
          "streamCancellation": true,
          "throughput": {
            "p50": 90,
            "p75": 83,
            "p90": 76,
            "p95": 70.6,
            "p99": 26.72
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
          "cacheHitRate": 0.6406457727257775,
          "streamCancellation": true,
          "throughput": {
            "p50": 60,
            "p75": 36,
            "p90": 22,
            "p95": 15,
            "p99": 7.48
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
          "cacheHitRate": 0.6309234024615584,
          "streamCancellation": true,
          "throughput": {
            "p50": 53.5,
            "p75": 31.75,
            "p90": 21.5,
            "p95": 14,
            "p99": 7.9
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
          "cacheHitRate": 0.8888813933751325,
          "streamCancellation": false,
          "throughput": {
            "p50": 60,
            "p75": 42,
            "p90": 31,
            "p95": 27,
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
          "cacheHitRate": 0.8419043130979048,
          "streamCancellation": false,
          "throughput": {
            "p50": 58,
            "p75": 45,
            "p90": 31,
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
          "cacheHitRate": 0.5506056929325812,
          "streamCancellation": false,
          "throughput": {
            "p50": 87,
            "p75": 67,
            "p90": 50,
            "p95": 36,
            "p99": 9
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
          "cacheHitRate": 0.6809331017658332,
          "streamCancellation": false,
          "throughput": {
            "p50": 87.5,
            "p75": 54.25,
            "p90": 36.9,
            "p95": 27.45,
            "p99": 18.18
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
          "cacheHitRate": 0.8422736401512387,
          "streamCancellation": true,
          "throughput": {
            "p50": 74.5,
            "p75": 56,
            "p90": 39.5,
            "p95": 31.75,
            "p99": 18.95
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
          "cacheHitRate": 0.8450519089190077,
          "streamCancellation": true,
          "throughput": {
            "p50": 146,
            "p75": 120,
            "p90": 96,
            "p95": 83,
            "p99": 55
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
          "cacheHitRate": 0.6125976420050695,
          "streamCancellation": true,
          "throughput": {
            "p50": 75,
            "p75": 60,
            "p90": 48,
            "p95": 41,
            "p99": 31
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
          "cacheHitRate": 0.5307712850074038,
          "streamCancellation": true,
          "throughput": {
            "p50": 70,
            "p75": 54,
            "p90": 41,
            "p95": 33,
            "p99": 19.95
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
          "cacheHitRate": 0.552804035026668,
          "streamCancellation": true,
          "throughput": {
            "p50": 122.5,
            "p75": 94,
            "p90": 72,
            "p95": 63,
            "p99": 23.83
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
          "cacheHitRate": 0.8422218958515815,
          "streamCancellation": true,
          "throughput": {
            "p50": 138,
            "p75": 110,
            "p90": 86,
            "p95": 73.6,
            "p99": 50.72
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
          "cacheHitRate": 0.9341047367159532,
          "streamCancellation": true,
          "throughput": {
            "p50": 43,
            "p75": 34,
            "p90": 21,
            "p95": 16,
            "p99": 7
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
          "cacheHitRate": 0.7327343231315181,
          "streamCancellation": false,
          "throughput": {
            "p50": 141,
            "p75": 71,
            "p90": 27,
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
          "cacheHitRate": 0.811892259232873,
          "streamCancellation": true,
          "throughput": {
            "p50": 265,
            "p75": 182,
            "p90": 142.5,
            "p95": 127.75,
            "p99": 95.95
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
          "cacheHitRate": 0.7202182690924398,
          "streamCancellation": true,
          "throughput": {
            "p50": 417,
            "p75": 288,
            "p90": 189.7,
            "p95": 157.35,
            "p99": 107.07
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
          "cacheHitRate": 0.8126938354585366,
          "streamCancellation": false,
          "throughput": {
            "p50": 124,
            "p75": 102.25,
            "p90": 60,
            "p95": 49.9,
            "p99": 30.91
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
          "cacheHitRate": 0.289520821599034,
          "streamCancellation": false,
          "throughput": {
            "p50": 43,
            "p75": 28,
            "p90": 22,
            "p95": 16,
            "p99": 4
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
          "cacheHitRate": 0.7392517589252563,
          "streamCancellation": true,
          "throughput": {
            "p50": 38,
            "p75": 31,
            "p90": 26,
            "p95": 23,
            "p99": 17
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
          "cacheHitRate": 0.7620040767279345,
          "streamCancellation": true,
          "throughput": {
            "p50": 92,
            "p75": 50,
            "p90": 30,
            "p95": 22,
            "p99": 10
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
          "cacheHitRate": 0.6841182231535289,
          "streamCancellation": true,
          "throughput": {
            "p50": 63,
            "p75": 53,
            "p90": 45,
            "p95": 41,
            "p99": 29.34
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
          "cacheHitRate": 0.8619140132327879,
          "streamCancellation": true,
          "throughput": {
            "p50": 105.5,
            "p75": 71.25,
            "p90": 57,
            "p95": 43.3,
            "p99": 21.58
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
          "cacheHitRate": 0.6460848750342459,
          "streamCancellation": false,
          "throughput": {
            "p50": 199,
            "p75": 158,
            "p90": 138,
            "p95": 126,
            "p99": 109.32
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
          "cacheHitRate": 0.7351724693813667,
          "streamCancellation": true,
          "throughput": {
            "p50": 429.5,
            "p75": 270,
            "p90": 160,
            "p95": 120,
            "p99": 77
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
          "cacheHitRate": 0.20441981976524445,
          "streamCancellation": false,
          "throughput": {
            "p50": 120,
            "p75": 71.5,
            "p90": 42,
            "p95": 28,
            "p99": 18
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
          "cacheHitRate": 0.024605967852499876,
          "streamCancellation": true,
          "throughput": {
            "p50": 65,
            "p75": 51,
            "p90": 39,
            "p95": 30.25,
            "p99": 22.1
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
          "cacheHitRate": 0.7978949698063444,
          "streamCancellation": false,
          "throughput": {
            "p50": 119,
            "p75": 91,
            "p90": 65,
            "p95": 50,
            "p99": 26.33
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
          "cacheHitRate": 0.7070199374284298,
          "streamCancellation": true,
          "throughput": {
            "p50": 47,
            "p75": 41,
            "p90": 37,
            "p95": 34,
            "p99": 27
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
          "cacheHitRate": 0.3140764182364891,
          "streamCancellation": true,
          "throughput": {
            "p50": 84,
            "p75": 60.25,
            "p90": 36.7,
            "p95": 22.8,
            "p99": 10.29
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
          "cacheHitRate": 0.7905462498464022,
          "streamCancellation": true,
          "throughput": {
            "p50": 208,
            "p75": 144.5,
            "p90": 112,
            "p95": 98.5,
            "p99": 72.5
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
          "cacheHitRate": 0.4510684671608671,
          "streamCancellation": true,
          "throughput": {
            "p50": 39,
            "p75": 34,
            "p90": 30,
            "p95": 29,
            "p99": 24.48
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
          "cacheHitRate": 0.6500968308050256,
          "streamCancellation": false,
          "throughput": {
            "p50": 123,
            "p75": 85,
            "p90": 55.2,
            "p95": 48,
            "p99": 35.04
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
          "cacheHitRate": 0.445737632530308,
          "streamCancellation": true,
          "throughput": {
            "p50": 99,
            "p75": 74,
            "p90": 49.8,
            "p95": 41,
            "p99": 29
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
          "cacheHitRate": 0.09395028315532646,
          "streamCancellation": true,
          "throughput": {
            "p50": 65,
            "p75": 55,
            "p90": 49,
            "p95": 45,
            "p99": 35.7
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
          "cacheHitRate": 0.03741719143022654,
          "streamCancellation": false,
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
          "cacheHitRate": 0.46392988706860006,
          "streamCancellation": false,
          "throughput": {
            "p50": 72,
            "p75": 55.5,
            "p90": 41,
            "p95": 31,
            "p99": 15.74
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
          "cacheHitRate": 0.9381561540596689,
          "streamCancellation": false,
          "throughput": {
            "p50": 224,
            "p75": 159,
            "p90": 113,
            "p95": 77,
            "p99": 39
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
          "cacheHitRate": 0.40208865460484866,
          "streamCancellation": false,
          "throughput": {
            "p50": 224,
            "p75": 131,
            "p90": 84,
            "p95": 71,
            "p99": 48.4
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
          "cacheHitRate": 0,
          "streamCancellation": true,
          "throughput": {
            "p50": 29.5,
            "p75": 23,
            "p90": 13.1,
            "p95": 10.1,
            "p99": 4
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
          "cacheHitRate": 0.2591029581772475,
          "streamCancellation": true,
          "throughput": {
            "p50": 263,
            "p75": 183.25,
            "p90": 106,
            "p95": 90.1,
            "p99": 45.93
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
          "cacheHitRate": 0.48791066522990567,
          "streamCancellation": true,
          "throughput": {
            "p50": 575,
            "p75": 304,
            "p90": 195.8,
            "p95": 158.9,
            "p99": 97.78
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
          "cacheHitRate": 0.8870189951944384,
          "streamCancellation": true,
          "throughput": {
            "p50": 61,
            "p75": 19,
            "p90": 11,
            "p95": 9,
            "p99": 3.57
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
          "cacheHitRate": 0.939298624646267,
          "streamCancellation": true,
          "throughput": {
            "p50": 102,
            "p75": 80,
            "p90": 50,
            "p95": 36,
            "p99": 20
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
          "cacheHitRate": 0.9433966119351352,
          "streamCancellation": true,
          "throughput": {
            "p50": 61,
            "p75": 41,
            "p90": 27,
            "p95": 20,
            "p99": 8.4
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
          "cacheHitRate": 0.9434694988834991,
          "streamCancellation": true,
          "throughput": {
            "p50": 41,
            "p75": 29,
            "p90": 23,
            "p95": 19,
            "p99": 14.6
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
          "cacheHitRate": 0.9430560258700025,
          "streamCancellation": true,
          "throughput": {
            "p50": 120,
            "p75": 45,
            "p90": 30.5,
            "p95": 25,
            "p99": 15.25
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
          "cacheHitRate": 0.7938995823106086,
          "streamCancellation": false,
          "throughput": {
            "p50": 9,
            "p75": 7,
            "p90": 6,
            "p95": 6,
            "p99": 5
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
          "cacheHitRate": 0.9608869610002724,
          "streamCancellation": true,
          "throughput": {
            "p50": 101,
            "p75": 80,
            "p90": 55,
            "p95": 38,
            "p99": 22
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
          "privacy": "private",
          "cacheHitRate": 0,
          "streamCancellation": true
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
          "cacheHitRate": 0.9530323235181812,
          "streamCancellation": true,
          "throughput": {
            "p50": 64.5,
            "p75": 45.75,
            "p90": 37,
            "p95": 31.15,
            "p99": 23.43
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
          "cacheHitRate": 0.9225487950894221,
          "streamCancellation": true,
          "throughput": {
            "p50": 81.5,
            "p75": 50.25,
            "p90": 36.7,
            "p95": 30.85,
            "p99": 22.08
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
          "cacheHitRate": 0.7254872495225542,
          "streamCancellation": true,
          "throughput": {
            "p50": 33,
            "p75": 22,
            "p90": 17,
            "p95": 12.05,
            "p99": 7.01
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
          "cacheHitRate": 0.05812203323000699,
          "streamCancellation": true,
          "throughput": {
            "p50": 29,
            "p75": 25,
            "p90": 21,
            "p95": 18,
            "p99": 13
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
          "cacheHitRate": 0.8583814441662133,
          "streamCancellation": true,
          "throughput": {
            "p50": 29,
            "p75": 20,
            "p90": 18,
            "p95": 16,
            "p99": 14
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
          "cacheHitRate": 0.8052177341414507,
          "streamCancellation": true,
          "throughput": {
            "p50": 24,
            "p75": 6,
            "p90": 5,
            "p95": 4.25,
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
          "cacheHitRate": 0.8544491910978753,
          "streamCancellation": false,
          "throughput": {
            "p50": 75,
            "p75": 59,
            "p90": 26,
            "p95": 19,
            "p99": 12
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
          "cacheHitRate": 0.28453949581114546,
          "streamCancellation": false,
          "throughput": {
            "p50": 224,
            "p75": 173,
            "p90": 121,
            "p95": 88.5,
            "p99": 57.7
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
          "cacheHitRate": 0.8601403648913815,
          "streamCancellation": false,
          "throughput": {
            "p50": 85,
            "p75": 59,
            "p90": 42,
            "p95": 32,
            "p99": 21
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
          "cacheHitRate": 0.38043734179693006,
          "streamCancellation": true,
          "throughput": {
            "p50": 49,
            "p75": 41,
            "p90": 32,
            "p95": 17,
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
          "cacheHitRate": 0.7461117428810753,
          "streamCancellation": true,
          "throughput": {
            "p50": 69,
            "p75": 57,
            "p90": 50,
            "p95": 41,
            "p99": 27.21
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
          "cacheHitRate": 0.7255760260155897,
          "streamCancellation": true,
          "throughput": {
            "p50": 57,
            "p75": 42,
            "p90": 34,
            "p95": 29,
            "p99": 19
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
          "cacheHitRate": 0.6400179174317404,
          "streamCancellation": true,
          "throughput": {
            "p50": 51,
            "p75": 43.75,
            "p90": 32.1,
            "p95": 24,
            "p99": 10.71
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
          "cacheHitRate": 0.8287196448541941,
          "streamCancellation": true,
          "throughput": {
            "p50": 170,
            "p75": 132.5,
            "p90": 98.8,
            "p95": 62.3,
            "p99": 22.86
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
          "cacheHitRate": 0.8615786809215067,
          "streamCancellation": true,
          "throughput": {
            "p50": 34,
            "p75": 25,
            "p90": 18,
            "p95": 15,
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
          "cacheHitRate": 0.9467062035131116,
          "streamCancellation": false,
          "throughput": {
            "p50": 79,
            "p75": 58,
            "p90": 41,
            "p95": 32,
            "p99": 20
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
          "cacheHitRate": 0.7122441852147602,
          "streamCancellation": false,
          "throughput": {
            "p50": 46,
            "p75": 38,
            "p90": 31,
            "p95": 28,
            "p99": 19.96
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
          "cacheHitRate": 0.06042500696216016,
          "streamCancellation": true,
          "throughput": {
            "p50": 88,
            "p75": 60,
            "p90": 42,
            "p95": 34.3,
            "p99": 24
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
          "cacheHitRate": 0.6742936330185239,
          "streamCancellation": true,
          "throughput": {
            "p50": 70,
            "p75": 56.25,
            "p90": 42.5,
            "p95": 31,
            "p99": 10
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
          "cacheHitRate": 0.7002696154046035,
          "streamCancellation": true,
          "throughput": {
            "p50": 67,
            "p75": 53,
            "p90": 30,
            "p95": 21,
            "p99": 15.34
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
          "cacheHitRate": 0.7996251224353703,
          "streamCancellation": true,
          "throughput": {
            "p50": 119,
            "p75": 77,
            "p90": 46,
            "p95": 30,
            "p99": 9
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
          "cacheHitRate": 0.5465103259040692,
          "streamCancellation": false,
          "throughput": {
            "p50": 162.5,
            "p75": 140.5,
            "p90": 115,
            "p95": 96,
            "p99": 69.07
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
          "cacheHitRate": 0.05890080071727341,
          "streamCancellation": false,
          "throughput": {
            "p50": 65,
            "p75": 54,
            "p90": 41,
            "p95": 33,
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
          "cacheHitRate": 0.18083231644079673,
          "streamCancellation": true,
          "throughput": {
            "p50": 76,
            "p75": 59,
            "p90": 46,
            "p95": 40,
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
          "cacheHitRate": 0.22761385445213958,
          "streamCancellation": false,
          "throughput": {
            "p50": 127,
            "p75": 96,
            "p90": 76,
            "p95": 66,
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
          "cacheHitRate": 0.21287599311950056,
          "streamCancellation": true,
          "throughput": {
            "p50": 134,
            "p75": 95,
            "p90": 74,
            "p95": 63,
            "p99": 48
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
          "cacheHitRate": 0,
          "streamCancellation": true,
          "throughput": {
            "p50": 59,
            "p75": 49,
            "p90": 42,
            "p95": 38,
            "p99": 30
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
          "cacheHitRate": 0.16773640461767833,
          "streamCancellation": true,
          "throughput": {
            "p50": 114,
            "p75": 79,
            "p90": 61,
            "p95": 53,
            "p99": 39
          }
        },
        {
          "provider": "PrimeIntellect",
          "tag": "primeintellect/bf16",
          "tier": null,
          "rates": [
            0.091,
            0.046,
            0.328
          ],
          "status": 0,
          "quantization": "bf16",
          "privacy": "private",
          "cacheHitRate": 0.021662342974565523,
          "streamCancellation": false,
          "throughput": {
            "p50": 115,
            "p75": 79,
            "p90": 51,
            "p95": 31,
            "p99": 9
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
          "cacheHitRate": 0.33249926759311293,
          "streamCancellation": true,
          "throughput": {
            "p50": 100,
            "p75": 74,
            "p90": 43,
            "p95": 31,
            "p99": 23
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
          "cacheHitRate": 0.061960924745759524,
          "streamCancellation": true,
          "throughput": {
            "p50": 47,
            "p75": 43,
            "p90": 39,
            "p95": 37,
            "p99": 29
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
          "cacheHitRate": 0.09828097821336385,
          "streamCancellation": true,
          "throughput": {
            "p50": 60,
            "p75": 45,
            "p90": 36,
            "p95": 31,
            "p99": 21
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
          "cacheHitRate": 0.23865111153878057,
          "streamCancellation": true,
          "throughput": {
            "p50": 71,
            "p75": 57,
            "p90": 44,
            "p95": 36,
            "p99": 14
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
          "cacheHitRate": 0.11609230468619074,
          "streamCancellation": false,
          "throughput": {
            "p50": 83,
            "p75": 53.5,
            "p90": 40,
            "p95": 35,
            "p99": 29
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
          "cacheHitRate": 0.5333655589109753,
          "streamCancellation": false,
          "throughput": {
            "p50": 37,
            "p75": 29,
            "p90": 23,
            "p95": 21,
            "p99": 16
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
          "cacheHitRate": 0.20550094280509762,
          "streamCancellation": false,
          "throughput": {
            "p50": 106,
            "p75": 81,
            "p90": 61.6,
            "p95": 50.3,
            "p99": 24.3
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
          "cacheHitRate": 0.6549985148297075,
          "streamCancellation": true,
          "throughput": {
            "p50": 89,
            "p75": 69,
            "p90": 54,
            "p95": 44,
            "p99": 25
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
          "cacheHitRate": 0.7608745527577429,
          "streamCancellation": true,
          "throughput": {
            "p50": 96,
            "p75": 66,
            "p90": 47,
            "p95": 36,
            "p99": 18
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
          "cacheHitRate": 0.7763412395008249,
          "streamCancellation": true,
          "throughput": {
            "p50": 182,
            "p75": 117.5,
            "p90": 87,
            "p95": 74.5,
            "p99": 48.1
          }
        },
        {
          "provider": "Alibaba",
          "tag": "alibaba",
          "tier": null,
          "rates": [
            0.5808,
            0.05808,
            1.7424
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "logs",
          "cacheHitRate": 0.7889667459681003,
          "streamCancellation": false,
          "throughput": {
            "p50": 48,
            "p75": 42,
            "p90": 35,
            "p95": 30,
            "p99": 21.98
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
          "cacheHitRate": 0.7984287780749257,
          "streamCancellation": true,
          "throughput": {
            "p50": 42,
            "p75": 29,
            "p90": 25,
            "p95": 23,
            "p99": 20
          }
        },
        {
          "provider": "Alibaba",
          "tag": "alibaba/us-east-1",
          "tier": null,
          "rates": [
            0.66,
            0.066,
            1.98
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "logs",
          "cacheHitRate": 0.9491764041732271,
          "streamCancellation": false,
          "throughput": {
            "p50": 47,
            "p75": 40.5,
            "p90": 32.4,
            "p95": 20.9,
            "p99": 18.74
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
          "cacheHitRate": 0.7575981451343327,
          "streamCancellation": true,
          "throughput": {
            "p50": 33,
            "p75": 27,
            "p90": 24,
            "p95": 21,
            "p99": 17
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
          "cacheHitRate": 0.8644781166100985,
          "streamCancellation": true,
          "throughput": {
            "p50": 51,
            "p75": 42,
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
          "status": -5,
          "quantization": "fp8",
          "privacy": "private",
          "cacheHitRate": 0.9227284888726409,
          "streamCancellation": true,
          "throughput": {
            "p50": 51,
            "p75": 37,
            "p90": 28,
            "p95": 22.4,
            "p99": 10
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
          "cacheHitRate": 0.9545335844029289,
          "streamCancellation": false,
          "throughput": {
            "p50": 71,
            "p75": 48,
            "p90": 30,
            "p95": 23,
            "p99": 11
          }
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
          "cacheHitRate": 0.9110493087108616,
          "streamCancellation": true,
          "throughput": {
            "p50": 46,
            "p75": 36,
            "p90": 28,
            "p95": 19,
            "p99": 8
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
          "cacheHitRate": 0.8133594909431977,
          "streamCancellation": true,
          "throughput": {
            "p50": 63.5,
            "p75": 56.25,
            "p90": 18.1,
            "p95": 14,
            "p99": 12.57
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
          "cacheHitRate": 0.8458968291845842,
          "streamCancellation": true,
          "throughput": {
            "p50": 76,
            "p75": 50,
            "p90": 30,
            "p95": 20,
            "p99": 9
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
          "cacheHitRate": 0.2810603703574635,
          "streamCancellation": true,
          "throughput": {
            "p50": 64,
            "p75": 55,
            "p90": 46,
            "p95": 40,
            "p99": 35
          }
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
          "status": -2,
          "quantization": "fp8",
          "privacy": "private",
          "cacheHitRate": 0.8431194772605751,
          "streamCancellation": false,
          "throughput": {
            "p50": 71.5,
            "p75": 54,
            "p90": 40,
            "p95": 20.5,
            "p99": 4.15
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
          "cacheHitRate": 0.8735276296024399,
          "streamCancellation": true,
          "throughput": {
            "p50": 33,
            "p75": 29,
            "p90": 20.5,
            "p95": 11.25,
            "p99": 4.05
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
          "cacheHitRate": 0.5505139914542895,
          "streamCancellation": true,
          "throughput": {
            "p50": 69,
            "p75": 53,
            "p90": 42,
            "p95": 36,
            "p99": 21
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
          "cacheHitRate": 0.7016846949001175,
          "streamCancellation": true,
          "throughput": {
            "p50": 123,
            "p75": 110,
            "p90": 91,
            "p95": 73,
            "p99": 41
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
          "cacheHitRate": 0.37259262514488056,
          "streamCancellation": false,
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
          "cacheHitRate": 0.7734604512515835,
          "streamCancellation": true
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
          "status": -5,
          "quantization": "fp8",
          "privacy": "private",
          "cacheHitRate": 0.8037667040515926,
          "streamCancellation": true,
          "throughput": {
            "p50": 53,
            "p75": 35,
            "p90": 7,
            "p95": 3,
            "p99": 2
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
          "cacheHitRate": 0.9399955607457083,
          "streamCancellation": true,
          "throughput": {
            "p50": 76.5,
            "p75": 67,
            "p90": 61.8,
            "p95": 55,
            "p99": 43.38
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
          "cacheHitRate": 0.5924573378400454,
          "streamCancellation": true,
          "throughput": {
            "p50": 24,
            "p75": 18,
            "p90": 12,
            "p95": 10,
            "p99": 4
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
          "cacheHitRate": 0.8888304937021451,
          "streamCancellation": false,
          "throughput": {
            "p50": 32,
            "p75": 25,
            "p90": 19,
            "p95": 15,
            "p99": 9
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
          "cacheHitRate": 0.7645628863596461,
          "streamCancellation": false,
          "throughput": {
            "p50": 153,
            "p75": 115,
            "p90": 82,
            "p95": 62,
            "p99": 32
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
          "cacheHitRate": 0.8173546806631669,
          "streamCancellation": true,
          "throughput": {
            "p50": 57,
            "p75": 47,
            "p90": 38,
            "p95": 33,
            "p99": 25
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
          "cacheHitRate": 0.8492789863666004,
          "streamCancellation": true,
          "throughput": {
            "p50": 42,
            "p75": 37,
            "p90": 31,
            "p95": 27,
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
          "cacheHitRate": 0.87546782650213,
          "streamCancellation": true,
          "throughput": {
            "p50": 156,
            "p75": 114,
            "p90": 78,
            "p95": 54,
            "p99": 15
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
          "cacheHitRate": 0.8334513559319112,
          "streamCancellation": false,
          "throughput": {
            "p50": 38,
            "p75": 33,
            "p90": 29,
            "p95": 26,
            "p99": 18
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
          "cacheHitRate": 0.7487101947492293,
          "streamCancellation": true,
          "throughput": {
            "p50": 51,
            "p75": 38,
            "p90": 28,
            "p95": 22,
            "p99": 12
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
          "cacheHitRate": 0.7406438829370173,
          "streamCancellation": true,
          "throughput": {
            "p50": 64,
            "p75": 49,
            "p90": 41,
            "p95": 36,
            "p99": 29.47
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
          "cacheHitRate": 0.7030256312263171,
          "streamCancellation": true,
          "throughput": {
            "p50": 49,
            "p75": 37,
            "p90": 27,
            "p95": 19,
            "p99": 7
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
          "cacheHitRate": 0.8340060263500638,
          "streamCancellation": false,
          "throughput": {
            "p50": 39,
            "p75": 34,
            "p90": 25,
            "p95": 19.8,
            "p99": 13.76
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
          "cacheHitRate": 0.8082033425072304,
          "streamCancellation": false,
          "throughput": {
            "p50": 38,
            "p75": 34,
            "p90": 27.3,
            "p95": 20.45,
            "p99": 15.63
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
          "cacheHitRate": 0.7328822483972918,
          "streamCancellation": true,
          "throughput": {
            "p50": 39,
            "p75": 29,
            "p90": 19,
            "p95": 11.4,
            "p99": 2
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
          "cacheHitRate": 0.8697702758666254,
          "streamCancellation": true,
          "throughput": {
            "p50": 90,
            "p75": 69,
            "p90": 56.2,
            "p95": 48,
            "p99": 16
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
          "cacheHitRate": 0.810594591895111,
          "streamCancellation": true,
          "throughput": {
            "p50": 40,
            "p75": 30,
            "p90": 22,
            "p95": 19,
            "p99": 12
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
          "cacheHitRate": 0.18618354609989812,
          "streamCancellation": false,
          "throughput": {
            "p50": 49,
            "p75": 42,
            "p90": 36,
            "p95": 32,
            "p99": 20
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
          "cacheHitRate": 0.8766375521836997,
          "streamCancellation": false,
          "throughput": {
            "p50": 252,
            "p75": 101,
            "p90": 61,
            "p95": 49,
            "p99": 28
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
          "privacy": "private",
          "cacheHitRate": 0,
          "streamCancellation": true,
          "throughput": {
            "p50": 153,
            "p75": 85.25,
            "p90": 48.2,
            "p95": 32.1,
            "p99": 18
          }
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
          "cacheHitRate": 0.5964082521401154,
          "streamCancellation": false,
          "throughput": {
            "p50": 91,
            "p75": 54,
            "p90": 30,
            "p95": 24,
            "p99": 17.36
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
          "cacheHitRate": 0.09485022871674847,
          "streamCancellation": true,
          "throughput": {
            "p50": 146,
            "p75": 125,
            "p90": 107,
            "p95": 82.75,
            "p99": 52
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
          "cacheHitRate": 0.07169075122454398,
          "streamCancellation": true,
          "throughput": {
            "p50": 71,
            "p75": 63,
            "p90": 56,
            "p95": 51,
            "p99": 41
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
          "cacheHitRate": 0.5355191813263505,
          "streamCancellation": true,
          "throughput": {
            "p50": 158,
            "p75": 133,
            "p90": 98,
            "p95": 78,
            "p99": 42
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
          "cacheHitRate": 0.6987500152892361,
          "streamCancellation": true,
          "throughput": {
            "p50": 135.5,
            "p75": 98,
            "p90": 65.1,
            "p95": 43.55,
            "p99": 15.71
          }
        },
        {
          "provider": "PrimeIntellect",
          "tag": "primeintellect/fp8",
          "tier": null,
          "rates": [
            0.12,
            0.108,
            0.9
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "cacheHitRate": 0.7791235649876753,
          "streamCancellation": false,
          "throughput": {
            "p50": 233,
            "p75": 158,
            "p90": 112,
            "p95": 86.7,
            "p99": 50.94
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
          "cacheHitRate": 0.4400634125242709,
          "streamCancellation": true,
          "throughput": {
            "p50": 167.5,
            "p75": 141.75,
            "p90": 105,
            "p95": 85.45,
            "p99": 63.26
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
          "cacheHitRate": 0.8021467322467515,
          "streamCancellation": false,
          "throughput": {
            "p50": 110.5,
            "p75": 70.25,
            "p90": 44.2,
            "p95": 37.05,
            "p99": 24.05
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
          "cacheHitRate": 0,
          "streamCancellation": false,
          "throughput": {
            "p50": 37.5,
            "p75": 33,
            "p90": 28,
            "p95": 22.55,
            "p99": 18.06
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
          "cacheHitRate": 0.19658204356287318,
          "streamCancellation": false,
          "throughput": {
            "p50": 95,
            "p75": 57,
            "p90": 33,
            "p95": 21,
            "p99": 9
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
          "cacheHitRate": 0.5878994230874622,
          "streamCancellation": true,
          "throughput": {
            "p50": 61,
            "p75": 47,
            "p90": 36,
            "p95": 29,
            "p99": 17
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
          "cacheHitRate": 0.39655522268562615,
          "streamCancellation": true,
          "throughput": {
            "p50": 39,
            "p75": 29,
            "p90": 22,
            "p95": 18,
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
          "cacheHitRate": 0.5321990555537847,
          "streamCancellation": true,
          "throughput": {
            "p50": 23,
            "p75": 20,
            "p90": 17,
            "p95": 15,
            "p99": 8.27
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
          "cacheHitRate": 0.2581108783962933,
          "streamCancellation": false,
          "throughput": {
            "p50": 85,
            "p75": 64,
            "p90": 49,
            "p95": 40,
            "p99": 22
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
          "cacheHitRate": 0.4620069826461765,
          "streamCancellation": true,
          "throughput": {
            "p50": 48,
            "p75": 38,
            "p90": 30,
            "p95": 26,
            "p99": 16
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
          "cacheHitRate": 0.2632948502283592,
          "streamCancellation": true,
          "throughput": {
            "p50": 35,
            "p75": 23,
            "p90": 15,
            "p95": 11,
            "p99": 6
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
          "cacheHitRate": 0.14414727598129695,
          "streamCancellation": true,
          "throughput": {
            "p50": 65,
            "p75": 38,
            "p90": 22,
            "p95": 15,
            "p99": 8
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
          "cacheHitRate": 0.3153064905799593,
          "streamCancellation": true,
          "throughput": {
            "p50": 45,
            "p75": 35,
            "p90": 27,
            "p95": 22,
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
          "cacheHitRate": 0,
          "streamCancellation": true,
          "throughput": {
            "p50": 30,
            "p75": 23,
            "p90": 19.5,
            "p95": 16,
            "p99": 9.75
          }
        },
        {
          "provider": "PrimeIntellect",
          "tag": "primeintellect/fp8",
          "tier": null,
          "rates": [
            0.164,
            0.082,
            0.274
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "cacheHitRate": 0.3517879153447778,
          "streamCancellation": false,
          "throughput": {
            "p50": 21,
            "p75": 11,
            "p90": 7,
            "p95": 5,
            "p99": 3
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
          "cacheHitRate": 0,
          "streamCancellation": true,
          "throughput": {
            "p50": 24,
            "p75": 19,
            "p90": 14,
            "p95": 12,
            "p99": 8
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
          "cacheHitRate": 0,
          "streamCancellation": true,
          "throughput": {
            "p50": 27,
            "p75": 21,
            "p90": 16,
            "p95": 13,
            "p99": 8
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
          "cacheHitRate": 0.29077089330305284,
          "streamCancellation": true,
          "throughput": {
            "p50": 125,
            "p75": 98,
            "p90": 75,
            "p95": 62,
            "p99": 39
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
          "status": -2,
          "quantization": "unknown",
          "privacy": "private",
          "cacheHitRate": 0,
          "streamCancellation": false,
          "throughput": {
            "p50": 163,
            "p75": 110.5,
            "p90": 69,
            "p95": 49,
            "p99": 30.18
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
          "cacheHitRate": 0.5634236122261894,
          "streamCancellation": true,
          "throughput": {
            "p50": 213,
            "p75": 182,
            "p90": 146,
            "p95": 119,
            "p99": 79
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
          "cacheHitRate": 0.14630431298086155,
          "streamCancellation": false,
          "throughput": {
            "p50": 47,
            "p75": 41,
            "p90": 36,
            "p95": 34,
            "p99": 25.41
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
          "cacheHitRate": 0.5842079960178888,
          "streamCancellation": false,
          "throughput": {
            "p50": 133,
            "p75": 103,
            "p90": 69.9,
            "p95": 48.95,
            "p99": 34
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
          "cacheHitRate": 0.9639085143131942,
          "streamCancellation": false,
          "throughput": {
            "p50": 90,
            "p75": 72,
            "p90": 58,
            "p95": 50,
            "p99": 36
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
          "cacheHitRate": 0.9448330859025422,
          "streamCancellation": true,
          "throughput": {
            "p50": 74,
            "p75": 52,
            "p90": 36,
            "p95": 27,
            "p99": 18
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
          "cacheHitRate": 0.9619733642026269,
          "streamCancellation": false,
          "throughput": {
            "p50": 109,
            "p75": 89,
            "p90": 74,
            "p95": 66,
            "p99": 49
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
          "cacheHitRate": 0.8908453857798958,
          "streamCancellation": true,
          "throughput": {
            "p50": 165,
            "p75": 138,
            "p90": 117,
            "p95": 103,
            "p99": 57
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
          "cacheHitRate": 0.5111641678922265,
          "streamCancellation": false,
          "throughput": {
            "p50": 106,
            "p75": 88,
            "p90": 74,
            "p95": 67,
            "p99": 50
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
          "cacheHitRate": 0.6066304819027019,
          "streamCancellation": true,
          "throughput": {
            "p50": 150,
            "p75": 117,
            "p90": 94,
            "p95": 81,
            "p99": 52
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
          "cacheHitRate": 0.932571734110187,
          "streamCancellation": true,
          "throughput": {
            "p50": 66,
            "p75": 31,
            "p90": 19,
            "p95": 15,
            "p99": 10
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
          "cacheHitRate": 0.5439656198339957,
          "streamCancellation": false,
          "throughput": {
            "p50": 34.5,
            "p75": 24,
            "p90": 14,
            "p95": 11,
            "p99": 6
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
          "cacheHitRate": 0.9137033369194395,
          "streamCancellation": false,
          "throughput": {
            "p50": 193,
            "p75": 139,
            "p90": 98,
            "p95": 71,
            "p99": 21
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
          "cacheHitRate": 0.9205543731006336,
          "streamCancellation": false,
          "throughput": {
            "p50": 124,
            "p75": 52,
            "p90": 9,
            "p95": 5,
            "p99": 3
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
          "cacheHitRate": 0.9292704133911937,
          "streamCancellation": true,
          "throughput": {
            "p50": 139,
            "p75": 91,
            "p90": 67,
            "p95": 57,
            "p99": 40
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
          "cacheHitRate": 0.5461184527849021,
          "streamCancellation": true,
          "throughput": {
            "p50": 104,
            "p75": 63,
            "p90": 46,
            "p95": 41,
            "p99": 26.4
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
          "cacheHitRate": 0.8797639723131139,
          "streamCancellation": false,
          "throughput": {
            "p50": 215,
            "p75": 103,
            "p90": 61,
            "p95": 48,
            "p99": 31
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
          "cacheHitRate": 0.8441270034933918,
          "streamCancellation": true,
          "throughput": {
            "p50": 24,
            "p75": 16,
            "p90": 6,
            "p95": 4,
            "p99": 2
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
          "cacheHitRate": 0.8168371604895288,
          "streamCancellation": true,
          "throughput": {
            "p50": 170,
            "p75": 123,
            "p90": 88,
            "p95": 72,
            "p99": 36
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
          "cacheHitRate": 0.8366533517858251,
          "streamCancellation": true,
          "throughput": {
            "p50": 38,
            "p75": 28,
            "p90": 17,
            "p95": 11,
            "p99": 4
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
          "cacheHitRate": 0.776167932828079,
          "streamCancellation": true,
          "throughput": {
            "p50": 34,
            "p75": 18,
            "p90": 9,
            "p95": 5,
            "p99": 3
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
          "cacheHitRate": 0.7849863381348806,
          "streamCancellation": true,
          "throughput": {
            "p50": 87,
            "p75": 43,
            "p90": 20,
            "p95": 14,
            "p99": 9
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
          "cacheHitRate": 0.8716459123246836,
          "streamCancellation": true,
          "throughput": {
            "p50": 77,
            "p75": 38,
            "p90": 24,
            "p95": 18,
            "p99": 5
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
          "cacheHitRate": 0.524713543643742,
          "streamCancellation": true,
          "throughput": {
            "p50": 48,
            "p75": 40,
            "p90": 33,
            "p95": 27,
            "p99": 13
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
          "cacheHitRate": 0,
          "streamCancellation": true,
          "throughput": {
            "p50": 38,
            "p75": 29,
            "p90": 15.2,
            "p95": 10,
            "p99": 8.82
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
          "cacheHitRate": 0,
          "streamCancellation": true,
          "throughput": {
            "p50": 29,
            "p75": 15,
            "p90": 10,
            "p95": 9,
            "p99": 8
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
          "cacheHitRate": 0.37870833715649366,
          "streamCancellation": false,
          "throughput": {
            "p50": 39,
            "p75": 34,
            "p90": 29,
            "p95": 24,
            "p99": 10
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
          "status": -2,
          "quantization": "fp8",
          "privacy": "private",
          "cacheHitRate": 0.10636358776997683,
          "streamCancellation": true,
          "throughput": {
            "p50": 31,
            "p75": 25,
            "p90": 20,
            "p95": 14.4,
            "p99": 7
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
          "cacheHitRate": 0.7956919741528589,
          "streamCancellation": false,
          "throughput": {
            "p50": 108,
            "p75": 85,
            "p90": 67,
            "p95": 54.2,
            "p99": 33.64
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
          "cacheHitRate": 0.3509416095482772,
          "streamCancellation": true,
          "throughput": {
            "p50": 45,
            "p75": 38,
            "p90": 31,
            "p95": 21.55,
            "p99": 12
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
          "cacheHitRate": 0.8852361768369508,
          "streamCancellation": true,
          "throughput": {
            "p50": 22,
            "p75": 18,
            "p90": 16,
            "p95": 15,
            "p99": 13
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
          "cacheHitRate": 0.18205876896204426,
          "streamCancellation": true,
          "throughput": {
            "p50": 94,
            "p75": 71,
            "p90": 56,
            "p95": 51,
            "p99": 41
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
          "cacheHitRate": 0.28010208341421244,
          "streamCancellation": true,
          "throughput": {
            "p50": 91,
            "p75": 83,
            "p90": 73,
            "p95": 67,
            "p99": 54.91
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
          "cacheHitRate": 0.4160814498875206,
          "streamCancellation": true,
          "throughput": {
            "p50": 17,
            "p75": 13.75,
            "p90": 11,
            "p95": 10,
            "p99": 8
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
          "cacheHitRate": 0.45153394900724264,
          "streamCancellation": true,
          "throughput": {
            "p50": 200,
            "p75": 160,
            "p90": 131,
            "p95": 116,
            "p99": 90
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
          "cacheHitRate": 0.4602651470589642,
          "streamCancellation": true,
          "throughput": {
            "p50": 61,
            "p75": 55,
            "p90": 48,
            "p95": 41,
            "p99": 33.19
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
          "cacheHitRate": 0.15807201364445758,
          "streamCancellation": true,
          "throughput": {
            "p50": 72,
            "p75": 51.75,
            "p90": 38.3,
            "p95": 31.45,
            "p99": 20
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
          "cacheHitRate": 0.486795643497933,
          "streamCancellation": false,
          "throughput": {
            "p50": 217,
            "p75": 188,
            "p90": 153,
            "p95": 134,
            "p99": 82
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
          "cacheHitRate": 0.5496267021475008,
          "streamCancellation": true,
          "throughput": {
            "p50": 197,
            "p75": 170,
            "p90": 147,
            "p95": 133,
            "p99": 106.22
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
          "cacheHitRate": 0.43177480016719655,
          "streamCancellation": true,
          "throughput": {
            "p50": 192,
            "p75": 167,
            "p90": 145,
            "p95": 129.05,
            "p99": 104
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
          "cacheHitRate": 0.5590899977035674,
          "streamCancellation": true,
          "throughput": {
            "p50": 163,
            "p75": 130,
            "p90": 107,
            "p95": 91.6,
            "p99": 78.76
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
          "cacheHitRate": 0,
          "streamCancellation": false,
          "throughput": {
            "p50": 279,
            "p75": 160,
            "p90": 76.8,
            "p95": 54.6,
            "p99": 16.34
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
          "streamCancellation": true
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
          "cacheHitRate": 0,
          "streamCancellation": false,
          "throughput": {
            "p50": 169,
            "p75": 137,
            "p90": 113,
            "p95": 98,
            "p99": 63.48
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
          "cacheHitRate": 0.7249184453313589,
          "streamCancellation": false,
          "throughput": {
            "p50": 195,
            "p75": 133,
            "p90": 94,
            "p95": 81.45,
            "p99": 51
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
          "cacheHitRate": 0,
          "streamCancellation": false,
          "throughput": {
            "p50": 300,
            "p75": 236.5,
            "p90": 181,
            "p95": 154,
            "p99": 105.9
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
          "cacheHitRate": 0,
          "streamCancellation": false,
          "throughput": {
            "p50": 72,
            "p75": 53,
            "p90": 40,
            "p95": 35,
            "p99": 26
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
          "cacheHitRate": 0.5223545209657243,
          "streamCancellation": true,
          "throughput": {
            "p50": 129,
            "p75": 113,
            "p90": 101,
            "p95": 94.1,
            "p99": 72.28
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
          "cacheHitRate": 0.3430958810968879,
          "streamCancellation": false,
          "throughput": {
            "p50": 333,
            "p75": 261,
            "p90": 181,
            "p95": 133,
            "p99": 64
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
          "cacheHitRate": 0.3852781488632491,
          "streamCancellation": true,
          "throughput": {
            "p50": 224,
            "p75": 192,
            "p90": 161.6,
            "p95": 141.8,
            "p99": 106.76
          }
        },
        {
          "provider": "PrimeIntellect",
          "tag": "primeintellect/fp4",
          "tier": null,
          "rates": [
            0.341,
            0.307,
            0.731
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "cacheHitRate": 0.5987525261436542,
          "streamCancellation": false,
          "throughput": {
            "p50": 126.5,
            "p75": 92.25,
            "p90": 34.1,
            "p95": 24.65,
            "p99": 15.76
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
          "cacheHitRate": 0.6094931600759248,
          "streamCancellation": true,
          "throughput": {
            "p50": 584,
            "p75": 346.75,
            "p90": 200,
            "p95": 158,
            "p99": 119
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
          "status": -5,
          "quantization": "fp8",
          "privacy": "logs",
          "cacheHitRate": 0.6219203512724778,
          "streamCancellation": false,
          "throughput": {
            "p50": 15,
            "p75": 12,
            "p90": 8,
            "p95": 6,
            "p99": 3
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
          "cacheHitRate": 0.6057499447019887,
          "streamCancellation": true,
          "throughput": {
            "p50": 19,
            "p75": 16,
            "p90": 13,
            "p95": 11,
            "p99": 8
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
          "cacheHitRate": 0.7350864668702506,
          "streamCancellation": true,
          "throughput": {
            "p50": 20,
            "p75": 16,
            "p90": 13,
            "p95": 11,
            "p99": 8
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
          "cacheHitRate": 0.6498578062360431,
          "streamCancellation": true,
          "throughput": {
            "p50": 30,
            "p75": 26,
            "p90": 22,
            "p95": 20,
            "p99": 16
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
          "cacheHitRate": 0.5490003706748223,
          "streamCancellation": true,
          "throughput": {
            "p50": 43,
            "p75": 29,
            "p90": 19,
            "p95": 13,
            "p99": 6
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
          "cacheHitRate": 0.6134695271875883,
          "streamCancellation": false,
          "throughput": {
            "p50": 52,
            "p75": 38,
            "p90": 27,
            "p95": 21,
            "p99": 13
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
          "cacheHitRate": 0.7788494712675385,
          "streamCancellation": true,
          "throughput": {
            "p50": 87,
            "p75": 64,
            "p90": 43,
            "p95": 34,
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
          "cacheHitRate": 0.22953622701882753,
          "streamCancellation": false,
          "throughput": {
            "p50": 71,
            "p75": 54,
            "p90": 35,
            "p95": 25,
            "p99": 11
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
          "cacheHitRate": 0.3424942804767784,
          "streamCancellation": true,
          "throughput": {
            "p50": 69,
            "p75": 56,
            "p90": 44,
            "p95": 39,
            "p99": 31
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
          "privacy": "private",
          "cacheHitRate": 0.23543718837407274,
          "streamCancellation": true,
          "throughput": {
            "p50": 75,
            "p75": 53,
            "p90": 42.4,
            "p95": 33.6,
            "p99": 30
          }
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
          "cacheHitRate": 0.1520106939728371,
          "streamCancellation": true,
          "throughput": {
            "p50": 62,
            "p75": 56,
            "p90": 52,
            "p95": 49,
            "p99": 44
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
          "cacheHitRate": 0.4379521928045331,
          "streamCancellation": true,
          "throughput": {
            "p50": 73,
            "p75": 57,
            "p90": 42,
            "p95": 34,
            "p99": 19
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
          "cacheHitRate": 0.4863658210296313,
          "streamCancellation": true,
          "throughput": {
            "p50": 19,
            "p75": 12,
            "p90": 9,
            "p95": 8,
            "p99": 6.48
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
          "cacheHitRate": 0,
          "streamCancellation": false,
          "throughput": {
            "p50": 51.5,
            "p75": 28,
            "p90": 25,
            "p95": 23,
            "p99": 18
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
          "cacheHitRate": 0,
          "streamCancellation": false,
          "throughput": {
            "p50": 149,
            "p75": 106,
            "p90": 71.1,
            "p95": 53,
            "p99": 28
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
          "cacheHitRate": 0,
          "streamCancellation": false,
          "throughput": {
            "p50": 395.5,
            "p75": 356.25,
            "p90": 295.6,
            "p95": 252.65,
            "p99": 83.93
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
          "cacheHitRate": 0.3209719939971211,
          "streamCancellation": false,
          "throughput": {
            "p50": 420,
            "p75": 253.75,
            "p90": 156,
            "p95": 120,
            "p99": 67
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
          "cacheHitRate": 0.42698137266168773,
          "streamCancellation": false,
          "throughput": {
            "p50": 210,
            "p75": 162,
            "p90": 132.5,
            "p95": 118.25,
            "p99": 85.45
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
          "cacheHitRate": 0.04935025947429111,
          "streamCancellation": false,
          "throughput": {
            "p50": 20,
            "p75": 14,
            "p90": 8,
            "p95": 6.4,
            "p99": 4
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
          "cacheHitRate": 0.3534446224138843,
          "streamCancellation": true,
          "throughput": {
            "p50": 155,
            "p75": 116,
            "p90": 80,
            "p95": 69,
            "p99": 50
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
          "cacheHitRate": 0.46997290332226993,
          "streamCancellation": false,
          "throughput": {
            "p50": 63,
            "p75": 45,
            "p90": 33.6,
            "p95": 26.5,
            "p99": 18.96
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
          "cacheHitRate": 0.7536531500863253,
          "streamCancellation": true,
          "throughput": {
            "p50": 299,
            "p75": 193.75,
            "p90": 100,
            "p95": 85.35,
            "p99": 48.69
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
          "cacheHitRate": 0.7901106100089212,
          "streamCancellation": false,
          "throughput": {
            "p50": 196,
            "p75": 133,
            "p90": 87,
            "p95": 66,
            "p99": 29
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
          "cacheHitRate": 0.4752019093710701,
          "streamCancellation": true,
          "throughput": {
            "p50": 297,
            "p75": 210,
            "p90": 125,
            "p95": 86.2,
            "p99": 45.56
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
          "cacheHitRate": 0.5800092491321932,
          "streamCancellation": true,
          "throughput": {
            "p50": 131,
            "p75": 110,
            "p90": 72,
            "p95": 49.15,
            "p99": 25.26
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
          "cacheHitRate": 0.6897062361474495,
          "streamCancellation": true,
          "throughput": {
            "p50": 127,
            "p75": 98,
            "p90": 69,
            "p95": 52,
            "p99": 26.92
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
          "cacheHitRate": 0.8064696452688709,
          "streamCancellation": true,
          "throughput": {
            "p50": 446,
            "p75": 355.75,
            "p90": 262.5,
            "p95": 160.75,
            "p99": 45.25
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
          "cacheHitRate": 0.5369801326430922,
          "streamCancellation": false,
          "throughput": {
            "p50": 289,
            "p75": 185,
            "p90": 118,
            "p95": 89,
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
          "cacheHitRate": 0.7161148124532452,
          "streamCancellation": true,
          "throughput": {
            "p50": 158.5,
            "p75": 123.25,
            "p90": 80,
            "p95": 65.75,
            "p99": 45.75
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
          "cacheHitRate": 0.497860501802212,
          "streamCancellation": false,
          "throughput": {
            "p50": 98,
            "p75": 82,
            "p90": 67,
            "p95": 55,
            "p99": 40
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
          "cacheHitRate": 0.40950868353301656,
          "streamCancellation": true,
          "throughput": {
            "p50": 119,
            "p75": 89,
            "p90": 65,
            "p95": 53,
            "p99": 38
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
          "cacheHitRate": 0.964984807557844,
          "streamCancellation": false,
          "throughput": {
            "p50": 74,
            "p75": 53,
            "p90": 33,
            "p95": 22,
            "p99": 9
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
          "cacheHitRate": 0.9507571405882371,
          "streamCancellation": false,
          "throughput": {
            "p50": 73,
            "p75": 51,
            "p90": 35,
            "p95": 22,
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
          "cacheHitRate": 0.5318898630486858,
          "streamCancellation": true,
          "throughput": {
            "p50": 40,
            "p75": 32,
            "p90": 24,
            "p95": 20,
            "p99": 14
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
          "cacheHitRate": 0.5718073971244287,
          "streamCancellation": true,
          "throughput": {
            "p50": 40,
            "p75": 35,
            "p90": 29,
            "p95": 24.6,
            "p99": 20.04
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
          "cacheHitRate": 0.1824717420226256,
          "streamCancellation": true,
          "throughput": {
            "p50": 47,
            "p75": 36,
            "p90": 29,
            "p95": 27,
            "p99": 20.7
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
          "cacheHitRate": 0.5366931224444226,
          "streamCancellation": true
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
          "cacheHitRate": 0.6048425062060309,
          "streamCancellation": false,
          "throughput": {
            "p50": 59,
            "p75": 46,
            "p90": 36,
            "p95": 28,
            "p99": 13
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
          "cacheHitRate": 0.5719236730720663,
          "streamCancellation": true,
          "throughput": {
            "p50": 91,
            "p75": 65,
            "p90": 48,
            "p95": 39,
            "p99": 26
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
          "cacheHitRate": 0.4853173354199122,
          "streamCancellation": true,
          "throughput": {
            "p50": 55,
            "p75": 45,
            "p90": 38,
            "p95": 32.5,
            "p99": 23.7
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
          "cacheHitRate": 0.7530616748888646,
          "streamCancellation": true,
          "throughput": {
            "p50": 41,
            "p75": 19.25,
            "p90": 16,
            "p95": 15,
            "p99": 12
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
          "cacheHitRate": 0.4846491357178033,
          "streamCancellation": true,
          "throughput": {
            "p50": 39,
            "p75": 26,
            "p90": 19,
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
          "cacheHitRate": 0.48003492394668673,
          "streamCancellation": true,
          "throughput": {
            "p50": 36,
            "p75": 25,
            "p90": 17.4,
            "p95": 11.2,
            "p99": 7.26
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
          "cacheHitRate": 0.553649930184135,
          "streamCancellation": false,
          "throughput": {
            "p50": 22,
            "p75": 19,
            "p90": 17,
            "p95": 16,
            "p99": 8.62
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
          "cacheHitRate": 0.7344151483893133,
          "streamCancellation": true,
          "throughput": {
            "p50": 29,
            "p75": 24,
            "p90": 19,
            "p95": 16,
            "p99": 11.72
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
          "cacheHitRate": 0.6335853647432235,
          "streamCancellation": true,
          "throughput": {
            "p50": 58,
            "p75": 42.25,
            "p90": 28.8,
            "p95": 20.9,
            "p99": 15.29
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
          "cacheHitRate": 0.5490365563547789,
          "streamCancellation": true,
          "throughput": {
            "p50": 199,
            "p75": 134,
            "p90": 74,
            "p95": 49,
            "p99": 22.58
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
          "privacy": "private",
          "cacheHitRate": 0.6975450021427151,
          "streamCancellation": true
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
          "cacheHitRate": 0.8733517378695816,
          "streamCancellation": true,
          "throughput": {
            "p50": 24,
            "p75": 12.25,
            "p90": 6,
            "p95": 5,
            "p99": 3.37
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
          "status": -2,
          "quantization": "fp8",
          "privacy": "private",
          "cacheHitRate": 0.8431762132829673,
          "streamCancellation": true,
          "throughput": {
            "p50": 10,
            "p75": 3,
            "p90": 1,
            "p95": 1,
            "p99": 1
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
          "cacheHitRate": 0.8224998949519944,
          "streamCancellation": true,
          "throughput": {
            "p50": 108,
            "p75": 84.75,
            "p90": 68,
            "p95": 61,
            "p99": 44.35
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
          "cacheHitRate": 0.7995064170449231,
          "streamCancellation": false,
          "throughput": {
            "p50": 59,
            "p75": 47,
            "p90": 36,
            "p95": 29,
            "p99": 14.97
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
          "cacheHitRate": 0.8841377124929767,
          "streamCancellation": true,
          "throughput": {
            "p50": 80,
            "p75": 61.5,
            "p90": 32,
            "p95": 15.5,
            "p99": 10.5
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
          "cacheHitRate": 0.8867908309134155,
          "streamCancellation": false,
          "throughput": {
            "p50": 23,
            "p75": 20,
            "p90": 17,
            "p95": 15,
            "p99": 4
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
          "cacheHitRate": 0.8763942259203572,
          "streamCancellation": false,
          "throughput": {
            "p50": 84,
            "p75": 76,
            "p90": 64.6,
            "p95": 53.3,
            "p99": 33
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
          "cacheHitRate": 0.8185573072165452,
          "streamCancellation": true,
          "throughput": {
            "p50": 86,
            "p75": 74,
            "p90": 51.2,
            "p95": 42.6,
            "p99": 23.86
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
          "cacheHitRate": 0.8416469363880329,
          "streamCancellation": true,
          "throughput": {
            "p50": 146,
            "p75": 93,
            "p90": 40,
            "p95": 27,
            "p99": 15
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
          "cacheHitRate": 0.47145072376269287,
          "streamCancellation": true,
          "throughput": {
            "p50": 30,
            "p75": 18,
            "p90": 10,
            "p95": 8,
            "p99": 6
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
          "cacheHitRate": 0.640866359332015,
          "streamCancellation": false,
          "throughput": {
            "p50": 18,
            "p75": 16,
            "p90": 14,
            "p95": 12,
            "p99": 10.19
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
          "cacheHitRate": 0.661288607356265,
          "streamCancellation": true,
          "throughput": {
            "p50": 74,
            "p75": 62,
            "p90": 52,
            "p95": 46,
            "p99": 31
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
          "cacheHitRate": 0.9219093055508951,
          "streamCancellation": true,
          "throughput": {
            "p50": 205,
            "p75": 142.5,
            "p90": 65,
            "p95": 14.9,
            "p99": 11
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
          "cacheHitRate": 0.9460765147250868,
          "streamCancellation": true,
          "throughput": {
            "p50": 92,
            "p75": 56,
            "p90": 37,
            "p95": 31,
            "p99": 23.35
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
          "cacheHitRate": 0.7789159508319322,
          "streamCancellation": false,
          "throughput": {
            "p50": 131,
            "p75": 95,
            "p90": 63,
            "p95": 49,
            "p99": 25.91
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
          "cacheHitRate": 0.624715928425306,
          "streamCancellation": true,
          "throughput": {
            "p50": 188,
            "p75": 150,
            "p90": 110,
            "p95": 90,
            "p99": 55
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
          "cacheHitRate": 0.8706060478393689,
          "streamCancellation": true,
          "throughput": {
            "p50": 360,
            "p75": 229.5,
            "p90": 182,
            "p95": 128.7,
            "p99": 51.66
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
          "cacheHitRate": 0,
          "streamCancellation": true,
          "throughput": {
            "p50": 20,
            "p75": 14.25,
            "p90": 10,
            "p95": 9,
            "p99": 7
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
          "cacheHitRate": 0,
          "streamCancellation": true,
          "throughput": {
            "p50": 17,
            "p75": 13,
            "p90": 11,
            "p95": 8,
            "p99": 4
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
          "cacheHitRate": 0,
          "streamCancellation": true,
          "throughput": {
            "p50": 16,
            "p75": 13,
            "p90": 10.3,
            "p95": 7,
            "p99": 3.83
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
          "cacheHitRate": 0.5332697984183632,
          "streamCancellation": true,
          "throughput": {
            "p50": 36,
            "p75": 30,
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
          "cacheHitRate": 0.39825582318701985,
          "streamCancellation": true,
          "throughput": {
            "p50": 27,
            "p75": 16,
            "p90": 13,
            "p95": 11,
            "p99": 8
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
          "cacheHitRate": 0.8790912532631519,
          "streamCancellation": false,
          "throughput": {
            "p50": 83,
            "p75": 65,
            "p90": 45,
            "p95": 34,
            "p99": 27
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
          "privacy": "private",
          "cacheHitRate": 0.21929712460063897,
          "streamCancellation": true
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
          "cacheHitRate": 0,
          "streamCancellation": false,
          "throughput": {
            "p50": 54,
            "p75": 53,
            "p90": 51,
            "p95": 50,
            "p99": 48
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
          "cacheHitRate": 0.4865616816062898,
          "streamCancellation": true,
          "throughput": {
            "p50": 53,
            "p75": 48,
            "p90": 44,
            "p95": 41,
            "p99": 30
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
          "cacheHitRate": 0.25367224696960605,
          "streamCancellation": true,
          "throughput": {
            "p50": 87,
            "p75": 80,
            "p90": 67,
            "p95": 57,
            "p99": 41.71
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
          "cacheHitRate": 0.03425652939944345,
          "streamCancellation": true,
          "throughput": {
            "p50": 36,
            "p75": 26,
            "p90": 17,
            "p95": 14.55,
            "p99": 4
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
          "cacheHitRate": 0.3208505804692005,
          "streamCancellation": true,
          "throughput": {
            "p50": 52,
            "p75": 46.75,
            "p90": 40,
            "p95": 36,
            "p99": 28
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
          "cacheHitRate": 0.38790432337891173,
          "streamCancellation": true,
          "throughput": {
            "p50": 45,
            "p75": 34,
            "p90": 28,
            "p95": 26,
            "p99": 20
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
          "cacheHitRate": 0.9363295018196988,
          "streamCancellation": false,
          "throughput": {
            "p50": 71,
            "p75": 55.5,
            "p90": 40,
            "p95": 37,
            "p99": 31.5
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
          "cacheHitRate": 0.9069869240554354,
          "streamCancellation": false,
          "throughput": {
            "p50": 32,
            "p75": 26,
            "p90": 20,
            "p95": 17,
            "p99": 11.51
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
          "cacheHitRate": 0.9431762758579341,
          "streamCancellation": true,
          "throughput": {
            "p50": 53,
            "p75": 37,
            "p90": 25,
            "p95": 22,
            "p99": 11.33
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
          "privacy": "private",
          "cacheHitRate": 0.018739693938880243,
          "streamCancellation": false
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
          "privacy": "private",
          "cacheHitRate": 0,
          "streamCancellation": true,
          "throughput": {
            "p50": 25,
            "p75": 15,
            "p90": 13,
            "p95": 10.9,
            "p99": 10
          }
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
          "cacheHitRate": 0.5848703188759985,
          "streamCancellation": false,
          "throughput": {
            "p50": 62.5,
            "p75": 42.75,
            "p90": 32.9,
            "p95": 23.9,
            "p99": 20.79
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
          "cacheHitRate": 0.5862482540204158,
          "streamCancellation": false,
          "throughput": {
            "p50": 193,
            "p75": 131,
            "p90": 85,
            "p95": 59,
            "p99": 30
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
          "cacheHitRate": 0.008400008487600247,
          "streamCancellation": false,
          "throughput": {
            "p50": 31,
            "p75": 23.25,
            "p90": 17,
            "p95": 15,
            "p99": 10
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
          "cacheHitRate": 0,
          "streamCancellation": true,
          "throughput": {
            "p50": 17,
            "p75": 14,
            "p90": 13,
            "p95": 12,
            "p99": 10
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
          "cacheHitRate": 0.16062997596404155,
          "streamCancellation": true,
          "throughput": {
            "p50": 92,
            "p75": 80,
            "p90": 71,
            "p95": 61,
            "p99": 34.2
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
          "cacheHitRate": 0,
          "streamCancellation": true,
          "throughput": {
            "p50": 16,
            "p75": 14,
            "p90": 13,
            "p95": 12,
            "p99": 11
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
          "cacheHitRate": 0.042128711008905646,
          "streamCancellation": false,
          "throughput": {
            "p50": 244.5,
            "p75": 159.25,
            "p90": 122.2,
            "p95": 99,
            "p99": 58.23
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
          "cacheHitRate": 0.673460752768027,
          "streamCancellation": true,
          "throughput": {
            "p50": 78,
            "p75": 65,
            "p90": 24,
            "p95": 19,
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
          "cacheHitRate": 0.8720177026204746,
          "streamCancellation": false,
          "throughput": {
            "p50": 149,
            "p75": 73.5,
            "p90": 40,
            "p95": 26,
            "p99": 22.3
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
          "cacheHitRate": 0.938637078346912,
          "streamCancellation": true,
          "throughput": {
            "p50": 101,
            "p75": 68,
            "p90": 49,
            "p95": 41,
            "p99": 32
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
          "cacheHitRate": 0.783139176055297,
          "streamCancellation": true,
          "throughput": {
            "p50": 99,
            "p75": 68,
            "p90": 54.2,
            "p95": 47.7,
            "p99": 39.58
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
          "cacheHitRate": 0.23717546256970862,
          "streamCancellation": true,
          "throughput": {
            "p50": 484,
            "p75": 394,
            "p90": 333,
            "p95": 293,
            "p99": 200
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
          "cacheHitRate": 0.6821602631285276,
          "streamCancellation": true,
          "throughput": {
            "p50": 266,
            "p75": 199,
            "p90": 155,
            "p95": 132,
            "p99": 76
          }
        }
      ]
    }
  ],
  "refreshedAt": "2026-11-28T15:01:04.422Z"
};
