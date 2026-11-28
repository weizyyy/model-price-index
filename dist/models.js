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
          "cacheHitRate": 0.939528388008363,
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
          "cacheHitRate": 0.8812922292799207,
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
          "cacheHitRate": 0.9429920318988207,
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
          "cacheHitRate": 0.7365284612372457,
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
          "cacheHitRate": 0.8497842143145172,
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
          "cacheHitRate": 0.925753265197142,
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
          "cacheHitRate": 0.8428407579545142,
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
          "cacheHitRate": 0.9344350020323686,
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
          "cacheHitRate": 0.9490279575425247,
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
          "cacheHitRate": 0.9492962444932975,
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
          "cacheHitRate": 0.9478599773033506,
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
          "cacheHitRate": 0.9750877858044517,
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
          "cacheHitRate": 0.9513704084691762,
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
          "cacheHitRate": 0.9412832631220854,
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
          "cacheHitRate": 0.918367881844785,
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
          "cacheHitRate": 0.9329481423560512,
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
          "cacheHitRate": 0.9699805255803112,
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
          "cacheHitRate": 0.9518930238322827,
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
          "cacheHitRate": 0.9657610545232294,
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
          "cacheHitRate": 0.9335379191282537,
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
          "cacheHitRate": 0.9343279428524219,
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
          "cacheHitRate": 0.9312637851148057,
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
          "cacheHitRate": 0.9527915023699232,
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
          "cacheHitRate": 0.9421652542323479,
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
          "cacheHitRate": 0.9630514205259296,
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
          "cacheHitRate": 0.9083998522202072,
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
          "cacheHitRate": 0.7805163600719394,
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
          "cacheHitRate": 0.956913109953236,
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
          "cacheHitRate": 0.9869633625863015,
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
          "cacheHitRate": 0.9199743170687107,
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
          "cacheHitRate": 0.9389737400769089,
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
          "cacheHitRate": 0.9403220451903512,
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
          "cacheHitRate": 0.9083511576031673,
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
          "cacheHitRate": 0.9340734588593343,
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
          "cacheHitRate": 0.9564423399075054,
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
          "cacheHitRate": 0.9395411350333396,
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
          "cacheHitRate": 0.7610522846366313,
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
          "cacheHitRate": 0.9793398600808705,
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
          "cacheHitRate": 0.9435690134145206,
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
          "cacheHitRate": 0.944070208305835,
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
          "cacheHitRate": 0.9191243447146068,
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
          "cacheHitRate": 0.9287009536588224,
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
          "cacheHitRate": 0.5564952631127263,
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
          "cacheHitRate": 0.9667696524193976,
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
          "cacheHitRate": 0.9498442776420452,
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
          "cacheHitRate": 0.8891858652675454,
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
          "cacheHitRate": 0.9573285732530064,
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
          "cacheHitRate": 0.9359158476581341,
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
          "cacheHitRate": 0.9439033870037832,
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
          "cacheHitRate": 0.9185332974918413,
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
          "cacheHitRate": 0.9617281387842377,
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
          "cacheHitRate": 0.8848976879446545,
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
          "cacheHitRate": 0.7983327750538974,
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
          "cacheHitRate": 0.7986460505744769,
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
          "cacheHitRate": 0.8734374194623082,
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
          "cacheHitRate": 0.9598476478756514,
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
          "cacheHitRate": 0.9552304243336311,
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
          "cacheHitRate": 0.9460425869926137,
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
          "cacheHitRate": 0.9434464638586743,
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
          "cacheHitRate": 0.8672638608130813,
          "streamCancellation": true,
          "throughput": {
            "p50": 106,
            "p75": 68,
            "p90": 46,
            "p95": 38,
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
          "cacheHitRate": 0.9109609421393429,
          "streamCancellation": true,
          "throughput": {
            "p50": 151,
            "p75": 107,
            "p90": 76,
            "p95": 61,
            "p99": 33.91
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
          "cacheHitRate": 0.8960310032008688,
          "streamCancellation": true,
          "throughput": {
            "p50": 150,
            "p75": 87,
            "p90": 54,
            "p95": 40,
            "p99": 19.91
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
          "cacheHitRate": 0.9100932216085897,
          "streamCancellation": false,
          "throughput": {
            "p50": 99,
            "p75": 69,
            "p90": 51,
            "p95": 43,
            "p99": 31.91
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
          "cacheHitRate": 0.915708143833423,
          "streamCancellation": true,
          "throughput": {
            "p50": 97,
            "p75": 59,
            "p90": 43,
            "p95": 36,
            "p99": 24.64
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
          "cacheHitRate": 0.9125077063079271,
          "streamCancellation": true,
          "throughput": {
            "p50": 133,
            "p75": 105,
            "p90": 87,
            "p95": 77,
            "p99": 49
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
          "cacheHitRate": 0.9015030261341606,
          "streamCancellation": true,
          "throughput": {
            "p50": 155,
            "p75": 122,
            "p90": 94,
            "p95": 81,
            "p99": 49.91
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
          "cacheHitRate": 0.9325433715277565,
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
          "cacheHitRate": 0.9740418684150354,
          "streamCancellation": false,
          "throughput": {
            "p50": 191,
            "p75": 153,
            "p90": 106,
            "p95": 85,
            "p99": 56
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
          "cacheHitRate": 0.9150828344860072,
          "streamCancellation": true,
          "throughput": {
            "p50": 107.5,
            "p75": 80,
            "p90": 59,
            "p95": 48.55,
            "p99": 32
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
          "cacheHitRate": 0.8094132491591738,
          "streamCancellation": true,
          "throughput": {
            "p50": 109,
            "p75": 85,
            "p90": 65,
            "p95": 54,
            "p99": 33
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
          "cacheHitRate": 0.8858416241257331,
          "streamCancellation": true,
          "throughput": {
            "p50": 251,
            "p75": 143.75,
            "p90": 106,
            "p95": 84,
            "p99": 63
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
          "cacheHitRate": 0.8945639606781863,
          "streamCancellation": true,
          "throughput": {
            "p50": 111,
            "p75": 79,
            "p90": 57,
            "p95": 48,
            "p99": 34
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
          "cacheHitRate": 0.9117109012732346,
          "streamCancellation": true,
          "throughput": {
            "p50": 84,
            "p75": 56,
            "p90": 37,
            "p95": 28,
            "p99": 12.71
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
          "cacheHitRate": 0.8859676281442334,
          "streamCancellation": true,
          "throughput": {
            "p50": 117,
            "p75": 80,
            "p90": 52,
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
          "cacheHitRate": 0.7391832531730865,
          "streamCancellation": true,
          "throughput": {
            "p50": 83,
            "p75": 71,
            "p90": 55,
            "p95": 45,
            "p99": 27.62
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
          "cacheHitRate": 0.952982914985958,
          "streamCancellation": true,
          "throughput": {
            "p50": 221,
            "p75": 170,
            "p90": 127,
            "p95": 105.55,
            "p99": 65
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
          "cacheHitRate": 0.918471263323835,
          "streamCancellation": true,
          "throughput": {
            "p50": 177,
            "p75": 133.75,
            "p90": 104,
            "p95": 87,
            "p99": 49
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
          "cacheHitRate": 0.9218623992565662,
          "streamCancellation": true,
          "throughput": {
            "p50": 156,
            "p75": 124,
            "p90": 93,
            "p95": 77,
            "p99": 46.91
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
          "cacheHitRate": 0.8909764336906277,
          "streamCancellation": true,
          "throughput": {
            "p50": 129,
            "p75": 100,
            "p90": 79,
            "p95": 66,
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
          "cacheHitRate": 0.7896953293501504,
          "streamCancellation": true,
          "throughput": {
            "p50": 94,
            "p75": 82,
            "p90": 70,
            "p95": 60,
            "p99": 40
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
          "cacheHitRate": 0.8118331952460355,
          "streamCancellation": true,
          "throughput": {
            "p50": 80,
            "p75": 62,
            "p90": 45,
            "p95": 42,
            "p99": 35.3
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
          "cacheHitRate": 0.9337633146554661,
          "streamCancellation": true,
          "throughput": {
            "p50": 182,
            "p75": 120,
            "p90": 82,
            "p95": 67,
            "p99": 36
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
          "cacheHitRate": 0.8739479137933466,
          "streamCancellation": false,
          "throughput": {
            "p50": 159,
            "p75": 107,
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
          "cacheHitRate": 0.9053150439949805,
          "streamCancellation": true,
          "throughput": {
            "p50": 150,
            "p75": 102,
            "p90": 61.5,
            "p95": 40,
            "p99": 20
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
          "cacheHitRate": 0.6576033189428553,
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
          "cacheHitRate": 0.7194248992111323,
          "streamCancellation": false,
          "throughput": {
            "p50": 63,
            "p75": 46,
            "p90": 32,
            "p95": 26,
            "p99": 17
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
          "cacheHitRate": 0.8743979372301074,
          "streamCancellation": true,
          "throughput": {
            "p50": 229,
            "p75": 179,
            "p90": 130,
            "p95": 106,
            "p99": 54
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
          "cacheHitRate": 0.8743941682490839,
          "streamCancellation": true,
          "throughput": {
            "p50": 283,
            "p75": 207,
            "p90": 143.1,
            "p95": 109,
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
          "cacheHitRate": 0.8494281012258788,
          "streamCancellation": false,
          "throughput": {
            "p50": 36,
            "p75": 29,
            "p90": 21,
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
          "cacheHitRate": 0.9160034999528881,
          "streamCancellation": true,
          "throughput": {
            "p50": 144,
            "p75": 106.5,
            "p90": 76.6,
            "p95": 57.3,
            "p99": 30.86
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
          "cacheHitRate": 0.933611793314909,
          "streamCancellation": true,
          "throughput": {
            "p50": 211,
            "p75": 155,
            "p90": 111,
            "p95": 85,
            "p99": 44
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
          "cacheHitRate": 0.8983877777423708,
          "streamCancellation": true,
          "throughput": {
            "p50": 210,
            "p75": 150,
            "p90": 105,
            "p95": 82,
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
          "cacheHitRate": 0.8820486822479408,
          "streamCancellation": true,
          "throughput": {
            "p50": 172,
            "p75": 131,
            "p90": 102,
            "p95": 87,
            "p99": 62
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
          "cacheHitRate": 0.882877340969436,
          "streamCancellation": true,
          "throughput": {
            "p50": 176,
            "p75": 124.25,
            "p90": 87,
            "p95": 69,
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
          "cacheHitRate": 0.8876493356483368,
          "streamCancellation": true,
          "throughput": {
            "p50": 287,
            "p75": 209,
            "p90": 140,
            "p95": 98,
            "p99": 48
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
          "cacheHitRate": 0.7258739767200342,
          "streamCancellation": true,
          "throughput": {
            "p50": 232,
            "p75": 182,
            "p90": 139,
            "p95": 115,
            "p99": 75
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
          "cacheHitRate": 0.891259545053564,
          "streamCancellation": true,
          "throughput": {
            "p50": 224,
            "p75": 151,
            "p90": 114,
            "p95": 94,
            "p99": 63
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
          "cacheHitRate": 0.8029780235175628,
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
          "cacheHitRate": 0.8806358871744476,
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
          "cacheHitRate": 0.9256546788855872,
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
          "cacheHitRate": 0.8546027506027942,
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
          "cacheHitRate": 0.5270110062367857,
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
          "cacheHitRate": 0.8328985303329268,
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
          "cacheHitRate": 0.5420235573069765,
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
          "cacheHitRate": 0.6060244724316136,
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
          "cacheHitRate": 0.8411168353046722,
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
          "cacheHitRate": 0.5919083943763747,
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
          "cacheHitRate": 0.7140744867040776,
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
          "cacheHitRate": 0.634374995809088,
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
          "cacheHitRate": 0.6478124443081629,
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
          "cacheHitRate": 0.7418417173989634,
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
          "cacheHitRate": 0.9088268387191145,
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
          "cacheHitRate": 0.7701465248958494,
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
          "cacheHitRate": 0.900525191602348,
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
          "cacheHitRate": 0.7867196210476441,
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
          "cacheHitRate": 0.6800553296163506,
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
          "cacheHitRate": 0.9224185413235607,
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
          "cacheHitRate": 0.8325342562494197,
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
          "cacheHitRate": 0.9069361649765392,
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
          "cacheHitRate": 0.8736482789892485,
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
          "cacheHitRate": 0.8477360394358388,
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
          "cacheHitRate": 0.46219287792629016,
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
          "cacheHitRate": 0.8354184166508092,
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
          "cacheHitRate": 0.7554834289821543,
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
          "cacheHitRate": 0.3115911809659671,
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
          "cacheHitRate": 0.9026268639127207,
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
          "cacheHitRate": 0.7416746143538283,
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
          "cacheHitRate": 0.848979979885688,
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
          "cacheHitRate": 0.8385445227856535,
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
          "cacheHitRate": 0.8092547454960731,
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
          "cacheHitRate": 0.7703263558822611,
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
          "cacheHitRate": 0.8855784142024419,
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
          "cacheHitRate": 0.5577046671075516,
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
          "cacheHitRate": 0.9164886802559575,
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
          "cacheHitRate": 0.37954996495483506,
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
          "cacheHitRate": 0.902176328527508,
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
          "cacheHitRate": 0.22152289313996273,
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
          "cacheHitRate": 0.8391026606982517,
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
          "cacheHitRate": 0.9198325510533306,
          "streamCancellation": true,
          "throughput": {
            "p50": 72,
            "p75": 54,
            "p90": 35,
            "p95": 26,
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
          "cacheHitRate": 0.9150132830637648,
          "streamCancellation": true,
          "throughput": {
            "p50": 82,
            "p75": 65,
            "p90": 47,
            "p95": 35,
            "p99": 21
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
          "cacheHitRate": 0.6548971115029064,
          "streamCancellation": false,
          "throughput": {
            "p50": 37,
            "p75": 32,
            "p90": 25,
            "p95": 22,
            "p99": 13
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
          "cacheHitRate": 0.854104361537208,
          "streamCancellation": true,
          "throughput": {
            "p50": 22,
            "p75": 12,
            "p90": 7,
            "p95": 6,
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
          "cacheHitRate": 0.9122779262960762,
          "streamCancellation": false,
          "throughput": {
            "p50": 44,
            "p75": 36,
            "p90": 28,
            "p95": 21,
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
          "cacheHitRate": 0.4792240940228513,
          "streamCancellation": true,
          "throughput": {
            "p50": 21,
            "p75": 17,
            "p90": 14,
            "p95": 12,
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
          "cacheHitRate": 0.9207102699373678,
          "streamCancellation": true,
          "throughput": {
            "p50": 93,
            "p75": 64,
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
          "cacheHitRate": 0.9399142719594326,
          "streamCancellation": true,
          "throughput": {
            "p50": 36,
            "p75": 24,
            "p90": 14,
            "p95": 9.35,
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
          "cacheHitRate": 0.8824044347032868,
          "streamCancellation": true,
          "throughput": {
            "p50": 34,
            "p75": 25,
            "p90": 19.1,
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
          "cacheHitRate": 0.6804639250978486,
          "streamCancellation": true,
          "throughput": {
            "p50": 4,
            "p75": 1,
            "p90": 1,
            "p95": 0,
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
          "cacheHitRate": 0.8513038789663996,
          "streamCancellation": true,
          "throughput": {
            "p50": 40,
            "p75": 31,
            "p90": 20,
            "p95": 15,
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
          "cacheHitRate": 0.8700819269281085,
          "streamCancellation": true,
          "throughput": {
            "p50": 18,
            "p75": 16,
            "p90": 12,
            "p95": 9.95,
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
          "cacheHitRate": 0.7853927425331401,
          "streamCancellation": true,
          "throughput": {
            "p50": 39,
            "p75": 26,
            "p90": 17,
            "p95": 13,
            "p99": 8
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
          "cacheHitRate": 0.8579210446120116,
          "streamCancellation": false,
          "throughput": {
            "p50": 38,
            "p75": 24,
            "p90": 14,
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
          "cacheHitRate": 0.9253502428776839,
          "streamCancellation": false,
          "throughput": {
            "p50": 71,
            "p75": 52,
            "p90": 35,
            "p95": 24,
            "p99": 9.14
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
          "cacheHitRate": 0.5386425129653628,
          "streamCancellation": false,
          "throughput": {
            "p50": 37,
            "p75": 28,
            "p90": 18,
            "p95": 13,
            "p99": 7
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
          "cacheHitRate": 0.9417761606863155,
          "streamCancellation": true,
          "throughput": {
            "p50": 15,
            "p75": 11,
            "p90": 6.9,
            "p95": 4,
            "p99": 1.59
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
          "cacheHitRate": 0.8139551204594173,
          "streamCancellation": false,
          "throughput": {
            "p50": 66,
            "p75": 50,
            "p90": 30,
            "p95": 20,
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
          "cacheHitRate": 0.7480936231086558,
          "streamCancellation": true,
          "throughput": {
            "p50": 19,
            "p75": 15,
            "p90": 11,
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
          "cacheHitRate": 0.7580970503818218,
          "streamCancellation": true,
          "throughput": {
            "p50": 61,
            "p75": 47,
            "p90": 33,
            "p95": 25,
            "p99": 15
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
          "cacheHitRate": 0.08464559150666967,
          "streamCancellation": true,
          "throughput": {
            "p50": 31,
            "p75": 27,
            "p90": 21,
            "p95": 17,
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
          "cacheHitRate": 0.9291339806555093,
          "streamCancellation": true,
          "throughput": {
            "p50": 21,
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
          "cacheHitRate": 0.9367878584442351,
          "streamCancellation": false,
          "throughput": {
            "p50": 49,
            "p75": 37.75,
            "p90": 27.1,
            "p95": 19,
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
          "cacheHitRate": 0.7843525078335982,
          "streamCancellation": true,
          "throughput": {
            "p50": 58,
            "p75": 47,
            "p90": 32,
            "p95": 23,
            "p99": 10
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
          "cacheHitRate": 0.9431686074782989,
          "streamCancellation": true,
          "throughput": {
            "p50": 81,
            "p75": 54,
            "p90": 24,
            "p95": 13,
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
          "cacheHitRate": 0.9442183583529499,
          "streamCancellation": true,
          "throughput": {
            "p50": 78,
            "p75": 52,
            "p90": 24,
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
          "cacheHitRate": 0.680103569831237,
          "streamCancellation": false,
          "throughput": {
            "p50": 70,
            "p75": 48,
            "p90": 29,
            "p95": 22.9,
            "p99": 12.18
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
          "cacheHitRate": 0.9181423859980887,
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
          "cacheHitRate": 0.9342910137409325,
          "streamCancellation": false,
          "throughput": {
            "p50": 105,
            "p75": 83,
            "p90": 60,
            "p95": 47,
            "p99": 25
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
          "cacheHitRate": 0.9328773420776563,
          "streamCancellation": false,
          "throughput": {
            "p50": 59,
            "p75": 38,
            "p90": 22.7,
            "p95": 19,
            "p99": 13.17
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
          "cacheHitRate": 0.854385177612886,
          "streamCancellation": true,
          "throughput": {
            "p50": 56,
            "p75": 33,
            "p90": 18,
            "p95": 13,
            "p99": 6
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
          "cacheHitRate": 0.637866448705804,
          "streamCancellation": false,
          "throughput": {
            "p50": 184,
            "p75": 123,
            "p90": 103,
            "p95": 80,
            "p99": 39.91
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
          "cacheHitRate": 0.8667405435312879,
          "streamCancellation": true,
          "throughput": {
            "p50": 210,
            "p75": 152,
            "p90": 102.9,
            "p95": 70,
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
          "cacheHitRate": 0.35001164926706224,
          "streamCancellation": true,
          "throughput": {
            "p50": 115,
            "p75": 96,
            "p90": 82,
            "p95": 59,
            "p99": 18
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
          "cacheHitRate": 0.782436831043559,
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
          "cacheHitRate": 0.9214209814382824,
          "streamCancellation": true,
          "throughput": {
            "p50": 183,
            "p75": 116,
            "p90": 76.2,
            "p95": 56.2,
            "p99": 40.76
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
          "cacheHitRate": 0.4904538467150442,
          "streamCancellation": false,
          "throughput": {
            "p50": 164,
            "p75": 124,
            "p90": 98,
            "p95": 83.2,
            "p99": 55.88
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
          "cacheHitRate": 0.2545583775715176,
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
          "cacheHitRate": 0.6098256979634175,
          "streamCancellation": true,
          "throughput": {
            "p50": 87,
            "p75": 26,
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
          "cacheHitRate": 0.8302901609503823,
          "streamCancellation": true,
          "throughput": {
            "p50": 179,
            "p75": 120,
            "p90": 78,
            "p95": 56,
            "p99": 23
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
          "cacheHitRate": 0.7889922516980703,
          "streamCancellation": true,
          "throughput": {
            "p50": 67,
            "p75": 46,
            "p90": 31,
            "p95": 23,
            "p99": 8.3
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
          "cacheHitRate": 0.42720150911644805,
          "streamCancellation": true,
          "throughput": {
            "p50": 141,
            "p75": 105,
            "p90": 80,
            "p95": 59,
            "p99": 18.2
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
          "cacheHitRate": 0.7970370868135692,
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
          "cacheHitRate": 0.8466303623196398,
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
          "cacheHitRate": 0.9100132041132258,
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
          "cacheHitRate": 0.9301744439511168,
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
          "cacheHitRate": 0.7564798875013782,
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
          "cacheHitRate": 0.7405773172728433,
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
          "cacheHitRate": 0.14029014446140173,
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
          "cacheHitRate": 0.5939148358500804,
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
          "cacheHitRate": 0.7703831693088112,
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
          "cacheHitRate": 0.8703443872747493,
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
          "cacheHitRate": 0.1379119024569644,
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
          "cacheHitRate": 0.9092902109799282,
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
          "cacheHitRate": 0.9264425466419687,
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
          "cacheHitRate": 0.695333865320198,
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
          "cacheHitRate": 0.11740362299742366,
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
          "cacheHitRate": 0.19234454032332465,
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
          "cacheHitRate": 0.6982057047015502,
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
          "cacheHitRate": 0.9001611707789595,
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
          "cacheHitRate": 0.7417294536329903,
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
          "cacheHitRate": 0.9095498761434962,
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
          "cacheHitRate": 0.9160473794657041,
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
          "cacheHitRate": 0.9126616893278737,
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
          "cacheHitRate": 0.7061590780960405,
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
          "cacheHitRate": 0.49605372192345387,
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
          "cacheHitRate": 0.7229497365784562,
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
          "cacheHitRate": 0.9016636733263989,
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
          "cacheHitRate": 0.6246113514389566,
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
          "cacheHitRate": 0.7458809609778224,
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
          "cacheHitRate": 0.41604925717381386,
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
          "cacheHitRate": 0.06743046618242375,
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
          "cacheHitRate": 0.8986220749819065,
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
          "cacheHitRate": 0.9043711336955149,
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
          "cacheHitRate": 0.6225057110712439,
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
          "cacheHitRate": 0.9679386644039021,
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
          "cacheHitRate": 0.8086343148001374,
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
          "cacheHitRate": 0.8849421316132975,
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
          "cacheHitRate": 0.9291276928055048,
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
          "cacheHitRate": 0.9141700812349626,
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
          "cacheHitRate": 0.9157650197248607,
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
          "cacheHitRate": 0.8200213466670622,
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
          "cacheHitRate": 0.9782977705693411,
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
          "cacheHitRate": 0.9845508203803521,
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
          "cacheHitRate": 0.869830194585287,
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
          "cacheHitRate": 0.6646679942688039,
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
          "cacheHitRate": 0.9372715426604007,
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
          "cacheHitRate": 0.892096135964448,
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
          "cacheHitRate": 0.7285850441123431,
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
          "cacheHitRate": 0.8688284765320633,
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
          "cacheHitRate": 0.8420479339593637,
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
          "cacheHitRate": 0.9032289068274356,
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
          "cacheHitRate": 0.7900566498259439,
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
          "cacheHitRate": 0.585557106464439,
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
          "cacheHitRate": 0.5283353621109103,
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
          "cacheHitRate": 0.8010351634068317,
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
          "cacheHitRate": 0.8576307509292602,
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
          "cacheHitRate": 0.5859473079894881,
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
          "cacheHitRate": 0.6905314365216627,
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
          "cacheHitRate": 0.8124243819979877,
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
          "cacheHitRate": 0.5251792487476411,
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
          "cacheHitRate": 0.592267693567065,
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
          "cacheHitRate": 0.6240501469330452,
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
          "cacheHitRate": 0.8088912648057942,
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
          "cacheHitRate": 0.6122140020016502,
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
          "cacheHitRate": 0.916618774817994,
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
          "cacheHitRate": 0.8191577965199696,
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
          "cacheHitRate": 0.3179874708061861,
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
          "cacheHitRate": 0.5641755517689665,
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
          "cacheHitRate": 0.7147096217855796,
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
          "cacheHitRate": 0.6207150257081105,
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
          "cacheHitRate": 0.887074162233827,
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
          "cacheHitRate": 0.8689054305979317,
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
          "cacheHitRate": 0.9619120356933014,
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
          "cacheHitRate": 0.46878896181002583,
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
          "cacheHitRate": 0.48411616161955595,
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
          "cacheHitRate": 0.7552882444855058,
          "streamCancellation": true,
          "throughput": {
            "p50": 168,
            "p75": 102,
            "p90": 60,
            "p95": 45,
            "p99": 26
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
          "cacheHitRate": 0.7141733954936956,
          "streamCancellation": true,
          "throughput": {
            "p50": 84,
            "p75": 70,
            "p90": 56,
            "p95": 49,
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
          "cacheHitRate": 0.6513310099182407,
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
          "cacheHitRate": 0.5564460078743577,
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
          "cacheHitRate": 0.6479825409859973,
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
          "cacheHitRate": 0.5541791567991066,
          "streamCancellation": true,
          "throughput": {
            "p50": 65,
            "p75": 43,
            "p90": 29,
            "p95": 23,
            "p99": 17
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
          "cacheHitRate": 0.669427652670841,
          "streamCancellation": true,
          "throughput": {
            "p50": 164,
            "p75": 123,
            "p90": 99,
            "p95": 86,
            "p99": 62.91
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
          "cacheHitRate": 0.6545545651242219,
          "streamCancellation": false,
          "throughput": {
            "p50": 104,
            "p75": 90,
            "p90": 57,
            "p95": 48,
            "p99": 33.42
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
          "cacheHitRate": 0.5470785987439172,
          "streamCancellation": true,
          "throughput": {
            "p50": 62,
            "p75": 46,
            "p90": 32,
            "p95": 26,
            "p99": 18.64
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
          "cacheHitRate": 0.4028288478567891,
          "streamCancellation": true,
          "throughput": {
            "p50": 51,
            "p75": 35,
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
          "cacheHitRate": 0.7348224627837565,
          "streamCancellation": true,
          "throughput": {
            "p50": 58,
            "p75": 41,
            "p90": 29,
            "p95": 22,
            "p99": 8.91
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
          "cacheHitRate": 0.462689166519546,
          "streamCancellation": true,
          "throughput": {
            "p50": 111,
            "p75": 81,
            "p90": 58,
            "p95": 47,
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
          "cacheHitRate": 0.3986737478337222,
          "streamCancellation": true,
          "throughput": {
            "p50": 60,
            "p75": 48.5,
            "p90": 34.6,
            "p95": 31,
            "p99": 21.78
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
          "cacheHitRate": 0.7767200605968094,
          "streamCancellation": true,
          "throughput": {
            "p50": 117,
            "p75": 79,
            "p90": 49,
            "p95": 39.1,
            "p99": 27.08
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
          "cacheHitRate": 0.1480107907123573,
          "streamCancellation": false,
          "throughput": {
            "p50": 20,
            "p75": 15,
            "p90": 11,
            "p95": 8,
            "p99": 4.2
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
          "cacheHitRate": 0.7734803073666978,
          "streamCancellation": true,
          "throughput": {
            "p50": 68,
            "p75": 45,
            "p90": 30,
            "p95": 21,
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
          "cacheHitRate": 0.7275334872240339,
          "streamCancellation": true,
          "throughput": {
            "p50": 65,
            "p75": 34,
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
          "cacheHitRate": 0.9588047235147611,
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
          "cacheHitRate": 0.7512984437141617,
          "streamCancellation": true,
          "throughput": {
            "p50": 60,
            "p75": 37,
            "p90": 16,
            "p95": 10,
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
          "cacheHitRate": 0.9419362487391741,
          "streamCancellation": false,
          "throughput": {
            "p50": 33,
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
          "cacheHitRate": 0.2526910098734862,
          "streamCancellation": true,
          "throughput": {
            "p50": 203,
            "p75": 110.25,
            "p90": 53,
            "p95": 38,
            "p99": 7.85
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
          "cacheHitRate": 0.7030739920517788,
          "streamCancellation": false,
          "throughput": {
            "p50": 53,
            "p75": 27,
            "p90": 22,
            "p95": 19,
            "p99": 16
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
          "cacheHitRate": 0.9636829869727551,
          "streamCancellation": false,
          "throughput": {
            "p50": 59,
            "p75": 36,
            "p90": 19,
            "p95": 15,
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
          "cacheHitRate": 0.9467196173927536,
          "streamCancellation": true,
          "throughput": {
            "p50": 58,
            "p75": 46,
            "p90": 35,
            "p95": 27,
            "p99": 15.07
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
          "cacheHitRate": 0.9460075060985631,
          "streamCancellation": true,
          "throughput": {
            "p50": 86,
            "p75": 71,
            "p90": 56,
            "p95": 44,
            "p99": 20.09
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
          "cacheHitRate": 0.8699538151622374,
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
          "cacheHitRate": 0.8930788942193779,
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
          "cacheHitRate": 0.923572684693827,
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
          "cacheHitRate": 0.7400395367443282,
          "streamCancellation": true,
          "throughput": {
            "p50": 107,
            "p75": 86,
            "p90": 67.1,
            "p95": 58,
            "p99": 43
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
          "cacheHitRate": 0.8833192547688985,
          "streamCancellation": true,
          "throughput": {
            "p50": 162,
            "p75": 125,
            "p90": 86,
            "p95": 60,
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
          "cacheHitRate": 0.8291409294424119,
          "streamCancellation": true,
          "throughput": {
            "p50": 58,
            "p75": 52,
            "p90": 44,
            "p95": 37,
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
          "cacheHitRate": 0.9062288847841676,
          "streamCancellation": true,
          "throughput": {
            "p50": 150,
            "p75": 118,
            "p90": 83,
            "p95": 61,
            "p99": 29.2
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
          "cacheHitRate": 0.9059539944870172,
          "streamCancellation": true,
          "throughput": {
            "p50": 51,
            "p75": 40,
            "p90": 27,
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
          "cacheHitRate": 0.5822262797769271,
          "streamCancellation": true,
          "throughput": {
            "p50": 58,
            "p75": 42,
            "p90": 28,
            "p95": 20,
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
          "cacheHitRate": 0.761354366015784,
          "streamCancellation": true,
          "throughput": {
            "p50": 43,
            "p75": 27,
            "p90": 15.2,
            "p95": 11,
            "p99": 4.64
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
          "cacheHitRate": 0.7726669455648915,
          "streamCancellation": true,
          "throughput": {
            "p50": 222,
            "p75": 165,
            "p90": 114,
            "p95": 70,
            "p99": 51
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
          "cacheHitRate": 0.802297114185818,
          "streamCancellation": true,
          "throughput": {
            "p50": 76,
            "p75": 61,
            "p90": 47,
            "p95": 40,
            "p99": 29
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
          "cacheHitRate": 0.8176298134380908,
          "streamCancellation": false,
          "throughput": {
            "p50": 67,
            "p75": 61,
            "p90": 57,
            "p95": 53,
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
          "cacheHitRate": 0.8141452902527356,
          "streamCancellation": true,
          "throughput": {
            "p50": 99,
            "p75": 75,
            "p90": 55,
            "p95": 44.35,
            "p99": 24.87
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
          "cacheHitRate": 0.6571540042720635,
          "streamCancellation": true,
          "throughput": {
            "p50": 90,
            "p75": 82,
            "p90": 73.5,
            "p95": 68.25,
            "p99": 26.85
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
          "cacheHitRate": 0.6400067474862022,
          "streamCancellation": true,
          "throughput": {
            "p50": 60,
            "p75": 36,
            "p90": 22,
            "p95": 15,
            "p99": 7.46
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
          "cacheHitRate": 0.6300438936361602,
          "streamCancellation": true,
          "throughput": {
            "p50": 50,
            "p75": 28.75,
            "p90": 20,
            "p95": 14,
            "p99": 7.74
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
          "cacheHitRate": 0.8883183670141331,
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
          "cacheHitRate": 0.8411832014392013,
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
          "cacheHitRate": 0.5491967324605878,
          "streamCancellation": false,
          "throughput": {
            "p50": 88,
            "p75": 68,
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
          "cacheHitRate": 0.679968133112273,
          "streamCancellation": false,
          "throughput": {
            "p50": 89.5,
            "p75": 55.25,
            "p90": 34.5,
            "p95": 27,
            "p99": 16.1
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
          "cacheHitRate": 0.8413724227252073,
          "streamCancellation": true,
          "throughput": {
            "p50": 78.5,
            "p75": 57.75,
            "p90": 37.3,
            "p95": 31.55,
            "p99": 19.51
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
          "cacheHitRate": 0.8444959489091661,
          "streamCancellation": true,
          "throughput": {
            "p50": 147,
            "p75": 120,
            "p90": 96,
            "p95": 83,
            "p99": 56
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
          "cacheHitRate": 0.6122982717049418,
          "streamCancellation": true,
          "throughput": {
            "p50": 74,
            "p75": 60,
            "p90": 47,
            "p95": 40,
            "p99": 29.3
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
          "cacheHitRate": 0.5268656152033251,
          "streamCancellation": true,
          "throughput": {
            "p50": 71,
            "p75": 54,
            "p90": 41,
            "p95": 33.95,
            "p99": 23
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
          "cacheHitRate": 0.5527681956464187,
          "streamCancellation": true,
          "throughput": {
            "p50": 123,
            "p75": 95,
            "p90": 72,
            "p95": 63,
            "p99": 24.4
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
          "cacheHitRate": 0.8418585010622858,
          "streamCancellation": true,
          "throughput": {
            "p50": 134,
            "p75": 107,
            "p90": 86,
            "p95": 73.75,
            "p99": 52.65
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
          "cacheHitRate": 0.9347901292954965,
          "streamCancellation": true,
          "throughput": {
            "p50": 43,
            "p75": 34,
            "p90": 22,
            "p95": 17,
            "p99": 6.84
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
          "cacheHitRate": 0.812570772670392,
          "streamCancellation": true,
          "throughput": {
            "p50": 257,
            "p75": 174,
            "p90": 141,
            "p95": 127,
            "p99": 96.3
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
          "cacheHitRate": 0.7188052943901004,
          "streamCancellation": true,
          "throughput": {
            "p50": 391,
            "p75": 270,
            "p90": 175,
            "p95": 143.5,
            "p99": 94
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
          "cacheHitRate": 0.81318038676048,
          "streamCancellation": false,
          "throughput": {
            "p50": 120.5,
            "p75": 100,
            "p90": 61.5,
            "p95": 49.75,
            "p99": 31.15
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
          "cacheHitRate": 0.29234264668161775,
          "streamCancellation": false,
          "throughput": {
            "p50": 46,
            "p75": 30,
            "p90": 22,
            "p95": 17,
            "p99": 5.69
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
          "cacheHitRate": 0.7395038767399176,
          "streamCancellation": true,
          "throughput": {
            "p50": 42,
            "p75": 34,
            "p90": 28,
            "p95": 24,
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
          "cacheHitRate": 0.7626128582520618,
          "streamCancellation": true,
          "throughput": {
            "p50": 95,
            "p75": 50,
            "p90": 31,
            "p95": 23,
            "p99": 12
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
          "cacheHitRate": 0.6861106465948736,
          "streamCancellation": true,
          "throughput": {
            "p50": 63,
            "p75": 52,
            "p90": 45,
            "p95": 41,
            "p99": 26.84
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
          "cacheHitRate": 0.8621733141078476,
          "streamCancellation": true,
          "throughput": {
            "p50": 110,
            "p75": 78.75,
            "p90": 60.1,
            "p95": 53,
            "p99": 27.46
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
          "cacheHitRate": 0.6436269761159769,
          "streamCancellation": false,
          "throughput": {
            "p50": 202,
            "p75": 167,
            "p90": 145.8,
            "p95": 133.4,
            "p99": 114.92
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
          "cacheHitRate": 0.7366990201417933,
          "streamCancellation": true,
          "throughput": {
            "p50": 440,
            "p75": 284.75,
            "p90": 167,
            "p95": 124,
            "p99": 79.91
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
          "cacheHitRate": 0.218994100743211,
          "streamCancellation": false,
          "throughput": {
            "p50": 117.5,
            "p75": 67,
            "p90": 41,
            "p95": 28,
            "p99": 17.07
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
          "cacheHitRate": 0.024583362152037325,
          "streamCancellation": true,
          "throughput": {
            "p50": 62,
            "p75": 45.5,
            "p90": 33.5,
            "p95": 29,
            "p99": 22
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
          "cacheHitRate": 0.7961092423884323,
          "streamCancellation": false,
          "throughput": {
            "p50": 116,
            "p75": 88,
            "p90": 64,
            "p95": 50,
            "p99": 27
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
          "cacheHitRate": 0.7057869741734392,
          "streamCancellation": true,
          "throughput": {
            "p50": 48,
            "p75": 41,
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
          "cacheHitRate": 0.3127658849129193,
          "streamCancellation": true,
          "throughput": {
            "p50": 79.5,
            "p75": 53.25,
            "p90": 33.9,
            "p95": 23.35,
            "p99": 10.49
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
          "cacheHitRate": 0.789720837030184,
          "streamCancellation": true,
          "throughput": {
            "p50": 210,
            "p75": 150,
            "p90": 110,
            "p95": 94.5,
            "p99": 66.9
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
          "cacheHitRate": 0.45090662910216195,
          "streamCancellation": true,
          "throughput": {
            "p50": 39,
            "p75": 34,
            "p90": 30,
            "p95": 29,
            "p99": 24.35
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
          "cacheHitRate": 0.64979838068513,
          "streamCancellation": false,
          "throughput": {
            "p50": 104.5,
            "p75": 65,
            "p90": 48,
            "p95": 40.05,
            "p99": 26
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
          "cacheHitRate": 0.4446799555929905,
          "streamCancellation": true,
          "throughput": {
            "p50": 102,
            "p75": 75,
            "p90": 52,
            "p95": 42,
            "p99": 30.48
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
          "cacheHitRate": 0.10279987004131703,
          "streamCancellation": true,
          "throughput": {
            "p50": 66,
            "p75": 56,
            "p90": 49,
            "p95": 46,
            "p99": 36.25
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
          "cacheHitRate": 0.036968794726261106,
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
          "cacheHitRate": 0.4668391348325593,
          "streamCancellation": false,
          "throughput": {
            "p50": 71.5,
            "p75": 54,
            "p90": 40.9,
            "p95": 31,
            "p99": 14.89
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
          "cacheHitRate": 0.938473639169105,
          "streamCancellation": false,
          "throughput": {
            "p50": 219,
            "p75": 157,
            "p90": 110.9,
            "p95": 72,
            "p99": 37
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
          "cacheHitRate": 0.40177076603230205,
          "streamCancellation": false,
          "throughput": {
            "p50": 250.5,
            "p75": 160.75,
            "p90": 94.3,
            "p95": 73.15,
            "p99": 50.09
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
            "p50": 30,
            "p75": 23,
            "p90": 14,
            "p95": 10.1,
            "p99": 4.66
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
          "cacheHitRate": 0.25884963078113743,
          "streamCancellation": true,
          "throughput": {
            "p50": 271,
            "p75": 249,
            "p90": 193.8,
            "p95": 133.8,
            "p99": 50.44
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
          "cacheHitRate": 0.4878021056348674,
          "streamCancellation": true,
          "throughput": {
            "p50": 775,
            "p75": 381.5,
            "p90": 211.4,
            "p95": 165.3,
            "p99": 98.04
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
          "cacheHitRate": 0.8872942801123224,
          "streamCancellation": true,
          "throughput": {
            "p50": 62,
            "p75": 20,
            "p90": 11.5,
            "p95": 9,
            "p99": 3.85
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
          "cacheHitRate": 0.939310305952482,
          "streamCancellation": true,
          "throughput": {
            "p50": 107,
            "p75": 76,
            "p90": 46,
            "p95": 33,
            "p99": 17.73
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
          "cacheHitRate": 0.9434190263963458,
          "streamCancellation": true,
          "throughput": {
            "p50": 55,
            "p75": 39,
            "p90": 24.2,
            "p95": 19.1,
            "p99": 6.66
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
          "cacheHitRate": 0.9434463367376329,
          "streamCancellation": true,
          "throughput": {
            "p50": 41,
            "p75": 28,
            "p90": 23,
            "p95": 18.6,
            "p99": 14.36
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
          "cacheHitRate": 0.9431327443458922,
          "streamCancellation": true,
          "throughput": {
            "p50": 85,
            "p75": 41,
            "p90": 28,
            "p95": 23,
            "p99": 15.38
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
          "cacheHitRate": 0.7947760351918548,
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
          "cacheHitRate": 0.9608270880999913,
          "streamCancellation": true,
          "throughput": {
            "p50": 105,
            "p75": 81,
            "p90": 53,
            "p95": 37,
            "p99": 21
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
          "cacheHitRate": 0.9529984846034552,
          "streamCancellation": true,
          "throughput": {
            "p50": 60,
            "p75": 44,
            "p90": 35.5,
            "p95": 31,
            "p99": 23.25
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
          "cacheHitRate": 0.9226697201807286,
          "streamCancellation": true,
          "throughput": {
            "p50": 65,
            "p75": 47,
            "p90": 35,
            "p95": 30,
            "p99": 20.28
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
          "cacheHitRate": 0.7254936338124282,
          "streamCancellation": true,
          "throughput": {
            "p50": 28.5,
            "p75": 19,
            "p90": 16.3,
            "p95": 10,
            "p99": 7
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
          "cacheHitRate": 0.058086639403310956,
          "streamCancellation": true,
          "throughput": {
            "p50": 26,
            "p75": 24,
            "p90": 23,
            "p95": 22,
            "p99": 16.86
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
          "cacheHitRate": 0.858314428878422,
          "streamCancellation": true,
          "throughput": {
            "p50": 27.5,
            "p75": 20,
            "p90": 18,
            "p95": 16,
            "p99": 13.9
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
          "cacheHitRate": 0.8051262984075327,
          "streamCancellation": true,
          "throughput": {
            "p50": 25,
            "p75": 6,
            "p90": 5,
            "p95": 5,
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
          "cacheHitRate": 0.8560503324823151,
          "streamCancellation": false,
          "throughput": {
            "p50": 75,
            "p75": 59,
            "p90": 25.3,
            "p95": 18.65,
            "p99": 11.93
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
          "cacheHitRate": 0.28792209390680484,
          "streamCancellation": false,
          "throughput": {
            "p50": 225,
            "p75": 174.5,
            "p90": 123.6,
            "p95": 88.3,
            "p99": 56.26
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
          "cacheHitRate": 0.8597808716114297,
          "streamCancellation": false,
          "throughput": {
            "p50": 89,
            "p75": 60,
            "p90": 41,
            "p95": 30,
            "p99": 17.54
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
          "cacheHitRate": 0.38028166910717975,
          "streamCancellation": true,
          "throughput": {
            "p50": 49,
            "p75": 41,
            "p90": 33,
            "p95": 19,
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
          "cacheHitRate": 0.7458263263057187,
          "streamCancellation": true,
          "throughput": {
            "p50": 68,
            "p75": 55,
            "p90": 49,
            "p95": 41,
            "p99": 28.6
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
          "cacheHitRate": 0.7252714409104934,
          "streamCancellation": true,
          "throughput": {
            "p50": 54,
            "p75": 42,
            "p90": 34,
            "p95": 28,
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
          "cacheHitRate": 0.6399362429794684,
          "streamCancellation": true,
          "throughput": {
            "p50": 50,
            "p75": 42,
            "p90": 32,
            "p95": 24,
            "p99": 9.66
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
          "cacheHitRate": 0.8291724693109098,
          "streamCancellation": true,
          "throughput": {
            "p50": 168.5,
            "p75": 130.75,
            "p90": 88,
            "p95": 62.35,
            "p99": 22.87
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
          "cacheHitRate": 0.856519306985772,
          "streamCancellation": true,
          "throughput": {
            "p50": 33,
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
          "cacheHitRate": 0.9475141526477489,
          "streamCancellation": false,
          "throughput": {
            "p50": 84,
            "p75": 61,
            "p90": 43,
            "p95": 35,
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
          "cacheHitRate": 0.7108043643815667,
          "streamCancellation": false,
          "throughput": {
            "p50": 46,
            "p75": 38,
            "p90": 31,
            "p95": 28,
            "p99": 20.54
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
          "cacheHitRate": 0.06014816862342341,
          "streamCancellation": true,
          "throughput": {
            "p50": 88,
            "p75": 60,
            "p90": 42,
            "p95": 35,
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
          "cacheHitRate": 0.6719155687127586,
          "streamCancellation": true,
          "throughput": {
            "p50": 71,
            "p75": 59,
            "p90": 45,
            "p95": 34.95,
            "p99": 10.57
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
            "p75": 52,
            "p90": 30,
            "p95": 21,
            "p99": 15.3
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
          "cacheHitRate": 0.5449164395140745,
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
          "cacheHitRate": 0.05890569934021799,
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
          "cacheHitRate": 0.18207429038235903,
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
          "cacheHitRate": 0.22733529472357938,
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
          "cacheHitRate": 0.21093806620103622,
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
          "cacheHitRate": 0.16748170466877085,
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
          "cacheHitRate": 0.021580820153039186,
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
          "cacheHitRate": 0.3315153876788034,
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
          "cacheHitRate": 0.06171306505872119,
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
          "cacheHitRate": 0.09784344260482991,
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
          "cacheHitRate": 0.23792410270425293,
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
          "cacheHitRate": 0.11576059986622639,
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
          "cacheHitRate": 0.5350878813883388,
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
          "cacheHitRate": 0.20363486258717137,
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
          "cacheHitRate": 0.6542762382889967,
          "streamCancellation": true,
          "throughput": {
            "p50": 88,
            "p75": 68,
            "p90": 52,
            "p95": 42,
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
          "cacheHitRate": 0.7637807926350676,
          "streamCancellation": true,
          "throughput": {
            "p50": 91,
            "p75": 62,
            "p90": 44,
            "p95": 33,
            "p99": 16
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
          "cacheHitRate": 0.7766037716653524,
          "streamCancellation": true,
          "throughput": {
            "p50": 209,
            "p75": 130,
            "p90": 92.7,
            "p95": 78.35,
            "p99": 49.41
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
          "cacheHitRate": 0.8044732159075475,
          "streamCancellation": false,
          "throughput": {
            "p50": 49,
            "p75": 43,
            "p90": 35,
            "p95": 29,
            "p99": 19.12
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
          "cacheHitRate": 0.7976011022656769,
          "streamCancellation": true,
          "throughput": {
            "p50": 42,
            "p75": 28,
            "p90": 25,
            "p95": 23,
            "p99": 19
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
          "cacheHitRate": 0.949161017951807,
          "streamCancellation": false,
          "throughput": {
            "p50": 45,
            "p75": 38,
            "p90": 26,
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
          "cacheHitRate": 0.75715144296648,
          "streamCancellation": true,
          "throughput": {
            "p50": 33,
            "p75": 28,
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
          "cacheHitRate": 0.8644985227742986,
          "streamCancellation": true,
          "throughput": {
            "p50": 52,
            "p75": 42,
            "p90": 33,
            "p95": 29,
            "p99": 20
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
          "streamCancellation": true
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
          "cacheHitRate": 0.9544899592875195,
          "streamCancellation": false,
          "throughput": {
            "p50": 98,
            "p75": 78,
            "p90": 51.2,
            "p95": 36.6,
            "p99": 13.56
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
          "cacheHitRate": 0.9101154527253132,
          "streamCancellation": true,
          "throughput": {
            "p50": 47,
            "p75": 38,
            "p90": 29,
            "p95": 21.15,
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
            "p50": 64,
            "p75": 44,
            "p90": 31,
            "p95": 24,
            "p99": 13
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
          "cacheHitRate": 0.8462503385151682,
          "streamCancellation": true,
          "throughput": {
            "p50": 59,
            "p75": 32,
            "p90": 19,
            "p95": 14,
            "p99": 8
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
          "cacheHitRate": 0.28181166163604043,
          "streamCancellation": true,
          "throughput": {
            "p50": 64,
            "p75": 55,
            "p90": 46,
            "p95": 41,
            "p99": 33.06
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
          "cacheHitRate": 0.8429954806414366,
          "streamCancellation": false,
          "throughput": {
            "p50": 85,
            "p75": 68,
            "p90": 47.6,
            "p95": 40.65,
            "p99": 24.52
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
          "cacheHitRate": 0.872661230273828,
          "streamCancellation": true,
          "throughput": {
            "p50": 37,
            "p75": 32,
            "p90": 26,
            "p95": 16.8,
            "p99": 5.64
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
          "cacheHitRate": 0.5506290248860566,
          "streamCancellation": true,
          "throughput": {
            "p50": 71,
            "p75": 55,
            "p90": 45,
            "p95": 38,
            "p99": 27.94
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
          "cacheHitRate": 0.704357471566308,
          "streamCancellation": true,
          "throughput": {
            "p50": 123,
            "p75": 110,
            "p90": 92,
            "p95": 74,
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
          "cacheHitRate": 0.37218965387115027,
          "streamCancellation": false,
          "throughput": {
            "p50": 50,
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
          "cacheHitRate": 0.8040454891741785,
          "streamCancellation": true,
          "throughput": {
            "p50": 52,
            "p75": 34,
            "p90": 6,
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
          "cacheHitRate": 0.9396502492902963,
          "streamCancellation": true,
          "throughput": {
            "p50": 75,
            "p75": 67.5,
            "p90": 63,
            "p95": 55.1,
            "p99": 43.66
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
          "cacheHitRate": 0.5912181977668023,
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
          "cacheHitRate": 0.8891375692655885,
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
          "cacheHitRate": 0.769661600767537,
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
          "cacheHitRate": 0.8187126289108052,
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
          "cacheHitRate": 0.8493641170660405,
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
          "cacheHitRate": 0.8756732076292002,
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
          "cacheHitRate": 0.8332789372768332,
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
          "cacheHitRate": 0.748060945976176,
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
          "cacheHitRate": 0.7408769772425927,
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
          "cacheHitRate": 0.7027432549755217,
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
          "cacheHitRate": 0.8338097219534598,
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
          "cacheHitRate": 0.814972346686539,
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
          "cacheHitRate": 0.7338589305733226,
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
          "cacheHitRate": 0.8694793283384924,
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
          "cacheHitRate": 0.8095651851756689,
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
          "cacheHitRate": 0.18587321707604304,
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
          "cacheHitRate": 0.876089238593204,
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
          "cacheHitRate": 0.5955983475298545,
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
          "cacheHitRate": 0.09651721998213081,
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
          "cacheHitRate": 0.07127454335195169,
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
          "cacheHitRate": 0.5339175293975891,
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
          "cacheHitRate": 0.6975502388663096,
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
          "cacheHitRate": 0.7781469875291318,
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
          "cacheHitRate": 0.4389698262993229,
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
          "cacheHitRate": 0.8028149650984644,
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
          "cacheHitRate": 0.19607617347176665,
          "streamCancellation": false,
          "throughput": {
            "p50": 92,
            "p75": 56,
            "p90": 33,
            "p95": 22,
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
          "cacheHitRate": 0.585098114903252,
          "streamCancellation": true,
          "throughput": {
            "p50": 61,
            "p75": 47,
            "p90": 36,
            "p95": 29,
            "p99": 16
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
          "cacheHitRate": 0.3956466906258425,
          "streamCancellation": true,
          "throughput": {
            "p50": 39,
            "p75": 30,
            "p90": 23,
            "p95": 18,
            "p99": 12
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
          "cacheHitRate": 0.5323537212027847,
          "streamCancellation": true,
          "throughput": {
            "p50": 23,
            "p75": 20,
            "p90": 17,
            "p95": 15,
            "p99": 9.72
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
          "cacheHitRate": 0.25815905176280085,
          "streamCancellation": false,
          "throughput": {
            "p50": 85,
            "p75": 63,
            "p90": 48,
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
          "cacheHitRate": 0.46117226496270197,
          "streamCancellation": true,
          "throughput": {
            "p50": 48,
            "p75": 39,
            "p90": 31,
            "p95": 27,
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
          "cacheHitRate": 0.26153477697937016,
          "streamCancellation": true,
          "throughput": {
            "p50": 36,
            "p75": 24,
            "p90": 16,
            "p95": 12,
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
          "cacheHitRate": 0.1435998152487363,
          "streamCancellation": true,
          "throughput": {
            "p50": 68,
            "p75": 40,
            "p90": 23,
            "p95": 16,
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
          "cacheHitRate": 0.31568275975939425,
          "streamCancellation": true,
          "throughput": {
            "p50": 48,
            "p75": 38,
            "p90": 29,
            "p95": 24,
            "p99": 15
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
            "p50": 31,
            "p75": 24,
            "p90": 20,
            "p95": 18,
            "p99": 10.89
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
          "cacheHitRate": 0.3489375785584265,
          "streamCancellation": false,
          "throughput": {
            "p50": 23,
            "p75": 12,
            "p90": 8,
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
            "p90": 15,
            "p95": 13,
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
            "p50": 30,
            "p75": 23,
            "p90": 17,
            "p95": 14,
            "p99": 7.64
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
          "cacheHitRate": 0.2894514928291815,
          "streamCancellation": true,
          "throughput": {
            "p50": 125,
            "p75": 99,
            "p90": 77,
            "p95": 65,
            "p99": 40.77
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
            "p75": 112.25,
            "p90": 70.1,
            "p95": 51,
            "p99": 30.21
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
          "cacheHitRate": 0.5627188942730302,
          "streamCancellation": true,
          "throughput": {
            "p50": 212,
            "p75": 182,
            "p90": 146,
            "p95": 121,
            "p99": 80.23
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
          "cacheHitRate": 0.14659224120686343,
          "streamCancellation": false,
          "throughput": {
            "p50": 47,
            "p75": 41.75,
            "p90": 37.7,
            "p95": 34.35,
            "p99": 28.41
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
          "cacheHitRate": 0.5858143197993522,
          "streamCancellation": false,
          "throughput": {
            "p50": 136,
            "p75": 109,
            "p90": 74.7,
            "p95": 51.35,
            "p99": 35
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
          "cacheHitRate": 0.9643379366763999,
          "streamCancellation": false,
          "throughput": {
            "p50": 86,
            "p75": 69,
            "p90": 57,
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
          "cacheHitRate": 0.9457824532403569,
          "streamCancellation": true,
          "throughput": {
            "p50": 71,
            "p75": 52,
            "p90": 37,
            "p95": 28,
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
          "cacheHitRate": 0.962337834230558,
          "streamCancellation": false,
          "throughput": {
            "p50": 107,
            "p75": 88,
            "p90": 74,
            "p95": 67,
            "p99": 52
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
          "cacheHitRate": 0.8934778922882841,
          "streamCancellation": true,
          "throughput": {
            "p50": 161,
            "p75": 135,
            "p90": 114,
            "p95": 100,
            "p99": 52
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
          "cacheHitRate": 0.5551379440935087,
          "streamCancellation": false,
          "throughput": {
            "p50": 92,
            "p75": 69,
            "p90": 50,
            "p95": 40,
            "p99": 20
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
          "cacheHitRate": 0.6114985768785888,
          "streamCancellation": true,
          "throughput": {
            "p50": 146,
            "p75": 114,
            "p90": 93,
            "p95": 80,
            "p99": 50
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
          "cacheHitRate": 0.933127633770502,
          "streamCancellation": true,
          "throughput": {
            "p50": 65,
            "p75": 31,
            "p90": 19,
            "p95": 15,
            "p99": 9.91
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
          "cacheHitRate": 0.545343777975831,
          "streamCancellation": false,
          "throughput": {
            "p50": 34,
            "p75": 24,
            "p90": 14,
            "p95": 10,
            "p99": 6.89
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
          "cacheHitRate": 0.9136257871640899,
          "streamCancellation": false,
          "throughput": {
            "p50": 190,
            "p75": 137,
            "p90": 96,
            "p95": 68,
            "p99": 20.71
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
          "cacheHitRate": 0.9207266684757931,
          "streamCancellation": false,
          "throughput": {
            "p50": 129,
            "p75": 58,
            "p90": 8.1,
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
          "cacheHitRate": 0.9291040175940688,
          "streamCancellation": true,
          "throughput": {
            "p50": 139,
            "p75": 88,
            "p90": 66,
            "p95": 56,
            "p99": 39.88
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
          "cacheHitRate": 0.546049373014947,
          "streamCancellation": true,
          "throughput": {
            "p50": 104.5,
            "p75": 64,
            "p90": 45.7,
            "p95": 40.4,
            "p99": 26.28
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
          "cacheHitRate": 0.8810577411274767,
          "streamCancellation": false,
          "throughput": {
            "p50": 216,
            "p75": 106,
            "p90": 61,
            "p95": 48,
            "p99": 30.66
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
          "cacheHitRate": 0.8436205415294636,
          "streamCancellation": true,
          "throughput": {
            "p50": 22,
            "p75": 11,
            "p90": 4,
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
          "cacheHitRate": 0.8165691356659568,
          "streamCancellation": true,
          "throughput": {
            "p50": 171,
            "p75": 121.25,
            "p90": 87,
            "p95": 70,
            "p99": 39.89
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
          "cacheHitRate": 0.8351948008930916,
          "streamCancellation": true,
          "throughput": {
            "p50": 32,
            "p75": 21,
            "p90": 12,
            "p95": 8,
            "p99": 3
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
          "cacheHitRate": 0.7741350732477634,
          "streamCancellation": true,
          "throughput": {
            "p50": 38,
            "p75": 18,
            "p90": 9,
            "p95": 6,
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
          "cacheHitRate": 0.7894440825182996,
          "streamCancellation": true,
          "throughput": {
            "p50": 82,
            "p75": 56.5,
            "p90": 31,
            "p95": 16,
            "p99": 10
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
          "cacheHitRate": 0.8694252596112523,
          "streamCancellation": true,
          "throughput": {
            "p50": 70,
            "p75": 40,
            "p90": 24.2,
            "p95": 16,
            "p99": 2.02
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
          "cacheHitRate": 0.52359545873806,
          "streamCancellation": true,
          "throughput": {
            "p50": 48,
            "p75": 40,
            "p90": 33,
            "p95": 27,
            "p99": 12.91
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
            "p50": 36.5,
            "p75": 28,
            "p90": 13,
            "p95": 9.15,
            "p99": 7.83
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
            "p50": 24,
            "p75": 13,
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
          "cacheHitRate": 0.37723998120902213,
          "streamCancellation": false,
          "throughput": {
            "p50": 40,
            "p75": 35,
            "p90": 29,
            "p95": 25,
            "p99": 12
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
          "cacheHitRate": 0.10612616292002784,
          "streamCancellation": true,
          "throughput": {
            "p50": 30,
            "p75": 24,
            "p90": 19,
            "p95": 13.85,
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
          "cacheHitRate": 0.7949288930437862,
          "streamCancellation": false,
          "throughput": {
            "p50": 108,
            "p75": 85,
            "p90": 68.8,
            "p95": 56,
            "p99": 37.74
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
          "cacheHitRate": 0.36016721979945404,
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
          "cacheHitRate": 0.8853597457507943,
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
          "cacheHitRate": 0.18252622809821745,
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
          "cacheHitRate": 0.28127651452564306,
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
          "cacheHitRate": 0.415224671883819,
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
          "cacheHitRate": 0.4511014617950048,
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
          "cacheHitRate": 0.4612414455616297,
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
          "cacheHitRate": 0.1722707906269855,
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
          "cacheHitRate": 0.48524524852581163,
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
          "cacheHitRate": 0.5481623689924234,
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
          "cacheHitRate": 0.4305592824095887,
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
          "cacheHitRate": 0.5576764306796993,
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
          "cacheHitRate": 0.7246923639913967,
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
          "cacheHitRate": 0.5226050539718874,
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
          "cacheHitRate": 0.34333702899479174,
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
          "cacheHitRate": 0.3842756057507826,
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
          "cacheHitRate": 0.598810227413514,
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
          "cacheHitRate": 0.6087047529291508,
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
          "cacheHitRate": 0.6214801115772313,
          "streamCancellation": false,
          "throughput": {
            "p50": 15,
            "p75": 12,
            "p90": 9,
            "p95": 7,
            "p99": 4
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
          "cacheHitRate": 0.6046457386204781,
          "streamCancellation": true,
          "throughput": {
            "p50": 18,
            "p75": 15,
            "p90": 12,
            "p95": 10,
            "p99": 7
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
          "cacheHitRate": 0.7347494214425747,
          "streamCancellation": true,
          "throughput": {
            "p50": 19,
            "p75": 15,
            "p90": 12,
            "p95": 9,
            "p99": 6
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
          "cacheHitRate": 0.6497429729534159,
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
          "cacheHitRate": 0.5535631390383604,
          "streamCancellation": true,
          "throughput": {
            "p50": 48,
            "p75": 31,
            "p90": 20,
            "p95": 12,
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
            "p50": 51,
            "p75": 37,
            "p90": 26,
            "p95": 21,
            "p99": 12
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
            "p50": 86,
            "p75": 62,
            "p90": 42,
            "p95": 33,
            "p99": 17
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
          "cacheHitRate": 0.23080899114246964,
          "streamCancellation": false,
          "throughput": {
            "p50": 71,
            "p75": 55,
            "p90": 36,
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
          "cacheHitRate": 0.34188190212309205,
          "streamCancellation": true,
          "throughput": {
            "p50": 68,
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
          "cacheHitRate": 0.21931389300936965,
          "streamCancellation": true,
          "throughput": {
            "p50": 75,
            "p75": 53,
            "p90": 42.6,
            "p95": 33.9,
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
          "cacheHitRate": 0.1518798965719359,
          "streamCancellation": true,
          "throughput": {
            "p50": 63,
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
          "cacheHitRate": 0.43728529875357874,
          "streamCancellation": true,
          "throughput": {
            "p50": 74,
            "p75": 57,
            "p90": 41,
            "p95": 32,
            "p99": 18.12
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
          "cacheHitRate": 0.4861509289960891,
          "streamCancellation": true,
          "throughput": {
            "p50": 18,
            "p75": 12,
            "p90": 9,
            "p95": 8,
            "p99": 6.31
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
            "p50": 50,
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
            "p50": 140,
            "p75": 95,
            "p90": 58,
            "p95": 40,
            "p99": 25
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
            "p50": 398,
            "p75": 360.5,
            "p90": 296.4,
            "p95": 248.8,
            "p99": 89.83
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
          "cacheHitRate": 0.32119101586434123,
          "streamCancellation": false,
          "throughput": {
            "p50": 429,
            "p75": 264,
            "p90": 160,
            "p95": 121,
            "p99": 69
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
          "cacheHitRate": 0.4272406973012135,
          "streamCancellation": false,
          "throughput": {
            "p50": 215,
            "p75": 162,
            "p90": 132.7,
            "p95": 115,
            "p99": 55.88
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
          "cacheHitRate": 0.06092796422253264,
          "streamCancellation": false,
          "throughput": {
            "p50": 20,
            "p75": 15,
            "p90": 8,
            "p95": 7,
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
          "cacheHitRate": 0.3528721307713392,
          "streamCancellation": true,
          "throughput": {
            "p50": 152,
            "p75": 114,
            "p90": 79,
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
          "cacheHitRate": 0.45515773952916766,
          "streamCancellation": false,
          "throughput": {
            "p50": 61.5,
            "p75": 45.75,
            "p90": 38.3,
            "p95": 34,
            "p99": 28.15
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
          "cacheHitRate": 0.7575330142062093,
          "streamCancellation": true,
          "throughput": {
            "p50": 292,
            "p75": 170.5,
            "p90": 99,
            "p95": 87,
            "p99": 63.78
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
          "cacheHitRate": 0.7877588464819979,
          "streamCancellation": false,
          "throughput": {
            "p50": 197,
            "p75": 134,
            "p90": 88,
            "p95": 67,
            "p99": 31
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
          "cacheHitRate": 0.47598138269096973,
          "streamCancellation": true,
          "throughput": {
            "p50": 305.5,
            "p75": 228,
            "p90": 132,
            "p95": 111.3,
            "p99": 64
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
          "cacheHitRate": 0.5823093431066646,
          "streamCancellation": true,
          "throughput": {
            "p50": 128.5,
            "p75": 110,
            "p90": 75.4,
            "p95": 53,
            "p99": 32.37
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
          "cacheHitRate": 0.705534444770064,
          "streamCancellation": true,
          "throughput": {
            "p50": 125,
            "p75": 98,
            "p90": 69.2,
            "p95": 52,
            "p99": 26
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
          "cacheHitRate": 0.8081140933941822,
          "streamCancellation": true,
          "throughput": {
            "p50": 424,
            "p75": 315,
            "p90": 272,
            "p95": 234.15,
            "p99": 107.61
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
          "cacheHitRate": 0.5378980341942791,
          "streamCancellation": false,
          "throughput": {
            "p50": 288,
            "p75": 185,
            "p90": 118,
            "p95": 90,
            "p99": 45.91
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
          "cacheHitRate": 0.7188837531423878,
          "streamCancellation": true,
          "throughput": {
            "p50": 159,
            "p75": 141,
            "p90": 119,
            "p95": 103.8,
            "p99": 64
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
          "cacheHitRate": 0.4977574318490934,
          "streamCancellation": false,
          "throughput": {
            "p50": 98,
            "p75": 83,
            "p90": 67,
            "p95": 56,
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
          "cacheHitRate": 0.41031334199715375,
          "streamCancellation": true,
          "throughput": {
            "p50": 124,
            "p75": 91,
            "p90": 68,
            "p95": 56,
            "p99": 40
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
          "cacheHitRate": 0.9649558604969316,
          "streamCancellation": false,
          "throughput": {
            "p50": 74,
            "p75": 52,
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
          "cacheHitRate": 0.9508500677207388,
          "streamCancellation": false,
          "throughput": {
            "p50": 74,
            "p75": 52,
            "p90": 35,
            "p95": 23,
            "p99": 10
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
          "cacheHitRate": 0.5362222594350524,
          "streamCancellation": true,
          "throughput": {
            "p50": 39,
            "p75": 31,
            "p90": 24,
            "p95": 20,
            "p99": 12.96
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
          "cacheHitRate": 0.5673585957000471,
          "streamCancellation": true,
          "throughput": {
            "p50": 39,
            "p75": 34.25,
            "p90": 28.3,
            "p95": 24,
            "p99": 19.66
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
          "cacheHitRate": 0.1977106153894668,
          "streamCancellation": true,
          "throughput": {
            "p50": 47,
            "p75": 34.75,
            "p90": 29,
            "p95": 27,
            "p99": 19.55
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
          "cacheHitRate": 0.6095012298560794,
          "streamCancellation": false,
          "throughput": {
            "p50": 58,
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
          "cacheHitRate": 0.5765991507354963,
          "streamCancellation": true,
          "throughput": {
            "p50": 91,
            "p75": 64,
            "p90": 47,
            "p95": 38,
            "p99": 25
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
          "cacheHitRate": 0.49155892199800366,
          "streamCancellation": true,
          "throughput": {
            "p50": 56,
            "p75": 46,
            "p90": 38,
            "p95": 33,
            "p99": 25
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
          "cacheHitRate": 0.7526938908489168,
          "streamCancellation": true,
          "throughput": {
            "p50": 53,
            "p75": 24,
            "p90": 16,
            "p95": 15,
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
          "cacheHitRate": 0.4830441898916272,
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
          "cacheHitRate": 0.48113088890792566,
          "streamCancellation": true,
          "throughput": {
            "p50": 38,
            "p75": 28,
            "p90": 22,
            "p95": 15,
            "p99": 8.2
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
          "cacheHitRate": 0.5547219610178448,
          "streamCancellation": false,
          "throughput": {
            "p50": 21.5,
            "p75": 19,
            "p90": 16,
            "p95": 15.25,
            "p99": 8.3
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
          "cacheHitRate": 0.7348766426189365,
          "streamCancellation": true,
          "throughput": {
            "p50": 29,
            "p75": 24,
            "p90": 19,
            "p95": 16,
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
          "cacheHitRate": 0.6378414106668663,
          "streamCancellation": true,
          "throughput": {
            "p50": 59,
            "p75": 41,
            "p90": 27,
            "p95": 23.35,
            "p99": 17.27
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
          "cacheHitRate": 0.8733114019097391,
          "streamCancellation": true,
          "throughput": {
            "p50": 24,
            "p75": 12,
            "p90": 6,
            "p95": 5,
            "p99": 3.36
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
          "cacheHitRate": 0.8432895827364737,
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
          "cacheHitRate": 0.822025394394442,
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
          "cacheHitRate": 0.8036266701375141,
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
          "cacheHitRate": 0.8842397701929726,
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
          "cacheHitRate": 0.8835869605901825,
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
          "cacheHitRate": 0.8762258971290439,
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
          "cacheHitRate": 0.8184967187763468,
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
          "cacheHitRate": 0.8417433461969029,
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
          "cacheHitRate": 0.4715303520652396,
          "streamCancellation": true,
          "throughput": {
            "p50": 32,
            "p75": 19,
            "p90": 11,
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
          "cacheHitRate": 0.6419459735570009,
          "streamCancellation": false,
          "throughput": {
            "p50": 20,
            "p75": 17,
            "p90": 14,
            "p95": 12,
            "p99": 8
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
          "cacheHitRate": 0.6622351520337609,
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
          "cacheHitRate": 0.9222531889478566,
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
          "cacheHitRate": 0.946326026351603,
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
          "cacheHitRate": 0.7767601827953848,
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
          "cacheHitRate": 0.624370828020751,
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
          "cacheHitRate": 0.869648572191651,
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
            "p50": 19,
            "p75": 14,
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
            "p50": 16,
            "p75": 13,
            "p90": 10,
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
            "p90": 11,
            "p95": 7,
            "p99": 4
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
          "cacheHitRate": 0.5311686310750795,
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
          "cacheHitRate": 0.3956422512627285,
          "streamCancellation": true,
          "throughput": {
            "p50": 21,
            "p75": 14,
            "p90": 12,
            "p95": 10,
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
          "cacheHitRate": 0.8785839272845117,
          "streamCancellation": false,
          "throughput": {
            "p50": 80.5,
            "p75": 57,
            "p90": 42,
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
            "p99": 46.12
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
          "cacheHitRate": 0.48589022024358414,
          "streamCancellation": true,
          "throughput": {
            "p50": 48,
            "p75": 43,
            "p90": 39,
            "p95": 38,
            "p99": 29.68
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
          "cacheHitRate": 0.2537708384581926,
          "streamCancellation": true,
          "throughput": {
            "p50": 91,
            "p75": 83,
            "p90": 68,
            "p95": 58,
            "p99": 43.07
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
          "cacheHitRate": 0.035461456432639045,
          "streamCancellation": true,
          "throughput": {
            "p50": 36,
            "p75": 26,
            "p90": 17,
            "p95": 15,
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
          "cacheHitRate": 0.3210800145480739,
          "streamCancellation": true,
          "throughput": {
            "p50": 48,
            "p75": 42,
            "p90": 38,
            "p95": 35,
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
          "cacheHitRate": 0.3873972365144692,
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
          "cacheHitRate": 0.9374450418069937,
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
          "cacheHitRate": 0.9090372312091467,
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
          "cacheHitRate": 0.9437420914187932,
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
          "cacheHitRate": 0.5846781234179873,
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
          "cacheHitRate": 0.5875410792448565,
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
          "cacheHitRate": 0.010610798031746546,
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
          "cacheHitRate": 0.16068338537766727,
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
          "cacheHitRate": 0.04180967455453443,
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
          "cacheHitRate": 0.6723831724044981,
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
          "cacheHitRate": 0.875569378701405,
          "streamCancellation": false,
          "throughput": {
            "p50": 155,
            "p75": 83.5,
            "p90": 42.2,
            "p95": 33,
            "p99": 22.82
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
          "cacheHitRate": 0.9407962876126867,
          "streamCancellation": true,
          "throughput": {
            "p50": 99,
            "p75": 64,
            "p90": 47,
            "p95": 38,
            "p99": 31.27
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
          "cacheHitRate": 0.7831356139367011,
          "streamCancellation": true,
          "throughput": {
            "p50": 172,
            "p75": 122,
            "p90": 88,
            "p95": 66,
            "p99": 35.11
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
          "cacheHitRate": 0.23604728613440942,
          "streamCancellation": true,
          "throughput": {
            "p50": 485,
            "p75": 394,
            "p90": 334,
            "p95": 294,
            "p99": 205.54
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
            "p50": 265,
            "p75": 198,
            "p90": 154,
            "p95": 131.55,
            "p99": 78
          }
        }
      ]
    }
  ],
  "refreshedAt": "2026-11-28T15:02:32.759Z"
};
