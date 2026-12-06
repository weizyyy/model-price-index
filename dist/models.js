window.OPEN_MODEL_DATA = {
  "weekThrough": "2026-12-05",
  "pricingDate": "2026-12-06",
  "models": [
    {
      "id": "deepseek/deepseek-v4.1-flash-1017",
      "name": "DeepSeek V4.1 Flash 1017",
      "rank": 1,
      "volume": "97.4T",
      "endpoints": [
        {
          "provider": "Sail Research",
          "tag": "sail-research/fp4/us",
          "tier": null,
          "rates": [
            0.02,
            0.001,
            0.2
          ],
          "status": -5,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "8f31c510-c6ab-4ce3-9c0d-162d2d78fe02",
          "cacheHitRate": 0,
          "streamCancellation": true
        },
        {
          "provider": "Sail Research",
          "tag": "sail-research/fp4",
          "tier": null,
          "rates": [
            0.02,
            0.001,
            0.2
          ],
          "status": -5,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "a79e9269-183e-4bf8-8d54-6f667d8be0b0",
          "cacheHitRate": 0,
          "streamCancellation": true
        },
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
          "endpointId": "913e3d9a-dc7e-4e84-b892-35169efa3de3",
          "cacheHitRate": 0.9260872122566237,
          "streamCancellation": true,
          "throughput": {
            "p50": 162,
            "p75": 122,
            "p90": 88,
            "p95": 68,
            "p99": 37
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
          "endpointId": "47b37868-a457-4ad1-ad10-fe9caa270ae4",
          "cacheHitRate": 0.8212373127732969,
          "streamCancellation": true,
          "throughput": {
            "p50": 55,
            "p75": 34,
            "p90": 21,
            "p95": 16,
            "p99": 7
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
          "endpointId": "0b9ff844-f426-4954-93e9-ff58f6c7cfcd",
          "cacheHitRate": 0.7893729802202655,
          "streamCancellation": false,
          "throughput": {
            "p50": 91,
            "p75": 70,
            "p90": 51,
            "p95": 42,
            "p99": 23
          }
        },
        {
          "provider": "Cohere",
          "tag": "cohere/fp8",
          "tier": null,
          "rates": [
            0.045,
            0.0025,
            0.27
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "448020c2-5922-46c6-b994-849a58da32d8",
          "cacheHitRate": 0.9178255983204452,
          "streamCancellation": true,
          "throughput": {
            "p50": 106,
            "p75": 89,
            "p90": 76,
            "p95": 64,
            "p99": 40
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
          "endpointId": "91aeefa7-9cc4-4935-9f11-84e016617eca",
          "cacheHitRate": 0.8533505674802319,
          "streamCancellation": true,
          "throughput": {
            "p50": 321,
            "p75": 233,
            "p90": 143,
            "p95": 89,
            "p99": 27
          }
        },
        {
          "provider": "Tenstorrent",
          "tag": "tenstorrent/fp8",
          "tier": null,
          "rates": [
            0.051,
            0.0021,
            0.25
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "5e82002e-2a82-4c83-accd-d39ace4d0d87",
          "cacheHitRate": 0.9421054758193438,
          "streamCancellation": false,
          "throughput": {
            "p50": 71,
            "p75": 53,
            "p90": 35,
            "p95": 27,
            "p99": 14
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
          "endpointId": "e768a23f-2848-4af0-a7c0-c02cf79ed41c",
          "cacheHitRate": 0.9314651734916575,
          "streamCancellation": true,
          "throughput": {
            "p50": 135,
            "p75": 109,
            "p90": 87,
            "p95": 74,
            "p99": 48.91
          }
        },
        {
          "provider": "Relace",
          "tag": "relace/fp4",
          "tier": null,
          "rates": [
            0.06,
            0.0015,
            0.25
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "485d24f3-be58-4b01-b08e-62f7b9f1f6ac",
          "cacheHitRate": 0.9378754640305643,
          "streamCancellation": true,
          "throughput": {
            "p50": 178,
            "p75": 128,
            "p90": 97,
            "p95": 79,
            "p99": 49.91
          }
        },
        {
          "provider": "Pearl Research",
          "tag": "pearl-research/fp4",
          "tier": null,
          "rates": [
            0.06,
            0.003,
            0.3
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "e9ec4131-d517-4d00-8e5f-6232001de29e",
          "cacheHitRate": 0.9321357113006988,
          "streamCancellation": false,
          "throughput": {
            "p50": 144,
            "p75": 87,
            "p90": 57,
            "p95": 44,
            "p99": 28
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
          "endpointId": "66d4851d-7738-4948-9d40-2ab6dc54f895",
          "cacheHitRate": 0.9358066719918833,
          "streamCancellation": true,
          "throughput": {
            "p50": 176,
            "p75": 133,
            "p90": 95,
            "p95": 73,
            "p99": 34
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
          "privacy": "private",
          "endpointId": "04b524a4-a552-4160-9294-5f0b6afac29c",
          "cacheHitRate": 0.9449745945266178,
          "streamCancellation": false,
          "throughput": {
            "p50": 126,
            "p75": 93,
            "p90": 71,
            "p95": 61,
            "p99": 44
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
          "provider": "StreamLake",
          "tag": "streamlake/fp8",
          "tier": null,
          "rates": [
            0.075,
            0.0015,
            0.3
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "c26e4e2a-a739-4930-b69e-c454c9d4ae21",
          "cacheHitRate": 0.9770903672487663,
          "streamCancellation": true,
          "throughput": {
            "p50": 98,
            "p75": 66,
            "p90": 45,
            "p95": 34,
            "p99": 16.91
          }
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
          "endpointId": "db9c5571-00d1-4cb9-a8b1-4c99f6e3de87",
          "cacheHitRate": 0.939658928597885,
          "streamCancellation": true,
          "throughput": {
            "p50": 99,
            "p75": 67,
            "p90": 42,
            "p95": 30,
            "p99": 11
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
          "endpointId": "fab84a92-0dba-4e03-a334-79d7c9c233c6",
          "cacheHitRate": 0.9644939280884813,
          "streamCancellation": true,
          "throughput": {
            "p50": 112,
            "p75": 79,
            "p90": 56,
            "p95": 48,
            "p99": 28
          }
        },
        {
          "provider": "InferenceNet",
          "tag": "inference-net/us",
          "tier": null,
          "rates": [
            0.08,
            0.008,
            0.635
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "a74ca7c9-69a5-461d-ad10-93e3c04267b9",
          "cacheHitRate": 0.8971308216540314,
          "streamCancellation": true,
          "throughput": {
            "p50": 118,
            "p75": 98,
            "p90": 83,
            "p95": 75,
            "p99": 58
          }
        },
        {
          "provider": "InferenceNet",
          "tag": "inference-net/fp8",
          "tier": null,
          "rates": [
            0.08,
            0.008,
            0.635
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "4231aea9-73af-4a2f-bd14-660b1d8b13b2",
          "cacheHitRate": 0.8417627087410667,
          "streamCancellation": true,
          "throughput": {
            "p50": 160,
            "p75": 120,
            "p90": 92,
            "p95": 77,
            "p99": 53
          }
        },
        {
          "provider": "Baidu",
          "tag": "baidu/fp8",
          "tier": null,
          "rates": [
            0.09772,
            0.002094,
            0.39437
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "6b6dd19c-9bdc-4d62-b0ef-5d663bdb3efb",
          "cacheHitRate": 0.8832007608934642,
          "streamCancellation": true,
          "throughput": {
            "p50": 114,
            "p75": 67,
            "p90": 37,
            "p95": 27,
            "p99": 10.83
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
          "endpointId": "a34868e3-d8e3-46c4-acf2-19c86ae3365a",
          "cacheHitRate": 0.9515181063186662,
          "streamCancellation": true,
          "throughput": {
            "p50": 154,
            "p75": 121,
            "p90": 98,
            "p95": 84,
            "p99": 58
          }
        },
        {
          "provider": "Reka",
          "tag": "reka",
          "tier": null,
          "rates": [
            0.1,
            0.003,
            0.5
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "92b83e0c-2db1-40d0-b69a-b36b555c8592",
          "cacheHitRate": 0.9399844399998158,
          "streamCancellation": true,
          "throughput": {
            "p50": 111,
            "p75": 86,
            "p90": 58,
            "p95": 50,
            "p99": 28.84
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
          "endpointId": "80af3df1-c7a8-4988-867a-4bb407304155",
          "cacheHitRate": 0.9533633721249819,
          "streamCancellation": false,
          "throughput": {
            "p50": 131,
            "p75": 90,
            "p90": 62,
            "p95": 49,
            "p99": 29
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
          "status": -2,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "c68208f1-385e-4b1b-b2dd-007afc78497f",
          "cacheHitRate": 0.6056924065375633,
          "streamCancellation": true,
          "throughput": {
            "p50": 116,
            "p75": 88,
            "p90": 69,
            "p95": 58,
            "p99": 36
          }
        },
        {
          "provider": "Doubleword",
          "tag": "doubleword/fp8",
          "tier": null,
          "rates": [
            0.15,
            0.003,
            0.6
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "0952b9e3-8358-4245-b7a1-93e7dafbd81a",
          "cacheHitRate": 0.8957694182516777,
          "streamCancellation": false,
          "throughput": {
            "p50": 176,
            "p75": 112,
            "p90": 82,
            "p95": 66,
            "p99": 39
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
          "endpointId": "9f90ca83-58b7-4ccb-8489-f15175902d5c",
          "cacheHitRate": 0.9274013862419725,
          "streamCancellation": true,
          "throughput": {
            "p50": 138,
            "p75": 107,
            "p90": 78,
            "p95": 62,
            "p99": 34.91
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
          "endpointId": "a65c86b0-a8d7-4692-8559-5dca58395a10",
          "cacheHitRate": 0.8484702255061691,
          "streamCancellation": false,
          "throughput": {
            "p50": 28,
            "p75": 23,
            "p90": 20,
            "p95": 18,
            "p99": 13.08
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
          "endpointId": "60635952-47c7-4106-b40c-2b08c4c92dfd",
          "cacheHitRate": 0.9481498169511682,
          "streamCancellation": true,
          "throughput": {
            "p50": 173,
            "p75": 125,
            "p90": 91,
            "p95": 74,
            "p99": 50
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
          "endpointId": "80ff1ad9-0bb9-4b02-8708-097af3b845de",
          "cacheHitRate": 0.9054716912451937,
          "streamCancellation": true,
          "throughput": {
            "p50": 152,
            "p75": 113,
            "p90": 79,
            "p95": 62,
            "p99": 36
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
          "endpointId": "7be9abfd-5172-47b6-8950-0fc8c98318e6",
          "cacheHitRate": 0.9553952140058631,
          "streamCancellation": false,
          "throughput": {
            "p50": 112,
            "p75": 78,
            "p90": 59,
            "p95": 50,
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
          "endpointId": "2b9b6bb4-dec5-474f-bfc9-7ade62a8f0a4",
          "cacheHitRate": 0.9413508393613765,
          "streamCancellation": false,
          "throughput": {
            "p50": 227,
            "p75": 176,
            "p90": 131,
            "p95": 107,
            "p99": 64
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
          "endpointId": "ca094cda-a75e-4d5f-bb36-4758e79f4d18",
          "cacheHitRate": 0.9628479005701934,
          "streamCancellation": true,
          "throughput": {
            "p50": 184,
            "p75": 126,
            "p90": 86,
            "p95": 67,
            "p99": 33.91
          }
        },
        {
          "provider": "Inceptron",
          "tag": "inceptron/fp4",
          "tier": null,
          "rates": [
            0.2,
            0.006,
            0.8
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "5aeb824f-5c97-4fc2-8a13-d1ccb8efefa1",
          "cacheHitRate": 0.9552733809919175,
          "streamCancellation": false,
          "throughput": {
            "p50": 116,
            "p75": 89,
            "p90": 67,
            "p95": 55,
            "p99": 30
          }
        },
        {
          "provider": "Ionstream",
          "tag": "ionstream",
          "tier": null,
          "rates": [
            0.21,
            0.007,
            0.62
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "97877a2b-db8c-463c-be76-91fe6a7ecd64",
          "cacheHitRate": 0.9403529316462749,
          "streamCancellation": true,
          "throughput": {
            "p50": 189,
            "p75": 141,
            "p90": 103,
            "p95": 85,
            "p99": 49.91
          }
        },
        {
          "provider": "Crusoe",
          "tag": "crusoe/fp8",
          "tier": null,
          "rates": [
            0.2117,
            0.00511,
            0.876
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "79433609-9bff-4ceb-b5c4-59b9884749ca",
          "cacheHitRate": 0.9162547552121812,
          "streamCancellation": true,
          "throughput": {
            "p50": 199,
            "p75": 150,
            "p90": 113,
            "p95": 91,
            "p99": 64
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
          "endpointId": "e167a1ce-ba84-4bb7-8b22-e1eca28af948",
          "cacheHitRate": 0.34576043578029875,
          "streamCancellation": true,
          "throughput": {
            "p50": 140,
            "p75": 88,
            "p90": 56,
            "p95": 41,
            "p99": 14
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
          "endpointId": "c761fd08-36e0-4e18-9b6e-c5702325fe7e",
          "cacheHitRate": 0.7363769669594111,
          "streamCancellation": false,
          "throughput": {
            "p50": 162,
            "p75": 119.25,
            "p90": 84.2,
            "p95": 52.6,
            "p99": 36.86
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
          "endpointId": "edae2c86-a199-447d-83fb-11f5dcac70b3",
          "cacheHitRate": 0.9588481103349618,
          "streamCancellation": true,
          "throughput": {
            "p50": 170,
            "p75": 131,
            "p90": 97,
            "p95": 78,
            "p99": 50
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
          "endpointId": "b8838c17-f04e-4a23-899f-fe10442f467c",
          "cacheHitRate": 0.9488418637736352,
          "streamCancellation": false,
          "throughput": {
            "p50": 238,
            "p75": 179,
            "p90": 125,
            "p95": 90,
            "p99": 40.27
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
          "endpointId": "a3a78120-bb56-4725-b56d-153bac01cc03",
          "cacheHitRate": 0.9425278637307989,
          "streamCancellation": false,
          "throughput": {
            "p50": 112,
            "p75": 95,
            "p90": 79,
            "p95": 67,
            "p99": 44
          }
        },
        {
          "provider": "Nebius",
          "tag": "nebius/fp4",
          "tier": null,
          "rates": [
            0.3,
            0.006,
            1.2
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "a2e0601b-7262-49a7-b60b-3f2a4eb336ab",
          "cacheHitRate": 0.9443862025168621,
          "streamCancellation": false,
          "throughput": {
            "p50": 282,
            "p75": 212,
            "p90": 140,
            "p95": 107.55,
            "p99": 60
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
          "endpointId": "c4dbf623-9590-4e94-8979-ea518f81acd6",
          "cacheHitRate": 0.9388576617488682,
          "streamCancellation": true,
          "throughput": {
            "p50": 271,
            "p75": 232,
            "p90": 153,
            "p95": 111.55,
            "p99": 64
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
          "endpointId": "a23bb39d-2e0a-476d-8a41-f69f73079b02",
          "cacheHitRate": 0.4407698433585459,
          "streamCancellation": true,
          "throughput": {
            "p50": 51,
            "p75": 36,
            "p90": 26,
            "p95": 20,
            "p99": 13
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
          "endpointId": "57183cbe-82ab-4f1b-9d23-6cfdd0f7221b",
          "cacheHitRate": 0.9663608427967899,
          "streamCancellation": true,
          "throughput": {
            "p50": 140,
            "p75": 99,
            "p90": 71.2,
            "p95": 57.2,
            "p99": 22.44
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
          "endpointId": "2d4b3d45-280e-4f98-94b5-01000903c01d",
          "cacheHitRate": 0.9646248808390977,
          "streamCancellation": false,
          "throughput": {
            "p50": 132,
            "p75": 65,
            "p90": 29,
            "p95": 15,
            "p99": 4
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
          "endpointId": "34cd16bf-a525-40b2-beeb-5f1809202c06",
          "cacheHitRate": 0.9463999216718937,
          "streamCancellation": true,
          "throughput": {
            "p50": 188,
            "p75": 137,
            "p90": 94,
            "p95": 69,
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
          "endpointId": "ac9eda21-1d18-4d95-b9fa-19bbcbdcc4fd",
          "cacheHitRate": 0.944715916436233,
          "streamCancellation": true,
          "throughput": {
            "p50": 134,
            "p75": 96,
            "p90": 64,
            "p95": 49,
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
          "endpointId": "b7371050-21e6-47a4-b538-ff56d9aa2eb6",
          "cacheHitRate": 0.9622828329381761,
          "streamCancellation": true,
          "throughput": {
            "p50": 221,
            "p75": 189,
            "p90": 139,
            "p95": 107,
            "p99": 62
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
          "endpointId": "bddfc3ba-e63a-443d-9adb-d4cef7ec7ac0",
          "cacheHitRate": 0.9484242071235203,
          "streamCancellation": true,
          "throughput": {
            "p50": 148,
            "p75": 108,
            "p90": 79,
            "p95": 62,
            "p99": 36.45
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
          "endpointId": "737cf791-2d65-4bd3-9e3c-c6f6be358ef3",
          "cacheHitRate": 0.9442313593922003,
          "streamCancellation": true,
          "throughput": {
            "p50": 231,
            "p75": 180.5,
            "p90": 128,
            "p95": 98,
            "p99": 58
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
          "endpointId": "c857cf2a-1fc7-42f0-8318-fff11e6a28fe",
          "cacheHitRate": 0.9390940768350945,
          "streamCancellation": true,
          "throughput": {
            "p50": 203,
            "p75": 154,
            "p90": 129,
            "p95": 108,
            "p99": 64
          }
        },
        {
          "provider": "Particle AI",
          "tag": "particle-ai/us/fast",
          "tier": "priority",
          "rates": [
            0.5,
            0.01,
            2
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "a8c43153-6357-4523-ac47-0b0fc9a48c0d",
          "cacheHitRate": 0.8373180441363817,
          "streamCancellation": true,
          "throughput": {
            "p50": 441,
            "p75": 304,
            "p90": 202,
            "p95": 160,
            "p99": 115
          }
        },
        {
          "provider": "Modal",
          "tag": "modal/fast",
          "tier": "priority",
          "rates": [
            0.5,
            0.01,
            2
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "47bc0c60-62db-4790-930b-5a1027fd9ca4",
          "cacheHitRate": 0.8410163589229438,
          "streamCancellation": true,
          "throughput": {
            "p50": 401,
            "p75": 308,
            "p90": 219,
            "p95": 164,
            "p99": 95.56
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
          "endpointId": "74a36662-3388-4d6e-a961-7cc4affcff4c",
          "cacheHitRate": 0.9268913547029095,
          "streamCancellation": true,
          "throughput": {
            "p50": 401,
            "p75": 248,
            "p90": 124,
            "p95": 74,
            "p99": 17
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
          "endpointId": "500c6c80-85ce-44c3-8f18-92d3c3b52071",
          "cacheHitRate": 0.8820699563163691,
          "streamCancellation": true,
          "throughput": {
            "p50": 371,
            "p75": 294,
            "p90": 213,
            "p95": 167,
            "p99": 100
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
          "endpointId": "007b95bb-8801-418c-9e63-befebc714fe0",
          "cacheHitRate": 0.9115588221603824,
          "streamCancellation": true,
          "throughput": {
            "p50": 576,
            "p75": 347,
            "p90": 207.8,
            "p95": 161.4,
            "p99": 91
          }
        }
      ]
    },
    {
      "id": "deepseek/deepseek-v4.1-flash",
      "name": "DeepSeek V4.1 Flash",
      "rank": 2,
      "volume": "13.4T",
      "endpoints": [
        {
          "provider": "Baidu",
          "tag": "baidu/fp8",
          "tier": null,
          "rates": [
            0.0501,
            0.001002,
            0.2004
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "6cadd6c2-cfae-47ac-8997-c79825bd9047",
          "cacheHitRate": 0.8644081851223132,
          "streamCancellation": true,
          "throughput": {
            "p50": 106.5,
            "p75": 69,
            "p90": 50,
            "p95": 41,
            "p99": 28
          }
        },
        {
          "provider": "Wafer",
          "tag": "wafer/us",
          "tier": null,
          "rates": [
            0.0503,
            0.018,
            0.48
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "e60ec254-043a-4595-845a-8ffaa1de3d9a",
          "cacheHitRate": 0.9061876364261756,
          "streamCancellation": true,
          "throughput": {
            "p50": 156,
            "p75": 120,
            "p90": 89,
            "p95": 71,
            "p99": 41.91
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
          "endpointId": "af51f790-eee7-42bc-82f7-e20bface11d5",
          "cacheHitRate": 0.9264004270901662,
          "streamCancellation": true,
          "throughput": {
            "p50": 135,
            "p75": 98,
            "p90": 81,
            "p95": 70,
            "p99": 54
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
          "endpointId": "01581782-0dd1-4d87-bb04-e7b44ccfb3c1",
          "cacheHitRate": 0.7174147192682718,
          "streamCancellation": true,
          "throughput": {
            "p50": 106,
            "p75": 91,
            "p90": 77,
            "p95": 71,
            "p99": 61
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
          "endpointId": "372fff5a-b612-4033-a69b-afdfbf191355",
          "cacheHitRate": 0.9046126711904482,
          "streamCancellation": true,
          "throughput": {
            "p50": 148,
            "p75": 104.75,
            "p90": 64,
            "p95": 46,
            "p99": 34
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
          "endpointId": "797ea984-bdf0-4c1d-b89a-1175bcc01896",
          "cacheHitRate": 0.9385082323168252,
          "streamCancellation": false,
          "throughput": {
            "p50": 160,
            "p75": 119,
            "p90": 80,
            "p95": 60,
            "p99": 26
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
          "endpointId": "c2a1fb64-77b5-4ecf-9e28-7d3b901a329f",
          "cacheHitRate": 0.9195395687685582,
          "streamCancellation": true,
          "throughput": {
            "p50": 183,
            "p75": 124,
            "p90": 83,
            "p95": 66,
            "p99": 39.91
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
          "endpointId": "cd359751-fa77-4e2a-b6cf-238ab1d7c341",
          "cacheHitRate": 0.8879465569106494,
          "streamCancellation": true,
          "throughput": {
            "p50": 92,
            "p75": 74,
            "p90": 57,
            "p95": 47,
            "p99": 28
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
          "endpointId": "63da1026-2fa6-4170-ae75-04229aacbf98",
          "cacheHitRate": 0.836856653543091,
          "streamCancellation": true,
          "throughput": {
            "p50": 245,
            "p75": 190,
            "p90": 121,
            "p95": 86,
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
          "endpointId": "519706ce-5bef-4de6-a755-71cc3c3ac632",
          "cacheHitRate": 0.8361349429041663,
          "streamCancellation": true,
          "throughput": {
            "p50": 136,
            "p75": 101,
            "p90": 78,
            "p95": 69,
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
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "cbe9d395-ccb6-404c-83ba-77949af97af2",
          "cacheHitRate": 0.834132893139522,
          "streamCancellation": true,
          "throughput": {
            "p50": 190,
            "p75": 155,
            "p90": 114,
            "p95": 93,
            "p99": 60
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
          "endpointId": "d1f43d02-0a4e-4ada-8b10-402652b8628f",
          "cacheHitRate": 0.86843380042369,
          "streamCancellation": false,
          "throughput": {
            "p50": 71,
            "p75": 56,
            "p90": 46,
            "p95": 38,
            "p99": 25.09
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
          "endpointId": "3b102278-13e5-425c-8c4f-7a1915b67f69",
          "cacheHitRate": 0.9244401210870364,
          "streamCancellation": true,
          "throughput": {
            "p50": 152,
            "p75": 118,
            "p90": 89,
            "p95": 72,
            "p99": 38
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
          "endpointId": "97c3fefa-a53a-408e-8725-56f19f74d867",
          "cacheHitRate": 0.9428985158782414,
          "streamCancellation": true,
          "throughput": {
            "p50": 179,
            "p75": 123,
            "p90": 79,
            "p95": 56,
            "p99": 27
          }
        },
        {
          "provider": "Ionstream",
          "tag": "ionstream",
          "tier": null,
          "rates": [
            0.2,
            0.01,
            0.7
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "a7390b74-5de0-4826-90c2-511f1da016e1",
          "cacheHitRate": 0.9237287764503954,
          "streamCancellation": true,
          "throughput": {
            "p50": 159,
            "p75": 120,
            "p90": 86,
            "p95": 70,
            "p99": 38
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
          "endpointId": "1c43265f-bc7d-428e-9853-0174228afc2a",
          "cacheHitRate": 0.9156409703521106,
          "streamCancellation": true,
          "throughput": {
            "p50": 159,
            "p75": 125,
            "p90": 98,
            "p95": 84,
            "p99": 53.91
          }
        },
        {
          "provider": "Crusoe",
          "tag": "crusoe/fp8",
          "tier": null,
          "rates": [
            0.2117,
            0.00511,
            0.876
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "df2351f0-e115-4409-8c89-f52be95b1f86",
          "cacheHitRate": 0.7597764353712568,
          "streamCancellation": true,
          "throughput": {
            "p50": 217,
            "p75": 109.25,
            "p90": 95,
            "p95": 90,
            "p99": 73.19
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
          "endpointId": "b5ad7fa4-0c6a-4e26-b69f-83e4dcdc2d42",
          "cacheHitRate": 0.9429215900472071,
          "streamCancellation": true,
          "throughput": {
            "p50": 189,
            "p75": 133,
            "p90": 88,
            "p95": 65,
            "p99": 32.91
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
          "endpointId": "f8e62c26-be02-4e74-840d-8b58c48f8b34",
          "cacheHitRate": 0.9448718613990876,
          "streamCancellation": true,
          "throughput": {
            "p50": 148,
            "p75": 101.75,
            "p90": 59,
            "p95": 36,
            "p99": 18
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
          "endpointId": "a9b0a3f0-5033-42b4-8a2c-465d7655ad88",
          "cacheHitRate": 0.023422451652669696,
          "streamCancellation": true,
          "throughput": {
            "p50": 164,
            "p75": 93,
            "p90": 51,
            "p95": 41.9,
            "p99": 23.44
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
          "endpointId": "6a7cb651-61dd-468f-9831-3d123e8b25b0",
          "cacheHitRate": 0.6323087662110317,
          "streamCancellation": false,
          "throughput": {
            "p50": 69,
            "p75": 56,
            "p90": 41,
            "p95": 33.3,
            "p99": 13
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
          "endpointId": "a62a98d3-516b-489f-9bb0-c93fe722d771",
          "cacheHitRate": 0.6692297407024701,
          "streamCancellation": true,
          "throughput": {
            "p50": 237,
            "p75": 164,
            "p90": 109.4,
            "p95": 86,
            "p99": 37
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
          "endpointId": "57e1cb3e-9762-4ee1-a67c-259bd3af24b7",
          "cacheHitRate": 0.8907421442352612,
          "streamCancellation": true,
          "throughput": {
            "p50": 283,
            "p75": 196,
            "p90": 142,
            "p95": 120,
            "p99": 65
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
          "endpointId": "0c8e1842-eb9a-43bd-890c-23546265a127",
          "cacheHitRate": 0.9324773039926131,
          "streamCancellation": false,
          "throughput": {
            "p50": 32,
            "p75": 27,
            "p90": 23,
            "p95": 17.9,
            "p99": 11.76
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
          "endpointId": "6d3097fa-d574-4327-ad9d-ff17cd3bd280",
          "cacheHitRate": 0.24162676722860488,
          "streamCancellation": true,
          "throughput": {
            "p50": 106,
            "p75": 82,
            "p90": 64,
            "p95": 53,
            "p99": 36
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
          "endpointId": "1df51a79-4ff9-4291-9317-7aa2855d8c3a",
          "cacheHitRate": 0.9416689871149119,
          "streamCancellation": true,
          "throughput": {
            "p50": 205,
            "p75": 151,
            "p90": 102,
            "p95": 77,
            "p99": 45.91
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
          "endpointId": "753f4846-b32c-40a3-a10f-d2b33ea70464",
          "cacheHitRate": 0.9388124687326902,
          "streamCancellation": true,
          "throughput": {
            "p50": 202,
            "p75": 138,
            "p90": 98,
            "p95": 73,
            "p99": 38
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
          "endpointId": "834bf093-089a-4442-bc64-8adce8b83e39",
          "cacheHitRate": 0.9277625430908333,
          "streamCancellation": true,
          "throughput": {
            "p50": 174,
            "p75": 130,
            "p90": 91,
            "p95": 72,
            "p99": 29.72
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
          "endpointId": "af2c6d36-e125-47a5-9ff6-ccf6a42af70a",
          "cacheHitRate": 0.9341691244977818,
          "streamCancellation": true,
          "throughput": {
            "p50": 167,
            "p75": 111,
            "p90": 67.8,
            "p95": 48,
            "p99": 21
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
          "endpointId": "02b86318-badf-44de-b10f-1a0a179c2187",
          "cacheHitRate": 0.900819394498341,
          "streamCancellation": true,
          "throughput": {
            "p50": 236,
            "p75": 154,
            "p90": 130,
            "p95": 110,
            "p99": 65.91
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
          "endpointId": "eadc4b27-f898-4d5c-ae81-5e7d83a5c423",
          "cacheHitRate": 0.812631227295023,
          "streamCancellation": true,
          "throughput": {
            "p50": 211,
            "p75": 141.5,
            "p90": 99.8,
            "p95": 81.4,
            "p99": 54.34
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
          "endpointId": "b69086f3-e5bb-4b57-a1c0-b507bc447ec8",
          "cacheHitRate": 0.9378736506154857,
          "streamCancellation": true,
          "throughput": {
            "p50": 199,
            "p75": 143,
            "p90": 112,
            "p95": 93,
            "p99": 45
          }
        },
        {
          "provider": "Crusoe",
          "tag": "crusoe/fp8/fast",
          "tier": "priority",
          "rates": [
            0.58,
            0.014,
            2.4
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "5745bcb7-20b7-48f2-9c21-b006c9b7f89a",
          "cacheHitRate": 0.7311455155155526,
          "streamCancellation": true,
          "throughput": {
            "p50": 151,
            "p75": 139,
            "p90": 125,
            "p95": 108.7,
            "p99": 89.21
          }
        }
      ]
    },
    {
      "id": "z-ai/glm-5.3-flash",
      "name": "GLM 5.3 Flash",
      "rank": 3,
      "volume": "12.3T",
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
          "endpointId": "9a787b89-d6e4-4238-9b58-732d74dbbb49",
          "cacheHitRate": 0.6586975364161295,
          "streamCancellation": true,
          "throughput": {
            "p50": 75,
            "p75": 51,
            "p90": 35,
            "p95": 28,
            "p99": 18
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
          "privacy": "private",
          "endpointId": "0924c011-4abd-42ef-a8fe-92e66918796a",
          "cacheHitRate": 0.7917199931118144,
          "streamCancellation": false,
          "throughput": {
            "p50": 51,
            "p75": 37,
            "p90": 27,
            "p95": 23,
            "p99": 13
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
          "endpointId": "f4829435-d932-4798-8489-21d56770f093",
          "cacheHitRate": 0.7306589382920848,
          "streamCancellation": true,
          "throughput": {
            "p50": 202,
            "p75": 170,
            "p90": 126,
            "p95": 99,
            "p99": 52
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
          "endpointId": "c8bb7e4d-e5de-49a9-8e41-65e52ddcc7f4",
          "cacheHitRate": 0.031416428696387055,
          "streamCancellation": false,
          "throughput": {
            "p50": 34,
            "p75": 27,
            "p90": 20,
            "p95": 18,
            "p99": 10.25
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
          "endpointId": "7c22a43e-fac7-4201-bdc2-226a97e8a0d7",
          "cacheHitRate": 0.7314111285242942,
          "streamCancellation": true,
          "throughput": {
            "p50": 190,
            "p75": 136,
            "p90": 101,
            "p95": 82.55,
            "p99": 48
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
          "endpointId": "9ac61de3-7520-4676-85fd-5d07fec79e4f",
          "cacheHitRate": 0.785252467233862,
          "streamCancellation": true,
          "throughput": {
            "p50": 143,
            "p75": 109,
            "p90": 80.4,
            "p95": 66,
            "p99": 42.94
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
          "endpointId": "77639dbf-5536-4e9f-9ae0-e5f9ea9eab40",
          "cacheHitRate": 0.8288591663255567,
          "streamCancellation": true,
          "throughput": {
            "p50": 49,
            "p75": 31,
            "p90": 19,
            "p95": 15,
            "p99": 11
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
          "endpointId": "49deec2a-075d-4fb2-bec7-6889e7d975d4",
          "cacheHitRate": 0.778040395986898,
          "streamCancellation": false,
          "throughput": {
            "p50": 47,
            "p75": 38,
            "p90": 31,
            "p95": 27,
            "p99": 21.07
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
          "endpointId": "d3f43587-c8e3-4a3d-897a-5a74ec4cae25",
          "cacheHitRate": 0.914754427948466,
          "streamCancellation": true,
          "throughput": {
            "p50": 155,
            "p75": 103,
            "p90": 71.1,
            "p95": 55,
            "p99": 25.91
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
          "endpointId": "565f1577-f737-412c-9690-0a414ba8fb84",
          "cacheHitRate": 0.8899397864995103,
          "streamCancellation": true,
          "throughput": {
            "p50": 110,
            "p75": 86,
            "p90": 69,
            "p95": 61,
            "p99": 44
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
          "endpointId": "7688c4bb-df42-4097-a964-cf038b69f7f2",
          "cacheHitRate": 0.8084530418551346,
          "streamCancellation": true,
          "throughput": {
            "p50": 128,
            "p75": 96,
            "p90": 73,
            "p95": 61,
            "p99": 41.12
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
          "endpointId": "1febec4d-c3c0-4fa3-9758-dae2e3092053",
          "cacheHitRate": 0.8485194895038909,
          "streamCancellation": true,
          "throughput": {
            "p50": 108,
            "p75": 74,
            "p90": 54,
            "p95": 44,
            "p99": 29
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
          "endpointId": "8e427c3a-c460-4db7-a40f-227b6d2ed05a",
          "cacheHitRate": 0.8032837577419886,
          "streamCancellation": true,
          "throughput": {
            "p50": 127,
            "p75": 97,
            "p90": 75,
            "p95": 61,
            "p99": 27
          }
        },
        {
          "provider": "KT",
          "tag": "kt",
          "tier": null,
          "rates": [
            0.12,
            0.02,
            0.38
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "logs",
          "endpointId": "fbae3257-3d0f-42a6-a0f2-421e45ec856d",
          "cacheHitRate": 0.8484501078886276,
          "streamCancellation": false,
          "throughput": {
            "p50": 66,
            "p75": 49,
            "p90": 38,
            "p95": 31,
            "p99": 22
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
          "endpointId": "107375f6-fb9f-4dd5-bbdf-fa7957caabab",
          "cacheHitRate": 0.9116254215031565,
          "streamCancellation": true,
          "throughput": {
            "p50": 180,
            "p75": 121,
            "p90": 81,
            "p95": 65,
            "p99": 28.91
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
          "endpointId": "10b60d49-178d-4f55-9765-3ed0c6ed0176",
          "cacheHitRate": 0.8224396798956174,
          "streamCancellation": false,
          "throughput": {
            "p50": 112,
            "p75": 82,
            "p90": 61,
            "p95": 51.35,
            "p99": 34.87
          }
        },
        {
          "provider": "Particle AI",
          "tag": "particle-ai/nvfp4",
          "tier": null,
          "rates": [
            0.12,
            0.024,
            0.4
          ],
          "status": 0,
          "quantization": "nvfp4",
          "privacy": "private",
          "endpointId": "81b2ef52-3735-4d9a-a8d1-b8017e67cef4",
          "cacheHitRate": 0.8517539747424847,
          "streamCancellation": true,
          "throughput": {
            "p50": 227,
            "p75": 166,
            "p90": 112,
            "p95": 85,
            "p99": 19.91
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
          "endpointId": "51375f40-3be7-48e7-b753-d58edebdef27",
          "cacheHitRate": 0.7412867471041981,
          "streamCancellation": true,
          "throughput": {
            "p50": 105,
            "p75": 80,
            "p90": 58,
            "p95": 49,
            "p99": 29.86
          }
        },
        {
          "provider": "Makora",
          "tag": "makora/fp4",
          "tier": null,
          "rates": [
            0.14,
            0.024,
            0.29
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "7a8e74c9-df09-4a74-9d9b-3c7263c86cdc",
          "cacheHitRate": 0.8541937176805307,
          "streamCancellation": true,
          "throughput": {
            "p50": 144,
            "p75": 109,
            "p90": 82,
            "p95": 70,
            "p99": 46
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
          "endpointId": "208e4cff-3bb3-4c8e-bbf0-edf9dd620385",
          "cacheHitRate": 0.06880644754210137,
          "streamCancellation": true,
          "throughput": {
            "p50": 44,
            "p75": 33,
            "p90": 23,
            "p95": 18,
            "p99": 12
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
          "endpointId": "9ef14aca-3683-430e-8a01-ad33cccc7a72",
          "cacheHitRate": 0.8122170123301011,
          "streamCancellation": false,
          "throughput": {
            "p50": 166,
            "p75": 92,
            "p90": 49,
            "p95": 28,
            "p99": 8.54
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
          "endpointId": "57f8c773-7541-4ed2-a0f1-9d21d0362d2e",
          "cacheHitRate": 0.5302463248060335,
          "streamCancellation": false,
          "throughput": {
            "p50": 85,
            "p75": 63,
            "p90": 41,
            "p95": 21,
            "p99": 4.83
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
          "endpointId": "86ef90d1-c280-48e8-95b3-e3d3b26d1e6e",
          "cacheHitRate": 0.9545860559724371,
          "streamCancellation": true,
          "throughput": {
            "p50": 104,
            "p75": 74,
            "p90": 50,
            "p95": 36,
            "p99": 6
          }
        },
        {
          "provider": "Inceptron",
          "tag": "inceptron/fp8",
          "tier": null,
          "rates": [
            0.15,
            0.045,
            0.5
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "ab94d8f1-6d0e-4f86-9951-c8bbf2b5a562",
          "cacheHitRate": 0.7382401948896519,
          "streamCancellation": false,
          "throughput": {
            "p50": 71,
            "p75": 51,
            "p90": 33,
            "p95": 23,
            "p99": 11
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
          "endpointId": "a2e983c1-2f37-48eb-b931-1d0e6e8d89c5",
          "cacheHitRate": 0.6955522697802605,
          "streamCancellation": true,
          "throughput": {
            "p50": 174,
            "p75": 122,
            "p90": 82,
            "p95": 67,
            "p99": 36
          }
        },
        {
          "provider": "Friendli",
          "tag": "friendli/zdr",
          "tier": null,
          "rates": [
            0.15,
            0.03,
            0.5
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "516713c5-3500-49b4-88c6-6b342b2c800c",
          "cacheHitRate": 0.8542547964250016,
          "streamCancellation": true,
          "throughput": {
            "p50": 267,
            "p75": 185,
            "p90": 119,
            "p95": 66.5,
            "p99": 35.5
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
          "endpointId": "1f64afbd-4c77-4708-b9d7-06961b3d8854",
          "cacheHitRate": 0.8101926972473774,
          "streamCancellation": true,
          "throughput": {
            "p50": 165,
            "p75": 135,
            "p90": 104,
            "p95": 81,
            "p99": 45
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
          "endpointId": "f11e0445-97f5-4cf1-8acb-d9bb16b5b278",
          "cacheHitRate": 0.37041221661016493,
          "streamCancellation": true,
          "throughput": {
            "p50": 73,
            "p75": 41,
            "p90": 27,
            "p95": 21,
            "p99": 12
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
          "endpointId": "1a652828-0813-4a86-8af1-b13f503b59ce",
          "cacheHitRate": 0.2599869313578104,
          "streamCancellation": true,
          "throughput": {
            "p50": 60,
            "p75": 49,
            "p90": 37,
            "p95": 31,
            "p99": 22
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
          "endpointId": "fec4a816-d66c-4611-a2b4-0c6457a5a45c",
          "cacheHitRate": 0.40785165164617115,
          "streamCancellation": true,
          "throughput": {
            "p50": 73,
            "p75": 50,
            "p90": 37,
            "p95": 28,
            "p99": 17.2
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/fp4",
          "tier": null,
          "rates": [
            0.15,
            0.03,
            0.5
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "132d6a0f-aa11-4dfb-8b08-15783ea353c1",
          "cacheHitRate": 0.904339632261163,
          "streamCancellation": true,
          "throughput": {
            "p50": 114,
            "p75": 87,
            "p90": 59,
            "p95": 45,
            "p99": 27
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
          "endpointId": "8e9fe48b-2f91-41c3-a8a7-e4a93a8c4ff0",
          "cacheHitRate": 0.724010202246384,
          "streamCancellation": true,
          "throughput": {
            "p50": 47,
            "p75": 41,
            "p90": 35,
            "p95": 30,
            "p99": 22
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
          "endpointId": "4557c192-2c06-426e-ba9f-acfcee110c42",
          "cacheHitRate": 0.7143949443938586,
          "streamCancellation": true,
          "throughput": {
            "p50": 22,
            "p75": 18,
            "p90": 14,
            "p95": 12,
            "p99": 11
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
          "endpointId": "4ac6be6b-0e23-4957-a4c4-b556defbecfb",
          "cacheHitRate": 0.058122877545074635,
          "streamCancellation": true,
          "throughput": {
            "p50": 28,
            "p75": 21,
            "p90": 14,
            "p95": 14,
            "p99": 13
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
          "endpointId": "b04b7be8-e438-4531-ad54-a1a09386b766",
          "cacheHitRate": 0.8717327462969113,
          "streamCancellation": true,
          "throughput": {
            "p50": 200,
            "p75": 141.75,
            "p90": 94,
            "p95": 73,
            "p99": 40.91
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
          "endpointId": "8d0a00fc-ca4e-4822-a1bd-62fe5e617050",
          "cacheHitRate": 0.3371431512507477,
          "streamCancellation": true,
          "throughput": {
            "p50": 209,
            "p75": 166,
            "p90": 146,
            "p95": 136,
            "p99": 109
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
          "endpointId": "d5e5b37c-75fd-480e-9a1b-0d574a5edcc5",
          "cacheHitRate": 0.7292619249234986,
          "streamCancellation": true,
          "throughput": {
            "p50": 174,
            "p75": 129,
            "p90": 93,
            "p95": 71,
            "p99": 39.15
          }
        }
      ]
    },
    {
      "id": "tencent/hy4-flash",
      "name": "Hy4 flash",
      "rank": 4,
      "volume": "12.2T",
      "endpoints": [
        {
          "provider": "Pearl Research",
          "tag": "pearl-research/fp8",
          "tier": null,
          "rates": [
            0.05,
            0.003,
            0.2
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "e08918e1-8080-441e-975f-c104a6d45a4b",
          "cacheHitRate": 0.9162962550303249,
          "streamCancellation": false,
          "throughput": {
            "p50": 33,
            "p75": 21,
            "p90": 15,
            "p95": 11,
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
          "endpointId": "1a4770db-a3a3-4d0e-813c-b5629907b015",
          "cacheHitRate": 0.9477200677490774,
          "streamCancellation": true,
          "throughput": {
            "p50": 149,
            "p75": 114,
            "p90": 88,
            "p95": 77,
            "p99": 61
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/fp8",
          "tier": null,
          "rates": [
            0.07,
            0.003,
            0.281
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "8dee4320-32c8-4df8-93ba-34bcd2918058",
          "cacheHitRate": 0.9443604586903236,
          "streamCancellation": true,
          "throughput": {
            "p50": 69,
            "p75": 43,
            "p90": 25,
            "p95": 17,
            "p99": 8
          }
        },
        {
          "provider": "Tencent",
          "tag": "tencent/fp8",
          "tier": null,
          "rates": [
            0.07,
            0.003,
            0.281
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "4c4fe13b-7088-4ba9-b038-4c7b9c2ced07",
          "cacheHitRate": 0.9502158114039053,
          "streamCancellation": false,
          "throughput": {
            "p50": 70,
            "p75": 39,
            "p90": 24,
            "p95": 19,
            "p99": 12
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
            8.1523
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "23363b6e-be0a-4791-a053-3f43d3df7e97",
          "cacheHitRate": 0.8651265995446895,
          "streamCancellation": true,
          "throughput": {
            "p50": 88,
            "p75": 62,
            "p90": 44,
            "p95": 35,
            "p99": 19
          }
        },
        {
          "provider": "Wafer",
          "tag": "wafer/us",
          "tier": null,
          "rates": [
            0.253,
            0.18,
            8.1
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "9dc2f681-3df0-4f3c-b8f4-5fb564629c5b",
          "cacheHitRate": 0.9543410091981852,
          "streamCancellation": true,
          "throughput": {
            "p50": 104,
            "p75": 76,
            "p90": 52.1,
            "p95": 37,
            "p99": 19.91
          }
        },
        {
          "provider": "Sail Research",
          "tag": "sail-research/fp4/us",
          "tier": null,
          "rates": [
            1.2,
            0.1,
            9.35
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "c0a8a518-6ee4-4160-9f15-5f7c4dff633f",
          "cacheHitRate": 0.824527399741125,
          "streamCancellation": true,
          "throughput": {
            "p50": 66,
            "p75": 50,
            "p90": 39,
            "p95": 31.6,
            "p99": 21
          }
        },
        {
          "provider": "Sail Research",
          "tag": "sail-research/fp4",
          "tier": null,
          "rates": [
            1.2,
            0.1,
            9.35
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "68e8eb89-66c8-46e2-9159-20668b9b6b09",
          "cacheHitRate": 0.8360803502739195,
          "streamCancellation": true,
          "throughput": {
            "p50": 74,
            "p75": 56,
            "p90": 43.1,
            "p95": 36,
            "p99": 13
          }
        },
        {
          "provider": "Doubleword",
          "tag": "doubleword/mxfp4",
          "tier": null,
          "rates": [
            1.34,
            0.134,
            6.7
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "5887e06d-10f1-424b-b440-496442340075",
          "cacheHitRate": 0.7731584700202215,
          "streamCancellation": false,
          "throughput": {
            "p50": 78,
            "p75": 54,
            "p90": 31,
            "p95": 17,
            "p99": 7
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
          "endpointId": "55900d51-3ed1-4f16-b2d6-c0a74c98d37b",
          "cacheHitRate": 0.7921663411342608,
          "streamCancellation": true,
          "throughput": {
            "p50": 89,
            "p75": 61,
            "p90": 43,
            "p95": 34,
            "p99": 22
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
          "status": -2,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "2cb99d93-8f72-47e1-8d8e-6fc3e43ff529",
          "cacheHitRate": 0.8533323971823704,
          "streamCancellation": false,
          "throughput": {
            "p50": 59,
            "p75": 33,
            "p90": 24,
            "p95": 22,
            "p99": 8.21
          }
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
          "endpointId": "1160e104-612a-4807-9219-81401c7c5ae0",
          "cacheHitRate": 0.3956095836132305,
          "streamCancellation": true,
          "throughput": {
            "p50": 62,
            "p75": 41,
            "p90": 32,
            "p95": 22,
            "p99": 15.24
          }
        },
        {
          "provider": "Particle AI",
          "tag": "particle-ai/mxfp4",
          "tier": null,
          "rates": [
            1.8,
            0.18,
            9
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "e22f144a-bc42-4bd9-a90d-98048c552b2b",
          "cacheHitRate": 0.6129899797644967,
          "streamCancellation": true,
          "throughput": {
            "p50": 130,
            "p75": 86,
            "p90": 48,
            "p95": 33,
            "p99": 23
          }
        },
        {
          "provider": "Nex AGI",
          "tag": "nex-agi/mxfp4",
          "tier": null,
          "rates": [
            1.8,
            0.18,
            9
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "logs",
          "endpointId": "22a5f649-fc8e-4e41-87cb-9fb43c637eef",
          "cacheHitRate": 0.5796862535199799,
          "streamCancellation": false,
          "throughput": {
            "p50": 84,
            "p75": 62,
            "p90": 44,
            "p95": 37,
            "p99": 24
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
          "endpointId": "ef01e5c5-7f65-433b-9df6-9add8b075889",
          "cacheHitRate": 0.8711826008876945,
          "streamCancellation": true,
          "throughput": {
            "p50": 111,
            "p75": 84,
            "p90": 59,
            "p95": 45,
            "p99": 24
          }
        },
        {
          "provider": "InferenceNet",
          "tag": "inference-net/mxfp4",
          "tier": null,
          "rates": [
            1.8,
            0.198,
            9
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "ceab21e5-5131-48d2-8fd6-9edb3a069383",
          "cacheHitRate": 0.8052250147739372,
          "streamCancellation": true,
          "throughput": {
            "p50": 124,
            "p75": 94,
            "p90": 70,
            "p95": 56,
            "p99": 26
          }
        },
        {
          "provider": "InferenceNet",
          "tag": "inference-net/mxfp4/us",
          "tier": null,
          "rates": [
            1.8,
            0.198,
            9
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "bed5b2b6-f15f-42c3-ab5f-6c1d2a8e0aaf",
          "cacheHitRate": 0.8218040636296934,
          "streamCancellation": true,
          "throughput": {
            "p50": 124,
            "p75": 93,
            "p90": 69,
            "p95": 56,
            "p99": 28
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
          "endpointId": "4198da12-ea7b-4d51-a112-07b13729507c",
          "cacheHitRate": 0.8587994678216162,
          "streamCancellation": true,
          "throughput": {
            "p50": 67,
            "p75": 55,
            "p90": 44.4,
            "p95": 37.2,
            "p99": 28.44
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
          "endpointId": "3ff5bd90-861a-4aa0-9685-9af317fee05b",
          "cacheHitRate": 0.8543418235899899,
          "streamCancellation": true,
          "throughput": {
            "p50": 113,
            "p75": 83,
            "p90": 62,
            "p95": 52,
            "p99": 31.91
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
          "endpointId": "e05cec5b-176a-46e3-bbbe-22cc0227b3d5",
          "cacheHitRate": 0.4366924798601867,
          "streamCancellation": true,
          "throughput": {
            "p50": 74,
            "p75": 44,
            "p90": 37,
            "p95": 33,
            "p99": 23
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
          "endpointId": "59fb47ec-bf0a-4e8a-a325-7553b7bef89d",
          "cacheHitRate": 0.6825728784195987,
          "streamCancellation": true,
          "throughput": {
            "p50": 82,
            "p75": 60,
            "p90": 44,
            "p95": 36,
            "p99": 23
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
          "endpointId": "53b9e8b3-ded8-4249-8a07-6f45b2d379a8",
          "cacheHitRate": 0.7842625499431702,
          "streamCancellation": false,
          "throughput": {
            "p50": 153,
            "p75": 104,
            "p90": 72,
            "p95": 55.55,
            "p99": 27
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
          "endpointId": "65c23e19-6e6b-4882-9399-5891175e03b0",
          "cacheHitRate": 0.17695747002864173,
          "streamCancellation": false,
          "throughput": {
            "p50": 44,
            "p75": 38,
            "p90": 30,
            "p95": 24,
            "p99": 6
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
          "endpointId": "2327dc5f-daf6-4106-b4bd-0633037f93c7",
          "cacheHitRate": 0.8834209164871597,
          "streamCancellation": true,
          "throughput": {
            "p50": 51,
            "p75": 41,
            "p90": 29,
            "p95": 21,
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
          "status": -2,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "ebc840ab-8c6a-4b8f-96cd-82b3fb2694c9",
          "cacheHitRate": 0.775278794296675,
          "streamCancellation": false,
          "throughput": {
            "p50": 148.5,
            "p75": 89,
            "p90": 54,
            "p95": 34.95,
            "p99": 19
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
          "endpointId": "f5726dff-29bd-4045-a059-f63ad113e103",
          "cacheHitRate": 0.7764185715892298,
          "streamCancellation": true,
          "throughput": {
            "p50": 117,
            "p75": 82,
            "p90": 57,
            "p95": 44,
            "p99": 18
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
          "endpointId": "42406f15-f64c-4bae-95b7-d03877cfff58",
          "cacheHitRate": 0.7311176029894697,
          "streamCancellation": true,
          "throughput": {
            "p50": 164,
            "p75": 109,
            "p90": 75,
            "p95": 57,
            "p99": 32
          }
        },
        {
          "provider": "BaseTen",
          "tag": "baseten/fp8",
          "tier": null,
          "rates": [
            2,
            0.2,
            10
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "a6afd09a-9ad2-455b-ad2a-a17989a55537",
          "cacheHitRate": 0.7104316632130292,
          "streamCancellation": true,
          "throughput": {
            "p50": 112,
            "p75": 94,
            "p90": 84,
            "p95": 77,
            "p99": 63.04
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
          "endpointId": "753f440c-69e2-44ec-8919-e0699d3d81ef",
          "cacheHitRate": 0.8556144182627986,
          "streamCancellation": true,
          "throughput": {
            "p50": 59,
            "p75": 47,
            "p90": 34,
            "p95": 26,
            "p99": 14.09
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
          "endpointId": "a3fafaac-f097-4ef1-86b3-842854dad5c6",
          "cacheHitRate": 0.9298420307042247,
          "streamCancellation": true,
          "throughput": {
            "p50": 30,
            "p75": 25,
            "p90": 19,
            "p95": 16,
            "p99": 11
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
          "endpointId": "aa4952b2-82c8-4903-bb9b-3d6dfb69ce11",
          "cacheHitRate": 0,
          "streamCancellation": false,
          "throughput": {
            "p50": 41,
            "p75": 34,
            "p90": 30,
            "p95": 28.8,
            "p99": 23.58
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
          "endpointId": "f7540d30-333c-460f-b45a-78c5421cdcc6",
          "cacheHitRate": 0.8650660165943671,
          "streamCancellation": true,
          "throughput": {
            "p50": 89,
            "p75": 72,
            "p90": 57,
            "p95": 39.7,
            "p99": 23.27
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
          "endpointId": "4889efe8-e336-4e5f-896c-b1d06cb65657",
          "cacheHitRate": 0.8490102738582332,
          "streamCancellation": true,
          "throughput": {
            "p50": 124,
            "p75": 90,
            "p90": 64,
            "p95": 47,
            "p99": 20.52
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
          "endpointId": "ff212546-d734-444e-807e-119081f55d7b",
          "cacheHitRate": 0.7765739753501091,
          "streamCancellation": true,
          "throughput": {
            "p50": 131,
            "p75": 98,
            "p90": 73,
            "p95": 59,
            "p99": 24.93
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
          "endpointId": "028de55e-30d1-4574-b655-9239cb1329e6",
          "cacheHitRate": 0.5694934436440485,
          "streamCancellation": false,
          "throughput": {
            "p50": 203.5,
            "p75": 109,
            "p90": 67,
            "p95": 56,
            "p99": 35.95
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
          "endpointId": "da2df19f-c004-433f-a41f-2c6ecd346f5e",
          "cacheHitRate": 0.7507284005362542,
          "streamCancellation": true,
          "throughput": {
            "p50": 74,
            "p75": 47,
            "p90": 32,
            "p95": 26,
            "p99": 16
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
          "endpointId": "5e042a92-6830-4507-84a4-9e1c6f113b90",
          "cacheHitRate": 0.9076172993039308,
          "streamCancellation": false,
          "throughput": {
            "p50": 119,
            "p75": 76,
            "p90": 55,
            "p95": 42.8,
            "p99": 22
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
          "endpointId": "5eda388a-b3d8-4675-b373-f29d82e6d6f8",
          "cacheHitRate": 0.962657364678714,
          "streamCancellation": false,
          "throughput": {
            "p50": 71,
            "p75": 52,
            "p90": 35,
            "p95": 26,
            "p99": 11
          }
        }
      ]
    },
    {
      "id": "minimax/minimax-m3.1-flash",
      "name": "MiniMax M3.1 Flash",
      "rank": 6,
      "volume": "4.71T",
      "endpoints": [
        {
          "provider": "Inferact vLLM",
          "tag": "inferact-vllm/nvfp4",
          "tier": null,
          "rates": [
            0.135,
            0.0135,
            0.54
          ],
          "status": 0,
          "quantization": "nvfp4",
          "privacy": "private",
          "endpointId": "1673eb0e-30e5-47ba-9924-00bf8131f9b0",
          "cacheHitRate": 0.908741006599997,
          "streamCancellation": false,
          "throughput": {
            "p50": 199,
            "p75": 136,
            "p90": 104,
            "p95": 89.1,
            "p99": 52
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
          "endpointId": "0a7eec19-891c-42db-b438-391771aa3116",
          "cacheHitRate": 0.8548350403710688,
          "streamCancellation": true,
          "throughput": {
            "p50": 102,
            "p75": 88,
            "p90": 76,
            "p95": 69,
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
          "endpointId": "e669e886-8ead-486b-bf03-61465c15dfb4",
          "cacheHitRate": 0.20325737465065138,
          "streamCancellation": true,
          "throughput": {
            "p50": 67.5,
            "p75": 49,
            "p90": 26.8,
            "p95": 12,
            "p99": 6.77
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
          "endpointId": "365202e3-301c-4dfc-9301-53f5f68829d0",
          "cacheHitRate": 0.9410470192025748,
          "streamCancellation": true,
          "throughput": {
            "p50": 182,
            "p75": 106,
            "p90": 52,
            "p95": 32,
            "p99": 14.14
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
          "endpointId": "b7c1636b-c8c0-4a38-a96e-57cf8968e5b7",
          "cacheHitRate": 0.9184114269719249,
          "streamCancellation": false,
          "throughput": {
            "p50": 125,
            "p75": 96,
            "p90": 66.2,
            "p95": 49.2,
            "p99": 18.52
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
          "endpointId": "3d61bda3-5251-4a1c-9605-3979447cbbc0",
          "cacheHitRate": 0.2931450980392157,
          "streamCancellation": false,
          "throughput": {
            "p50": 42,
            "p75": 18,
            "p90": 4,
            "p95": 3,
            "p99": 1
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
          "endpointId": "c6e051f7-8cb8-453b-9833-5dd708b8a48f",
          "cacheHitRate": 0.9450333087121416,
          "streamCancellation": true,
          "throughput": {
            "p50": 161,
            "p75": 116,
            "p90": 75.8,
            "p95": 54,
            "p99": 25.28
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
          "endpointId": "4ea7752e-fcf8-4725-b282-b7d87434971d",
          "cacheHitRate": 0.41804464114582424,
          "streamCancellation": true,
          "throughput": {
            "p50": 49,
            "p75": 40,
            "p90": 16,
            "p95": 10.75,
            "p99": 10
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
          "endpointId": "50179d31-3430-4e07-913a-e3171ef11851",
          "cacheHitRate": 0.9091407954601815,
          "streamCancellation": true,
          "throughput": {
            "p50": 220,
            "p75": 166,
            "p90": 127.9,
            "p95": 113,
            "p99": 76.98
          }
        },
        {
          "provider": "Minimax",
          "tag": "minimax",
          "tier": null,
          "rates": [
            0.15,
            0.015,
            0.6
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "logs",
          "endpointId": "24b59984-feca-418b-9b78-5e6d4a39724c",
          "cacheHitRate": 0.922992717917516,
          "streamCancellation": false,
          "throughput": {
            "p50": 124,
            "p75": 85,
            "p90": 58,
            "p95": 42,
            "p99": 23
          },
          "schedule": [
            {
              "rates": [
                0.075,
                0.0075,
                0.3
              ],
              "utc_start": 1500,
              "utc_end": 100
            },
            {
              "rates": [
                0.15,
                0.015,
                0.6
              ],
              "utc_start": 100,
              "utc_end": 1500
            }
          ]
        },
        {
          "provider": "Venice",
          "tag": "venice",
          "tier": null,
          "rates": [
            0.1875,
            0.01875,
            0.75
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "1ff00035-a428-4bae-94b0-ed47a6cd0105",
          "cacheHitRate": 0.9113955180440693,
          "streamCancellation": true,
          "throughput": {
            "p50": 195,
            "p75": 160,
            "p90": 56.6,
            "p95": 37,
            "p99": 30.68
          }
        }
      ]
    },
    {
      "id": "nvidia/nemotron-3-ultra-550b-a55b:free",
      "name": "Nemotron 3 Ultra (free)",
      "rank": 7,
      "volume": "4.62T",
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
          "endpointId": "72416acd-887a-4940-9ccc-1f22d9e17dbc",
          "cacheHitRate": 0.8853669373898316,
          "streamCancellation": true,
          "throughput": {
            "p50": 42,
            "p75": 32,
            "p90": 23,
            "p95": 17,
            "p99": 7
          }
        }
      ]
    },
    {
      "id": "z-ai/glm-5.3",
      "name": "GLM 5.3",
      "rank": 8,
      "volume": "4.02T",
      "endpoints": [
        {
          "provider": "Wafer",
          "tag": "wafer/us",
          "tier": null,
          "rates": [
            0.0697,
            0.0689,
            1.4
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "a809e106-5f12-4333-ab6b-64d1e4f1d76a",
          "cacheHitRate": 0.8124775361498744,
          "streamCancellation": true,
          "throughput": {
            "p50": 97,
            "p75": 80,
            "p90": 65,
            "p95": 56,
            "p99": 34
          }
        },
        {
          "provider": "Relace",
          "tag": "relace/fp4",
          "tier": null,
          "rates": [
            0.0698,
            0.0703,
            1.32
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "f9ad8b7a-d7b2-430d-a4e3-ae523c91c6a5",
          "cacheHitRate": 0.7665773275679867,
          "streamCancellation": true,
          "throughput": {
            "p50": 103,
            "p75": 89,
            "p90": 73.9,
            "p95": 61,
            "p99": 42.49
          }
        },
        {
          "provider": "InferenceNet",
          "tag": "inference-net/us",
          "tier": null,
          "rates": [
            0.084,
            0.079,
            3.78
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "1061ce74-29d3-48aa-9023-6cd65a1f4fef",
          "cacheHitRate": 0.8652772447722025,
          "streamCancellation": true,
          "throughput": {
            "p50": 92,
            "p75": 69,
            "p90": 51,
            "p95": 40,
            "p99": 18
          }
        },
        {
          "provider": "InferenceNet",
          "tag": "inference-net/fp4",
          "tier": null,
          "rates": [
            0.084,
            0.079,
            3.78
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "11786268-f727-4553-928a-5b0d8033b513",
          "cacheHitRate": 0.8920880544190641,
          "streamCancellation": true,
          "throughput": {
            "p50": 100,
            "p75": 76,
            "p90": 60,
            "p95": 48,
            "p99": 21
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
          "endpointId": "fdba52ce-2d94-467b-91c6-a331910f8c27",
          "cacheHitRate": 0.8900258694558678,
          "streamCancellation": true,
          "throughput": {
            "p50": 95,
            "p75": 78,
            "p90": 65.1,
            "p95": 58,
            "p99": 39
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
          "endpointId": "21452c02-0c70-4fcc-8e93-73f1eeab8f52",
          "cacheHitRate": 0.8722201667426012,
          "streamCancellation": true,
          "throughput": {
            "p50": 72,
            "p75": 54,
            "p90": 44,
            "p95": 36,
            "p99": 26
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
          "endpointId": "4c23bc82-64b0-4e34-a7d5-9af1e5331dc6",
          "cacheHitRate": 0.8779917311577408,
          "streamCancellation": true,
          "throughput": {
            "p50": 71,
            "p75": 45,
            "p90": 24,
            "p95": 14,
            "p99": 4
          }
        },
        {
          "provider": "Pearl Research",
          "tag": "pearl-research/fp4",
          "tier": null,
          "rates": [
            0.5,
            0.03,
            1.5
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "db1d9c2a-3d1f-4bef-bf64-45d60f886cfc",
          "cacheHitRate": 0.8501820827918825,
          "streamCancellation": false,
          "throughput": {
            "p50": 67,
            "p75": 49,
            "p90": 38,
            "p95": 31,
            "p99": 17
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
          "endpointId": "c478ed38-0e42-4666-a9fd-e6362d9766da",
          "cacheHitRate": 0.8835113942019801,
          "streamCancellation": true,
          "throughput": {
            "p50": 113,
            "p75": 85,
            "p90": 67,
            "p95": 55,
            "p99": 34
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
          "endpointId": "a243c90a-4976-4c24-81cb-0370f9232eb3",
          "cacheHitRate": 0.8931468858389382,
          "streamCancellation": true,
          "throughput": {
            "p50": 81,
            "p75": 50,
            "p90": 40,
            "p95": 35,
            "p99": 27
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
          "endpointId": "4d67d501-6f88-4519-b572-320d1e451f9d",
          "cacheHitRate": 0.9331379868101618,
          "streamCancellation": false,
          "throughput": {
            "p50": 106,
            "p75": 87,
            "p90": 72,
            "p95": 62,
            "p99": 42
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
          "endpointId": "b711bea7-3994-4935-873d-fb845bd40c00",
          "cacheHitRate": 0.8421338163319029,
          "streamCancellation": true,
          "throughput": {
            "p50": 91,
            "p75": 62,
            "p90": 37.4,
            "p95": 24.4,
            "p99": 7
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
          "endpointId": "8e3f9342-ac3d-4b19-91d5-054c580ee622",
          "cacheHitRate": 0.5505941174190958,
          "streamCancellation": false,
          "throughput": {
            "p50": 70,
            "p75": 52,
            "p90": 35,
            "p95": 25.95,
            "p99": 15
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
          "endpointId": "27282490-4d6e-49c8-98d5-8f2263cd117f",
          "cacheHitRate": 0.8731949152359003,
          "streamCancellation": false,
          "throughput": {
            "p50": 117,
            "p75": 85,
            "p90": 74,
            "p95": 68,
            "p99": 46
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
          "endpointId": "7d50c92d-ca51-47f3-8466-74d82615076d",
          "cacheHitRate": 0.8901897111095544,
          "streamCancellation": false,
          "throughput": {
            "p50": 69,
            "p75": 54,
            "p90": 46,
            "p95": 39,
            "p99": 27.16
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
          "endpointId": "79b19118-e3b3-4aec-b090-f6d4777769f6",
          "cacheHitRate": 0.6293093283566918,
          "streamCancellation": true,
          "throughput": {
            "p50": 77,
            "p75": 61,
            "p90": 48,
            "p95": 41,
            "p99": 26.91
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
          "endpointId": "eea1d0f0-237b-4394-8900-e315d9af363e",
          "cacheHitRate": 0.8648065060980191,
          "streamCancellation": true,
          "throughput": {
            "p50": 71.5,
            "p75": 53,
            "p90": 44,
            "p95": 38,
            "p99": 25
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
          "endpointId": "134f37a4-eff5-4253-a848-c47799458db7",
          "cacheHitRate": 0.8632788910541122,
          "streamCancellation": true,
          "throughput": {
            "p50": 123,
            "p75": 81,
            "p90": 65.1,
            "p95": 58,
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
          "privacy": "private",
          "endpointId": "8f1461f3-3ed1-444e-998d-b5c43a5c5ae7",
          "streamCancellation": true
        },
        {
          "provider": "Reka",
          "tag": "reka",
          "tier": null,
          "rates": [
            0.75,
            0.15,
            3
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "d99be598-65f7-4ff0-9c18-92be7290f06e",
          "cacheHitRate": 0.47194897033749084,
          "streamCancellation": true,
          "throughput": {
            "p50": 87,
            "p75": 68.5,
            "p90": 56,
            "p95": 50,
            "p99": 37
          }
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
          "endpointId": "e4f4a133-62d8-426f-b516-918e876954b6",
          "cacheHitRate": 0.49522809425635017,
          "streamCancellation": false,
          "throughput": {
            "p50": 84,
            "p75": 61,
            "p90": 49,
            "p95": 44,
            "p99": 36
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
          "endpointId": "09738197-8512-443b-bdda-03cfddd58fb9",
          "cacheHitRate": 0.9593776342806922,
          "streamCancellation": true,
          "throughput": {
            "p50": 137,
            "p75": 90.75,
            "p90": 62.5,
            "p95": 53.3,
            "p99": 35.84
          }
        },
        {
          "provider": "Inceptron",
          "tag": "inceptron/fp4",
          "tier": null,
          "rates": [
            1,
            0.0953,
            2.82
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "fcd269ed-cf26-4492-a7de-57bb66d6b3ea",
          "cacheHitRate": 0.8317126124728098,
          "streamCancellation": false,
          "throughput": {
            "p50": 143,
            "p75": 108,
            "p90": 75,
            "p95": 58,
            "p99": 28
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
          "endpointId": "e75b6aa4-e55e-418d-88cf-b638ba4d0ab2",
          "streamCancellation": true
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
          "endpointId": "726a4847-fff4-47e6-926d-f0ad8c970f9c",
          "cacheHitRate": 0.8967268100845894,
          "streamCancellation": false,
          "throughput": {
            "p50": 51,
            "p75": 40,
            "p90": 33,
            "p95": 28,
            "p99": 16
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
          "endpointId": "23dcedc3-0ac4-4aa3-b70a-673c020ff7ce",
          "cacheHitRate": 0.8099132787022177,
          "streamCancellation": true,
          "throughput": {
            "p50": 79.5,
            "p75": 56,
            "p90": 48,
            "p95": 43,
            "p99": 35.95
          }
        },
        {
          "provider": "Friendli",
          "tag": "friendli/zdr",
          "tier": null,
          "rates": [
            1.26,
            0.234,
            3.96
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "235a0f49-0546-4324-a5f1-e4f21d824302",
          "cacheHitRate": 0.7305849600493114,
          "streamCancellation": true,
          "throughput": {
            "p50": 107,
            "p75": 88,
            "p90": 74,
            "p95": 65,
            "p99": 45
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
          "endpointId": "b285f84b-c9d4-4afa-9eda-031f3ac350a0",
          "cacheHitRate": 0.013445855269949417,
          "streamCancellation": true,
          "throughput": {
            "p50": 61,
            "p75": 46,
            "p90": 25.5,
            "p95": 12.75,
            "p99": 3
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
          "endpointId": "7597ff18-b922-4a8b-afdf-1cfe97d986e3",
          "streamCancellation": false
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
          "endpointId": "0efcf3da-b4cd-4f92-9ab9-e1fe3d666108",
          "cacheHitRate": 0.5317551117913432,
          "streamCancellation": false,
          "throughput": {
            "p50": 101.5,
            "p75": 73.75,
            "p90": 50.5,
            "p95": 37.75,
            "p99": 24.15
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
          "endpointId": "5e1c1e2e-7a35-4a5a-b406-0a68a100a4b8",
          "cacheHitRate": 0.9027446099929858,
          "streamCancellation": true,
          "throughput": {
            "p50": 118,
            "p75": 75,
            "p90": 58,
            "p95": 47,
            "p99": 33.31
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
          "endpointId": "bb21d093-a022-4d46-8a6f-4da98e17fec4",
          "cacheHitRate": 0.6730277947133565,
          "streamCancellation": false,
          "throughput": {
            "p50": 66,
            "p75": 53,
            "p90": 45,
            "p95": 42.7,
            "p99": 40.01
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
          "endpointId": "90ba1d03-97d5-468d-b44c-f8c99e015583",
          "cacheHitRate": 0.6663346734383331,
          "streamCancellation": true,
          "throughput": {
            "p50": 107,
            "p75": 93.5,
            "p90": 50.6,
            "p95": 39,
            "p99": 23.88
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
          "endpointId": "647ef611-8c3c-4ceb-80e3-1ced53f97444",
          "cacheHitRate": 0.8991048870815161,
          "streamCancellation": true,
          "throughput": {
            "p50": 126,
            "p75": 88,
            "p90": 74,
            "p95": 66,
            "p99": 36.91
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
          "endpointId": "14352c48-92c0-4e0f-b73a-dcafd16057bf",
          "cacheHitRate": 0.8989047295502997,
          "streamCancellation": true,
          "throughput": {
            "p50": 114,
            "p75": 92,
            "p90": 73.8,
            "p95": 60,
            "p99": 37.14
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
          "endpointId": "0ed0cc5a-aec4-4f60-b0d5-baef3b6a87f4",
          "cacheHitRate": 0.879918151552432,
          "streamCancellation": true,
          "throughput": {
            "p50": 127,
            "p75": 102.5,
            "p90": 86,
            "p95": 77,
            "p99": 53.62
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
          "endpointId": "98b6133d-ac3d-4d5c-856f-593d9d5fbaa0",
          "cacheHitRate": 0.8215439552003757,
          "streamCancellation": true,
          "throughput": {
            "p50": 91,
            "p75": 69,
            "p90": 56,
            "p95": 48,
            "p99": 35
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
          "endpointId": "3f8e9e83-5afe-4d89-8b50-295596798350",
          "cacheHitRate": 0.8056360397371604,
          "streamCancellation": true,
          "throughput": {
            "p50": 88,
            "p75": 57,
            "p90": 43,
            "p95": 34,
            "p99": 18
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
          "endpointId": "db975786-e7f6-4838-9e56-3e0b77f1bdc2",
          "cacheHitRate": 0.8574337955859129,
          "streamCancellation": true,
          "throughput": {
            "p50": 86,
            "p75": 66,
            "p90": 47,
            "p95": 37,
            "p99": 25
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
          "endpointId": "f8fc284a-08a0-491d-8718-52afb19007aa",
          "cacheHitRate": 0.7963927226076493,
          "streamCancellation": true,
          "throughput": {
            "p50": 33,
            "p75": 16.75,
            "p90": 7,
            "p95": 5,
            "p99": 3
          }
        },
        {
          "provider": "Mistral",
          "tag": "mistral/nvfp4",
          "tier": null,
          "rates": [
            1.54,
            0.154,
            4.84
          ],
          "status": 0,
          "quantization": "nvfp4",
          "privacy": "private",
          "endpointId": "8d1d52b9-bf8e-4537-965e-46eba83fd1de",
          "cacheHitRate": 0.8781534631860834,
          "streamCancellation": false,
          "throughput": {
            "p50": 86,
            "p75": 58.5,
            "p90": 45,
            "p95": 39.7,
            "p99": 29.44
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
          "endpointId": "72e21902-3a27-4603-80b4-8e498c436474",
          "cacheHitRate": 0.7418686837507794,
          "streamCancellation": false,
          "throughput": {
            "p50": 150,
            "p75": 106,
            "p90": 80,
            "p95": 55,
            "p99": 23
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
          "endpointId": "49171932-b2e3-4df4-80f9-53eadd830db9",
          "cacheHitRate": 0.8508658105810653,
          "streamCancellation": false,
          "throughput": {
            "p50": 74,
            "p75": 38,
            "p90": 30,
            "p95": 27.6,
            "p99": 13.76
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
          "endpointId": "75de0972-1f60-4b1c-b2f3-5d18113ed54d",
          "cacheHitRate": 0.851564059162362,
          "streamCancellation": true,
          "throughput": {
            "p50": 110,
            "p75": 85.75,
            "p90": 73,
            "p95": 63,
            "p99": 35.31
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
          "endpointId": "6525e7bb-8248-47fc-a3fd-ea750187fdf8",
          "cacheHitRate": 0.9114939519719673,
          "streamCancellation": true,
          "throughput": {
            "p50": 134,
            "p75": 98,
            "p90": 76,
            "p95": 63.3,
            "p99": 44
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
          "endpointId": "2389eed6-6f28-41ce-aa04-4633a4532648",
          "cacheHitRate": 0.8013877866607152,
          "streamCancellation": true,
          "throughput": {
            "p50": 115,
            "p75": 69,
            "p90": 38,
            "p95": 23,
            "p99": 8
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
          "endpointId": "a8f798b5-02d2-4271-81cf-d44b073aeab0",
          "cacheHitRate": 0.9214553877011248,
          "streamCancellation": true,
          "throughput": {
            "p50": 223,
            "p75": 130.5,
            "p90": 93,
            "p95": 66.3,
            "p99": 41.66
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
          "endpointId": "1d1b0387-30bf-4b5a-a438-c232ebfc6b2c",
          "cacheHitRate": 0.7836095584550264,
          "streamCancellation": true,
          "throughput": {
            "p50": 202,
            "p75": 128,
            "p90": 67,
            "p95": 60,
            "p99": 48.05
          }
        }
      ]
    },
    {
      "id": "baidu/ernie-5.5-flash-preview:free",
      "name": "ERNIE-5.5-Flash-Preview (free)",
      "rank": 9,
      "volume": "2.99T",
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
          "endpointId": "d8f1ef6c-9e39-443a-adb0-e5c9d716c9b1",
          "cacheHitRate": 0.8790049262333043,
          "streamCancellation": true,
          "throughput": {
            "p50": 127,
            "p75": 69,
            "p90": 38,
            "p95": 26,
            "p99": 12
          }
        }
      ]
    },
    {
      "id": "nvidia/nemotron-3.5-super-vl:free",
      "name": "Nemotron 3.5 Super VL (free)",
      "rank": 10,
      "volume": "2.87T",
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
          "endpointId": "ff554746-2f23-41b4-a264-94ee70f62cc3",
          "cacheHitRate": 0.8837086458118211,
          "streamCancellation": true,
          "throughput": {
            "p50": 121,
            "p75": 83,
            "p90": 51,
            "p95": 37,
            "p99": 17
          }
        }
      ]
    },
    {
      "id": "deepseek/deepseek-v4-flash-0731",
      "name": "DeepSeek V4 Flash 0731",
      "rank": 11,
      "volume": "2.5T",
      "endpoints": [
        {
          "provider": "Wafer",
          "tag": "wafer/us",
          "tier": null,
          "rates": [
            0.0458,
            0.035,
            0.27
          ],
          "status": 0,
          "quantization": "nvfp4",
          "privacy": "private",
          "endpointId": "7ff39bf4-2128-455b-b2b5-42e48371865e",
          "cacheHitRate": 0.6294494783345953,
          "streamCancellation": true,
          "throughput": {
            "p50": 136,
            "p75": 114,
            "p90": 95,
            "p95": 83,
            "p99": 60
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
          "endpointId": "b8dd64fa-0427-4e72-9a66-3c348e4acc75",
          "cacheHitRate": 0.6188746700612369,
          "streamCancellation": true,
          "throughput": {
            "p50": 66.5,
            "p75": 45,
            "p90": 26.1,
            "p95": 18,
            "p99": 7.91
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
          "endpointId": "c1980fff-0a72-4bce-8d62-a7d3fc582200",
          "cacheHitRate": 0.6067657763198873,
          "streamCancellation": true,
          "throughput": {
            "p50": 106,
            "p75": 71,
            "p90": 53,
            "p95": 44,
            "p99": 23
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
          "endpointId": "57c1bfab-049c-4d6a-ab34-ac1007a6043b",
          "cacheHitRate": 0.6456431299572755,
          "streamCancellation": true,
          "throughput": {
            "p50": 42,
            "p75": 32,
            "p90": 24,
            "p95": 20,
            "p99": 14
          }
        },
        {
          "provider": "Cohere",
          "tag": "cohere/fp8",
          "tier": null,
          "rates": [
            0.08,
            0.035,
            0.27
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "8c159387-cf23-4595-970c-589478abda17",
          "cacheHitRate": 0.7585809789060842,
          "streamCancellation": true,
          "throughput": {
            "p50": 177,
            "p75": 132,
            "p90": 105,
            "p95": 88,
            "p99": 46.91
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
          "endpointId": "d880a270-04ff-479c-b312-6246c0f985b0",
          "cacheHitRate": 0.9727825452011082,
          "streamCancellation": true,
          "throughput": {
            "p50": 77,
            "p75": 53,
            "p90": 32,
            "p95": 19,
            "p99": 13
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
          "endpointId": "6adda83c-1b10-42e2-a4af-708cbc1a29f6",
          "cacheHitRate": 0.5375676705999846,
          "streamCancellation": true,
          "throughput": {
            "p50": 112,
            "p75": 75,
            "p90": 56,
            "p95": 45,
            "p99": 27.91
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
          "endpointId": "cb029acf-a84f-4280-8103-909d269e1e5f",
          "cacheHitRate": 0.8549450271973152,
          "streamCancellation": true,
          "throughput": {
            "p50": 183,
            "p75": 126,
            "p90": 85,
            "p95": 66,
            "p99": 39.91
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
          "endpointId": "4d5286fc-8f37-40c2-a518-e1ae100d45fc",
          "cacheHitRate": 0.49966254428025436,
          "streamCancellation": true,
          "throughput": {
            "p50": 121,
            "p75": 101,
            "p90": 86,
            "p95": 78,
            "p99": 58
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
          "endpointId": "47a93b18-a9c6-485b-9a47-2afb6ca790dc",
          "cacheHitRate": 0.5941879243773966,
          "streamCancellation": true,
          "throughput": {
            "p50": 184,
            "p75": 117,
            "p90": 73,
            "p95": 56,
            "p99": 35.74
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
          "endpointId": "ceaae883-4cba-45dd-b986-5cd0e6bf06af",
          "cacheHitRate": 0.5197613383830045,
          "streamCancellation": true,
          "throughput": {
            "p50": 187,
            "p75": 100,
            "p90": 62,
            "p95": 50,
            "p99": 31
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
          "endpointId": "f45eb809-95d6-4a0b-8b13-7f56a7b86375",
          "cacheHitRate": 0.8833341666762936,
          "streamCancellation": true,
          "throughput": {
            "p50": 161,
            "p75": 117,
            "p90": 85,
            "p95": 68,
            "p99": 38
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
          "endpointId": "cbfecbd7-9a18-45ea-bcd1-fabaa868db5c",
          "cacheHitRate": 0.5812113176814463,
          "streamCancellation": true,
          "throughput": {
            "p50": 131,
            "p75": 107,
            "p90": 87,
            "p95": 73,
            "p99": 39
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
          "endpointId": "89e67dfe-8499-4a5c-a1eb-2baf0e8d63ee",
          "cacheHitRate": 0.8804183602747946,
          "streamCancellation": false,
          "throughput": {
            "p50": 102,
            "p75": 69,
            "p90": 47,
            "p95": 42,
            "p99": 24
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
          "endpointId": "7ab874b8-b7a6-4a68-ac06-8e5e47f85ac9",
          "cacheHitRate": 0.8298116943094351,
          "streamCancellation": false,
          "throughput": {
            "p50": 180,
            "p75": 117,
            "p90": 74,
            "p95": 57,
            "p99": 36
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
          "endpointId": "3dc8bdba-8bee-42b8-9c9e-0d295c28e385",
          "cacheHitRate": 0.27970147674257073,
          "streamCancellation": true,
          "throughput": {
            "p50": 85,
            "p75": 65,
            "p90": 47,
            "p95": 37,
            "p99": 19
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
          "endpointId": "7ea04f8c-6dd4-48b6-826a-6c36b3c5e631",
          "cacheHitRate": 0.6985854876151892,
          "streamCancellation": true,
          "throughput": {
            "p50": 37,
            "p75": 30,
            "p90": 24,
            "p95": 21,
            "p99": 16.07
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
          "endpointId": "5c1818a9-3b96-4418-b539-c1a28648f14d",
          "cacheHitRate": 0.7850168435964421,
          "streamCancellation": true,
          "throughput": {
            "p50": 52,
            "p75": 37,
            "p90": 24,
            "p95": 16,
            "p99": 10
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
          "endpointId": "e48f3cc5-cecd-4095-99e2-297f51f36d7b",
          "cacheHitRate": 0.9126969808473133,
          "streamCancellation": false,
          "throughput": {
            "p50": 24,
            "p75": 22,
            "p90": 20,
            "p95": 19,
            "p99": 13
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
          "endpointId": "f098dac5-389b-4ba6-baa1-327d1c2f73a6",
          "cacheHitRate": 0.9111719913144195,
          "streamCancellation": false,
          "throughput": {
            "p50": 95.5,
            "p75": 73,
            "p90": 52.3,
            "p95": 43.2,
            "p99": 30.09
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
          "endpointId": "7c625951-5a90-46e0-a2ba-c14b9fda1bed",
          "cacheHitRate": 0.6370079469286676,
          "streamCancellation": false,
          "throughput": {
            "p50": 91,
            "p75": 63,
            "p90": 46,
            "p95": 38,
            "p99": 26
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
          "endpointId": "0e109a51-3bc0-4d63-bb6f-5ef2583dad5a",
          "cacheHitRate": 0.558336143901068,
          "streamCancellation": true,
          "throughput": {
            "p50": 46,
            "p75": 34,
            "p90": 22,
            "p95": 12,
            "p99": 3
          }
        },
        {
          "provider": "Baidu",
          "tag": "baidu/fp8",
          "tier": null,
          "rates": [
            0.44,
            0.014,
            1.32
          ],
          "status": -5,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "223c54e7-4db1-4098-980f-47741e7637ab",
          "cacheHitRate": 0,
          "streamCancellation": true
        }
      ]
    },
    {
      "id": "amazon/ergo-1.0",
      "name": "Amazon Ergo",
      "rank": 12,
      "volume": "1.83T",
      "endpoints": [
        {
          "provider": "Chutes",
          "tag": "chutes/mxfp4",
          "tier": null,
          "rates": [
            0.595,
            0.0299999,
            1.855
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "logs",
          "endpointId": "23e6388d-8b09-4c96-b498-e12ff71f2fc2",
          "cacheHitRate": 0.8375015179135508,
          "streamCancellation": true,
          "throughput": {
            "p50": 58,
            "p75": 50,
            "p90": 44,
            "p95": 39.75,
            "p99": 27
          }
        },
        {
          "provider": "Relace",
          "tag": "relace/mxfp4",
          "tier": null,
          "rates": [
            0.8,
            0.03,
            2.5
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "0152e705-2d88-48ec-88f1-638f3b4ff4c5",
          "cacheHitRate": 0.9546982191558724,
          "streamCancellation": true,
          "throughput": {
            "p50": 127,
            "p75": 85,
            "p90": 43,
            "p95": 31,
            "p99": 16.38
          }
        },
        {
          "provider": "InferenceNet",
          "tag": "inference-net/mxfp4/us",
          "tier": null,
          "rates": [
            0.9,
            0.027,
            2.7
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "c5eb3f80-f51a-49c2-9c74-34c0a2297916",
          "cacheHitRate": 0.9827233351843369,
          "streamCancellation": true,
          "throughput": {
            "p50": 122,
            "p75": 102,
            "p90": 82,
            "p95": 62,
            "p99": 35
          }
        },
        {
          "provider": "InferenceNet",
          "tag": "inference-net/mxfp4",
          "tier": null,
          "rates": [
            0.9,
            0.027,
            2.7
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "39107a0b-bfcd-4049-bc83-f16861884c09",
          "cacheHitRate": 0.9755862914616796,
          "streamCancellation": true,
          "throughput": {
            "p50": 118,
            "p75": 91,
            "p90": 64,
            "p95": 54,
            "p99": 28
          }
        },
        {
          "provider": "Io Net",
          "tag": "io-net/fp4",
          "tier": null,
          "rates": [
            0.9,
            0.081,
            2.7
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "a9ce8961-905b-44db-a130-7868924ea273",
          "cacheHitRate": 0.9316865576702107,
          "streamCancellation": true,
          "throughput": {
            "p50": 202,
            "p75": 132,
            "p90": 82.4,
            "p95": 60,
            "p99": 43.1
          }
        },
        {
          "provider": "Wafer",
          "tag": "wafer/mxfp4",
          "tier": null,
          "rates": [
            1,
            0.03,
            3
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "906efcce-3dd5-470c-94d1-0172dae94cf0",
          "cacheHitRate": 0.9540742719377853,
          "streamCancellation": true,
          "throughput": {
            "p50": 90,
            "p75": 52,
            "p90": 30,
            "p95": 22.8,
            "p99": 14
          }
        },
        {
          "provider": "PrimaLabs",
          "tag": "primalabs",
          "tier": null,
          "rates": [
            1,
            0.03,
            3
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "136196d3-cb8d-49d3-b91b-2e8e4a2dcbfe",
          "cacheHitRate": 0.9190992188170969,
          "streamCancellation": false,
          "throughput": {
            "p50": 147,
            "p75": 113,
            "p90": 74,
            "p95": 50.4,
            "p99": 14
          }
        },
        {
          "provider": "AkashML",
          "tag": "akashml/fp4",
          "tier": null,
          "rates": [
            1,
            0.03,
            3
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "25d74339-6f7d-49ad-a076-5bb23a52607a",
          "cacheHitRate": 0.9527554398544102,
          "streamCancellation": true,
          "throughput": {
            "p50": 109,
            "p75": 79,
            "p90": 49,
            "p95": 37,
            "p99": 20.58
          }
        },
        {
          "provider": "Pareto Inference",
          "tag": "pareto-inference/mxfp4",
          "tier": null,
          "rates": [
            1,
            0.03,
            3
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "2d8a1f4c-cb02-4ce9-994d-d52bbdc2cde7",
          "cacheHitRate": 0.9690715668533909,
          "streamCancellation": false,
          "throughput": {
            "p50": 136,
            "p75": 109,
            "p90": 82,
            "p95": 65,
            "p99": 39
          }
        },
        {
          "provider": "Reka",
          "tag": "reka",
          "tier": null,
          "rates": [
            1,
            0.1,
            3
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "6491fa81-de18-4c24-8e0d-7bd6ed307135",
          "cacheHitRate": 0.9337247599837342,
          "streamCancellation": true,
          "throughput": {
            "p50": 154,
            "p75": 111,
            "p90": 77,
            "p95": 62,
            "p99": 38
          }
        },
        {
          "provider": "Featherless",
          "tag": "featherless/mxfp4",
          "tier": null,
          "rates": [
            1,
            0.03,
            3
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "412f3d3b-49a1-4981-bc76-7e18e7104cf7",
          "cacheHitRate": 0,
          "streamCancellation": true,
          "throughput": {
            "p50": 95,
            "p75": 63,
            "p90": 43,
            "p95": 35,
            "p99": 17.21
          }
        },
        {
          "provider": "Morph",
          "tag": "morph/fp4",
          "tier": null,
          "rates": [
            1,
            0.03,
            3
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "a343a86e-5ced-492c-a828-327c9361b964",
          "cacheHitRate": 0.9647539849851621,
          "streamCancellation": true,
          "throughput": {
            "p50": 59,
            "p75": 51.25,
            "p90": 46,
            "p95": 42.9,
            "p99": 29.84
          }
        },
        {
          "provider": "Amazon Bedrock",
          "tag": "amazon-bedrock/global",
          "tier": null,
          "rates": [
            1,
            0.03,
            3
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "b3918414-a360-408a-89fa-34fba197b7b2",
          "cacheHitRate": 0.9501940944648425,
          "streamCancellation": false,
          "throughput": {
            "p50": 153,
            "p75": 77,
            "p90": 36,
            "p95": 23,
            "p99": 15
          }
        },
        {
          "provider": "Amazon Bedrock",
          "tag": "amazon-bedrock/us",
          "tier": null,
          "rates": [
            1.1,
            0.033,
            3.3
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "220505d8-40e5-4148-94f9-3807580db074",
          "cacheHitRate": 0.9328656199365756,
          "streamCancellation": false,
          "throughput": {
            "p50": 102,
            "p75": 46,
            "p90": 25,
            "p95": 19,
            "p99": 11
          }
        }
      ]
    },
    {
      "id": "deepseek/deepseek-v4-flash",
      "name": "DeepSeek V4 Flash 0423",
      "rank": 13,
      "volume": "1.77T",
      "endpoints": [
        {
          "provider": "Baidu",
          "tag": "baidu/fp8",
          "tier": null,
          "rates": [
            0.0371,
            0.00742,
            0.0742
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "fa22fe84-7ea9-49b0-a8eb-4d87ede9de31",
          "cacheHitRate": 0.6783546524643872,
          "streamCancellation": true,
          "throughput": {
            "p50": 88,
            "p75": 74,
            "p90": 58,
            "p95": 49,
            "p99": 36.91
          }
        },
        {
          "provider": "StreamLake",
          "tag": "streamlake/fp8",
          "tier": null,
          "rates": [
            0.03724,
            0.007448,
            0.07448
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "13515b01-fed6-4afb-a382-ca3b4d7d7b8b",
          "cacheHitRate": 0.6616116469175796,
          "streamCancellation": true,
          "throughput": {
            "p50": 89,
            "p75": 63,
            "p90": 45,
            "p95": 38,
            "p99": 28
          }
        },
        {
          "provider": "Cohere",
          "tag": "cohere/fp8",
          "tier": null,
          "rates": [
            0.07,
            0.014,
            0.14
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "bcaeaab6-017d-410f-9fbb-1e48e5667e25",
          "cacheHitRate": 0.30414900596378025,
          "streamCancellation": true,
          "throughput": {
            "p50": 274,
            "p75": 148,
            "p90": 109.8,
            "p95": 90.4,
            "p99": 54.16
          }
        },
        {
          "provider": "Relace",
          "tag": "relace/fp4",
          "tier": null,
          "rates": [
            0.07,
            0.04,
            0.5
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "f967eede-84b1-45f9-8c98-50f4feb2d8a8",
          "cacheHitRate": 0.7819380906214539,
          "streamCancellation": true,
          "throughput": {
            "p50": 149,
            "p75": 97,
            "p90": 62,
            "p95": 50,
            "p99": 32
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
          "endpointId": "2aa0d47a-c862-4825-b5ae-647e6551bd80",
          "cacheHitRate": 0.8065930695338388,
          "streamCancellation": true,
          "throughput": {
            "p50": 86,
            "p75": 64,
            "p90": 47.8,
            "p95": 37.8,
            "p99": 22.36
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
          "endpointId": "934a69f9-bd54-474b-beca-24560f721e12",
          "cacheHitRate": 0.6588792668236632,
          "streamCancellation": true,
          "throughput": {
            "p50": 115,
            "p75": 79,
            "p90": 56,
            "p95": 45,
            "p99": 27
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
          "endpointId": "e0ed4c27-3f53-4928-bbee-2948494ec1f0",
          "cacheHitRate": 0.45297847162853455,
          "streamCancellation": false,
          "throughput": {
            "p50": 116,
            "p75": 97,
            "p90": 64,
            "p95": 51,
            "p99": 39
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
          "endpointId": "6f98ee37-bfe4-4953-94f5-4601905adabc",
          "cacheHitRate": 0.6310950526155389,
          "streamCancellation": true,
          "throughput": {
            "p50": 105,
            "p75": 73,
            "p90": 51,
            "p95": 39,
            "p99": 22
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
          "endpointId": "e9c6a329-3555-418b-8686-a3cb8e787237",
          "cacheHitRate": 0.6199932045058819,
          "streamCancellation": true,
          "throughput": {
            "p50": 96,
            "p75": 66,
            "p90": 47,
            "p95": 37,
            "p99": 21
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
          "endpointId": "5609cd31-6dfa-4256-a82a-c6595f8b3526",
          "cacheHitRate": 0.01704891040567191,
          "streamCancellation": true,
          "throughput": {
            "p50": 83,
            "p75": 48.5,
            "p90": 31,
            "p95": 30,
            "p99": 8.96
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
          "endpointId": "e0865465-6069-4c7b-af2b-cc4d8f7fc617",
          "cacheHitRate": 0.5188055903792904,
          "streamCancellation": true,
          "throughput": {
            "p50": 163,
            "p75": 125,
            "p90": 98,
            "p95": 78,
            "p99": 48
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
          "endpointId": "f371f6c3-f895-4fed-be39-7549dec64dbd",
          "cacheHitRate": 0.7791810650982566,
          "streamCancellation": true,
          "throughput": {
            "p50": 127,
            "p75": 84,
            "p90": 56,
            "p95": 43,
            "p99": 32.54
          }
        }
      ]
    },
    {
      "id": "xiaomi/mimo-v2.6-flash",
      "name": "MiMo-V2.6-Flash",
      "rank": 14,
      "volume": "1.57T",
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
          "endpointId": "e4495a5b-36ee-45b8-be70-95af1fa34dc7",
          "cacheHitRate": 0.060911777850307464,
          "streamCancellation": false,
          "throughput": {
            "p50": 19,
            "p75": 12,
            "p90": 7,
            "p95": 5,
            "p99": 2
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
          "endpointId": "11acf9dd-150f-425d-a435-0a977e7c212a",
          "cacheHitRate": 0.8059738549769865,
          "streamCancellation": true,
          "throughput": {
            "p50": 157,
            "p75": 110,
            "p90": 79,
            "p95": 59,
            "p99": 12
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
          "endpointId": "5a4f83c9-eb01-4268-a607-eaf6d5ce435a",
          "cacheHitRate": 0.976374096615103,
          "streamCancellation": true,
          "throughput": {
            "p50": 68,
            "p75": 44,
            "p90": 28,
            "p95": 20,
            "p99": 12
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
          "endpointId": "8f1a1d4b-adc8-465f-860a-4dc2aad88765",
          "cacheHitRate": 0.8349511317605052,
          "streamCancellation": true,
          "throughput": {
            "p50": 88,
            "p75": 60,
            "p90": 41,
            "p95": 31,
            "p99": 16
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
          "endpointId": "6f7ea660-c5e2-492e-8a39-ec254953b3ae",
          "cacheHitRate": 0.9323942760247746,
          "streamCancellation": false,
          "throughput": {
            "p50": 33,
            "p75": 27,
            "p90": 20,
            "p95": 15,
            "p99": 9
          }
        },
        {
          "provider": "Makora",
          "tag": "makora/fp8",
          "tier": null,
          "rates": [
            0.15,
            0.008,
            0.3
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "784c9d91-dce7-4a89-adc1-98960547e58e",
          "cacheHitRate": 0.779838730839724,
          "streamCancellation": true,
          "throughput": {
            "p50": 137,
            "p75": 93,
            "p90": 61,
            "p95": 46,
            "p99": 26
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
          "endpointId": "3331e09c-fd08-44fc-a81c-12142f4570ef",
          "cacheHitRate": 0.7011799608291208,
          "streamCancellation": false,
          "throughput": {
            "p50": 33,
            "p75": 24,
            "p90": 20,
            "p95": 17,
            "p99": 13
          }
        },
        {
          "provider": "Featherless",
          "tag": "featherless/fp8",
          "tier": null,
          "rates": [
            0.25,
            0.05,
            0.8
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "db2974fc-c652-453b-a8b2-35e2d63de966",
          "cacheHitRate": 0.6610009859534011,
          "streamCancellation": true,
          "throughput": {
            "p50": 167,
            "p75": 99,
            "p90": 60,
            "p95": 43,
            "p99": 17.02
          }
        }
      ]
    },
    {
      "id": "tencent/hy4",
      "name": "Hy4",
      "rank": 15,
      "volume": "1.19T",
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
          "endpointId": "b5b076de-19fd-4e5c-adc2-2420a425969e",
          "cacheHitRate": 0.9647631913526052,
          "streamCancellation": false,
          "throughput": {
            "p50": 42,
            "p75": 25,
            "p90": 16,
            "p95": 13,
            "p99": 9
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/fp8",
          "tier": null,
          "rates": [
            0.834,
            0.042,
            2.501
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "5a80a95d-eac2-4bd6-bc5d-8c7ea5447905",
          "cacheHitRate": 0.9579777605993586,
          "streamCancellation": true,
          "throughput": {
            "p50": 53,
            "p75": 43,
            "p90": 30.3,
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
          "endpointId": "93cee100-42d7-43b4-a5b8-ac51f44dafea",
          "cacheHitRate": 0.7297493870097844,
          "streamCancellation": true,
          "throughput": {
            "p50": 81,
            "p75": 70,
            "p90": 55,
            "p95": 42,
            "p99": 14
          }
        }
      ]
    },
    {
      "id": "thinkingmachines/inkling-2-small",
      "name": "Inkling 2 Small",
      "rank": 16,
      "volume": "1.14T",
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
          "endpointId": "05f7ae8d-5a6b-4ad0-98f0-6761bf580ada",
          "cacheHitRate": 0.9584614783638291,
          "streamCancellation": false,
          "throughput": {
            "p50": 138,
            "p75": 90,
            "p90": 56.4,
            "p95": 46,
            "p99": 35.64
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
          "endpointId": "f3ffa6f6-7ad5-4e52-b474-180aa53e9c62",
          "cacheHitRate": 0.9672959714979751,
          "streamCancellation": false,
          "throughput": {
            "p50": 124,
            "p75": 85,
            "p90": 50,
            "p95": 38,
            "p99": 22
          }
        },
        {
          "provider": "Cloudflare",
          "tag": "cloudflare",
          "tier": null,
          "rates": [
            0.15,
            0.03,
            0.5
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "08ab65a7-9311-4af8-91c9-572b78619d03",
          "cacheHitRate": 0.9579838559063856,
          "streamCancellation": true,
          "throughput": {
            "p50": 162,
            "p75": 111,
            "p90": 71,
            "p95": 54,
            "p99": 30.85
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
          "endpointId": "bbdb95c2-f953-450c-b1f3-318e8d2f27ac",
          "cacheHitRate": 0.8746442576051704,
          "streamCancellation": true,
          "throughput": {
            "p50": 28,
            "p75": 16,
            "p90": 8,
            "p95": 5,
            "p99": 2.01
          }
        },
        {
          "provider": "Fireworks",
          "tag": "fireworks",
          "tier": null,
          "rates": [
            0.3,
            0.03,
            1
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "29930655-05ea-4bc8-a502-eb178f39df3f",
          "cacheHitRate": 0.9568518354615537,
          "streamCancellation": true,
          "throughput": {
            "p50": 37,
            "p75": 28,
            "p90": 22.2,
            "p95": 18,
            "p99": 10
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
          "endpointId": "20d97dcb-e388-4982-898f-6093d42edc1b",
          "cacheHitRate": 0.970451174443605,
          "streamCancellation": false,
          "throughput": {
            "p50": 87,
            "p75": 52,
            "p90": 33,
            "p95": 25,
            "p99": 17.46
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
          "endpointId": "2ecd9d9a-0149-4973-895f-e83ebb873f27",
          "cacheHitRate": 0.9448748581121966,
          "streamCancellation": true,
          "throughput": {
            "p50": 162,
            "p75": 118,
            "p90": 76,
            "p95": 45,
            "p99": 10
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
          "endpointId": "821e0440-99a2-49d1-9d90-e230918def0e",
          "cacheHitRate": 0.926492514126209,
          "streamCancellation": false,
          "throughput": {
            "p50": 118,
            "p75": 91,
            "p90": 67.8,
            "p95": 51,
            "p99": 18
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
          "endpointId": "bd577d0d-95e5-4587-847b-1d7b8f42f7ba",
          "cacheHitRate": 0.8684290619357732,
          "streamCancellation": true,
          "throughput": {
            "p50": 158,
            "p75": 101,
            "p90": 51,
            "p95": 33,
            "p99": 15
          }
        }
      ]
    },
    {
      "id": "z-ai/glm-5.2",
      "name": "GLM 5.2",
      "rank": 17,
      "volume": "973B",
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
          "endpointId": "86222e91-4c6b-4fd6-823d-9e3de0b044fa",
          "cacheHitRate": 0.6415393530218222,
          "streamCancellation": true,
          "throughput": {
            "p50": 81,
            "p75": 67,
            "p90": 55,
            "p95": 48,
            "p99": 33.22
          }
        },
        {
          "provider": "Wafer",
          "tag": "wafer/us",
          "tier": null,
          "rates": [
            0.007,
            0.006,
            5.8
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "109db0e9-3511-468c-9a73-a8128eed7137",
          "cacheHitRate": 0.9057796648690672,
          "streamCancellation": true,
          "throughput": {
            "p50": 168,
            "p75": 131,
            "p90": 96,
            "p95": 72,
            "p99": 33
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
          "endpointId": "515ff417-d0f5-4455-9f58-b5a82be6d842",
          "cacheHitRate": 0.8308558247608646,
          "streamCancellation": true,
          "throughput": {
            "p50": 60,
            "p75": 54,
            "p90": 48,
            "p95": 42,
            "p99": 30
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
          "endpointId": "f63eff9a-3ae9-4bad-9303-ba1709491054",
          "cacheHitRate": 0.7318072092586286,
          "streamCancellation": true,
          "throughput": {
            "p50": 162,
            "p75": 134,
            "p90": 102,
            "p95": 86,
            "p99": 55.4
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
          "endpointId": "d3402db2-8df2-4611-8495-9c1c08ebc154",
          "cacheHitRate": 0.9120766612043817,
          "streamCancellation": true,
          "throughput": {
            "p50": 36,
            "p75": 26,
            "p90": 19,
            "p95": 17,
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
          "endpointId": "58d896f7-129c-4687-9f6b-8fe19dba81b8",
          "cacheHitRate": 0.6850740819933449,
          "streamCancellation": true,
          "throughput": {
            "p50": 60,
            "p75": 42,
            "p90": 27,
            "p95": 19,
            "p99": 8.34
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
          "endpointId": "6260c35a-6fd4-44be-98c0-3c3d4edbb56f",
          "cacheHitRate": 0.4588171043834342,
          "streamCancellation": true,
          "throughput": {
            "p50": 53,
            "p75": 31,
            "p90": 15,
            "p95": 11,
            "p99": 7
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
          "endpointId": "c2317f99-2076-48bf-87aa-2c27ab98f70e",
          "cacheHitRate": 0.6254272931493166,
          "streamCancellation": true,
          "throughput": {
            "p50": 216,
            "p75": 169,
            "p90": 104,
            "p95": 63,
            "p99": 51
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
          "endpointId": "ae3052d2-2dc9-42c7-b7ec-45b3a9c57f7e",
          "cacheHitRate": 0.8535249693091678,
          "streamCancellation": false,
          "throughput": {
            "p50": 72,
            "p75": 64,
            "p90": 60,
            "p95": 56,
            "p99": 40.18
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
          "status": -2,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "2bb351d3-a495-4291-9a64-662c53c5b113",
          "cacheHitRate": 0.4030666587118905,
          "streamCancellation": true,
          "throughput": {
            "p50": 89,
            "p75": 70.75,
            "p90": 64.5,
            "p95": 56.75,
            "p99": 22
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
          "endpointId": "ba212ec2-c6fd-4672-aaa6-4589bf6be0bf",
          "cacheHitRate": 0.6765600292961663,
          "streamCancellation": true,
          "throughput": {
            "p50": 72,
            "p75": 44,
            "p90": 25,
            "p95": 17,
            "p99": 9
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
          "endpointId": "05df9019-c427-4841-84e6-b20a20abccbb",
          "cacheHitRate": 0.3354980956311346,
          "streamCancellation": true,
          "throughput": {
            "p50": 73,
            "p75": 38,
            "p90": 16.4,
            "p95": 11,
            "p99": 6.28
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
          "endpointId": "98eed1d3-8593-4a46-a8a6-c47e8fb2ab0f",
          "cacheHitRate": 0.635793319917306,
          "streamCancellation": false,
          "throughput": {
            "p50": 44,
            "p75": 40.25,
            "p90": 33.3,
            "p95": 27.3,
            "p99": 23.73
          }
        },
        {
          "provider": "Chutes",
          "tag": "chutes/int4",
          "tier": null,
          "rates": [
            1.05,
            0.105,
            3.35
          ],
          "status": 0,
          "quantization": "int4",
          "privacy": "logs",
          "endpointId": "ed286ff9-9409-478e-8a5d-0201a60ac872",
          "cacheHitRate": 0.27479023318160195,
          "streamCancellation": true,
          "throughput": {
            "p50": 26,
            "p75": 24,
            "p90": 19.6,
            "p95": 17,
            "p99": 12.4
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
          "endpointId": "cf619326-0fce-4c6e-8143-510941e091b0",
          "cacheHitRate": 0.6174507314195585,
          "streamCancellation": false,
          "throughput": {
            "p50": 58.5,
            "p75": 48,
            "p90": 36,
            "p95": 27.15,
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
          "endpointId": "f842b990-479a-4ef3-b883-0caaf1da5932",
          "cacheHitRate": 0.653884377522092,
          "streamCancellation": false,
          "throughput": {
            "p50": 151,
            "p75": 137.5,
            "p90": 125.2,
            "p95": 105.2,
            "p99": 56.44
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
          "endpointId": "78c8ae59-a960-4a40-bb26-0c94381848c9",
          "cacheHitRate": 0.7502745734424902,
          "streamCancellation": true,
          "throughput": {
            "p50": 108.5,
            "p75": 82.25,
            "p90": 57.5,
            "p95": 51,
            "p99": 35.75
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
          "endpointId": "aaf91835-0c0a-4e0e-8b83-af689c6a2a4e",
          "cacheHitRate": 0.7703494956437159,
          "streamCancellation": true,
          "throughput": {
            "p50": 177,
            "p75": 130,
            "p90": 98,
            "p95": 74,
            "p99": 42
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
          "endpointId": "cd46df79-a451-442a-8522-77b509c7dd8d",
          "cacheHitRate": 0.6542312677002832,
          "streamCancellation": true,
          "throughput": {
            "p50": 95,
            "p75": 68,
            "p90": 50,
            "p95": 44.5,
            "p99": 38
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
          "endpointId": "e6efeae0-daac-444c-b612-6ea7295ac894",
          "cacheHitRate": 0.5662957663178172,
          "streamCancellation": true,
          "throughput": {
            "p50": 83,
            "p75": 72,
            "p90": 56.6,
            "p95": 42,
            "p99": 25.84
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
          "endpointId": "8a4a8285-addf-4bb6-87fc-707f6f9eb3c5",
          "cacheHitRate": 0.6189354668438107,
          "streamCancellation": true,
          "throughput": {
            "p50": 184,
            "p75": 131,
            "p90": 89.9,
            "p95": 69,
            "p99": 55
          }
        },
        {
          "provider": "Friendli",
          "tag": "friendli/zdr",
          "tier": null,
          "rates": [
            1.4,
            0.26,
            4.4
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "e7113236-8b75-417a-add3-b5a5579bcf38",
          "cacheHitRate": 0.8106276982603681,
          "streamCancellation": true,
          "throughput": {
            "p50": 115,
            "p75": 92,
            "p90": 71,
            "p95": 57,
            "p99": 31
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
          "endpointId": "442ea97f-ad5e-40d5-b9a6-66e9e0417dce",
          "cacheHitRate": 0.9141423025110601,
          "streamCancellation": true,
          "throughput": {
            "p50": 67,
            "p75": 55,
            "p90": 44,
            "p95": 38.75,
            "p99": 27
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
          "endpointId": "4c134f42-ca48-4e2b-9668-3b7f118f90ba",
          "cacheHitRate": 0.7909590975499056,
          "streamCancellation": true,
          "throughput": {
            "p50": 215,
            "p75": 176.25,
            "p90": 144,
            "p95": 122,
            "p99": 95.66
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
          "endpointId": "cec37412-e6c6-4859-8b2c-a3f547f49178",
          "cacheHitRate": 0.6487014083566481,
          "streamCancellation": true,
          "throughput": {
            "p50": 209.5,
            "p75": 172,
            "p90": 135,
            "p95": 117,
            "p99": 85.35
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
          "endpointId": "7bd34824-0f4a-4ef4-a9b6-94856b97b491",
          "cacheHitRate": 0.48033396790732436,
          "streamCancellation": false,
          "throughput": {
            "p50": 99,
            "p75": 49,
            "p90": 32,
            "p95": 26,
            "p99": 23
          }
        }
      ]
    },
    {
      "id": "qwen/qwen3.8-flash",
      "name": "Qwen3.8 Flash",
      "rank": 18,
      "volume": "867B",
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
          "endpointId": "c00f8f3f-fcaf-4087-92b2-60d0b8402813",
          "cacheHitRate": 0.8637445209363529,
          "streamCancellation": false,
          "throughput": {
            "p50": 57,
            "p75": 44,
            "p90": 32,
            "p95": 27,
            "p99": 17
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
          "endpointId": "84b1e4a7-5aed-4464-818f-1994f0b4ee18",
          "cacheHitRate": 0.49598004358303766,
          "streamCancellation": false,
          "throughput": {
            "p50": 77,
            "p75": 57,
            "p90": 46,
            "p95": 40,
            "p99": 27
          },
          "write": 0.2
        }
      ]
    },
    {
      "id": "xiaomi/mimo-v2.6-pro",
      "name": "MiMo-V2.6-Pro",
      "rank": 19,
      "volume": "823B",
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
          "endpointId": "2605413e-4a82-494f-ba65-d75f37ac3f11",
          "cacheHitRate": 0.44890130374396925,
          "streamCancellation": true,
          "throughput": {
            "p50": 43,
            "p75": 28,
            "p90": 19,
            "p95": 15,
            "p99": 7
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
          "endpointId": "4354fc36-b8ab-4ced-aa8c-0efb6b4523f1",
          "cacheHitRate": 0.899913765711538,
          "streamCancellation": false,
          "throughput": {
            "p50": 37,
            "p75": 30,
            "p90": 23,
            "p95": 19,
            "p99": 12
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
          "endpointId": "88c54a5a-ef06-404a-9445-9f998779850e",
          "cacheHitRate": 0.8952483720786321,
          "streamCancellation": false,
          "throughput": {
            "p50": 155,
            "p75": 118,
            "p90": 84,
            "p95": 60,
            "p99": 32
          }
        }
      ]
    },
    {
      "id": "deepseek/deepseek-v4-pro-0813",
      "name": "DeepSeek V4 Pro 0813",
      "rank": 20,
      "volume": "822B",
      "endpoints": [
        {
          "provider": "Relace",
          "tag": "relace/fp4",
          "tier": null,
          "rates": [
            0.1307,
            0.13,
            4.4
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "7c95abfd-8b25-4b0e-9593-133c65327763",
          "cacheHitRate": 0.7592091831829003,
          "streamCancellation": true,
          "throughput": {
            "p50": 88,
            "p75": 68,
            "p90": 51,
            "p95": 36,
            "p99": 10
          }
        },
        {
          "provider": "Baidu",
          "tag": "baidu/fp8",
          "tier": null,
          "rates": [
            0.1452,
            0.00462,
            0.4356
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "a040a5d7-5f1a-416e-bc79-f4b86d692ba5",
          "cacheHitRate": 0.8093274277025722,
          "streamCancellation": true,
          "throughput": {
            "p50": 44,
            "p75": 37,
            "p90": 27,
            "p95": 25,
            "p99": 20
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
          "endpointId": "3b1b0465-08e5-4144-9b29-24eb9e7d572d",
          "cacheHitRate": 0.8244155525091474,
          "streamCancellation": true,
          "throughput": {
            "p50": 84,
            "p75": 55,
            "p90": 35,
            "p95": 31,
            "p99": 27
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
          "provider": "Wafer",
          "tag": "wafer/mxfp4",
          "tier": null,
          "rates": [
            0.8,
            0.274,
            4.3
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "9469918e-687e-4536-ad5e-cff40023919c",
          "cacheHitRate": 0.6964261232093145,
          "streamCancellation": true,
          "throughput": {
            "p50": 111,
            "p75": 87,
            "p90": 71,
            "p95": 63,
            "p99": 46
          }
        },
        {
          "provider": "Wafer",
          "tag": "wafer/us",
          "tier": null,
          "rates": [
            1,
            0.097,
            4.3
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "ad29d296-177b-42da-8d62-dd507d9ec1be",
          "cacheHitRate": 0.8194501748353477,
          "streamCancellation": true,
          "throughput": {
            "p50": 97,
            "p75": 71,
            "p90": 56,
            "p95": 48,
            "p99": 29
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
          "endpointId": "14acca78-ab55-4cb7-9886-89b36739b35f",
          "cacheHitRate": 0.9364202837865307,
          "streamCancellation": true,
          "throughput": {
            "p50": 74,
            "p75": 53,
            "p90": 44,
            "p95": 39.2,
            "p99": 26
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
          "endpointId": "8c1a21b1-037c-4f76-a5b4-63929a2c1af5",
          "cacheHitRate": 0.8152135862971824,
          "streamCancellation": false,
          "throughput": {
            "p50": 55,
            "p75": 36,
            "p90": 18,
            "p95": 15,
            "p99": 10.6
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
          "endpointId": "e719d276-b080-47ee-ae4f-63ed656a0b7a",
          "cacheHitRate": 0.21969812204508912,
          "streamCancellation": false,
          "throughput": {
            "p50": 47,
            "p75": 40,
            "p90": 24,
            "p95": 21,
            "p99": 18.32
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
          "endpointId": "a69687f5-7209-4d1d-b4d6-50a9939aa5ce",
          "cacheHitRate": 0.7994710264168866,
          "streamCancellation": true,
          "throughput": {
            "p50": 70,
            "p75": 51,
            "p90": 37,
            "p95": 31,
            "p99": 22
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
          "endpointId": "15560c07-2edc-40a6-b5ee-30819e66728a",
          "cacheHitRate": 0.6975511965480801,
          "streamCancellation": true,
          "throughput": {
            "p50": 68,
            "p75": 52,
            "p90": 38,
            "p95": 30,
            "p99": 18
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
          "endpointId": "03770ab0-c9ed-45b5-9240-e2e7a2f72825",
          "cacheHitRate": 0.3828930188984647,
          "streamCancellation": true,
          "throughput": {
            "p50": 68,
            "p75": 55,
            "p90": 47,
            "p95": 43,
            "p99": 31.14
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
          "endpointId": "11516d7f-b9d3-4852-bd07-c509e86d84d5",
          "cacheHitRate": 0.03931969731025699,
          "streamCancellation": false,
          "throughput": {
            "p50": 31,
            "p75": 22,
            "p90": 18.7,
            "p95": 17,
            "p99": 14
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
          "endpointId": "7b05d8aa-6b84-4392-b29d-7668584a6487",
          "cacheHitRate": 0.7039455434041635,
          "streamCancellation": false,
          "throughput": {
            "p50": 49,
            "p75": 36,
            "p90": 25,
            "p95": 21.6,
            "p99": 17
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
          "endpointId": "487a0ef9-ddaa-4d3d-b882-7912daa08555",
          "cacheHitRate": 0.7921455226814337,
          "streamCancellation": true,
          "throughput": {
            "p50": 62,
            "p75": 41.5,
            "p90": 6.2,
            "p95": 4.1,
            "p99": 3.62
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
          "endpointId": "218b0cec-3278-4b88-8ee0-3f346eccd35f",
          "cacheHitRate": 0.7629423902339505,
          "streamCancellation": true,
          "throughput": {
            "p50": 90,
            "p75": 67,
            "p90": 50,
            "p95": 35,
            "p99": 15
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
          "endpointId": "928ab2e9-a85f-427f-adcb-15b2394c70d5",
          "cacheHitRate": 0.814851802909512,
          "streamCancellation": true,
          "throughput": {
            "p50": 70,
            "p75": 53,
            "p90": 34,
            "p95": 19,
            "p99": 11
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
          "endpointId": "65367950-3b6c-4abd-9cb0-d553a47de6d9",
          "cacheHitRate": 0.156226442186883,
          "streamCancellation": false,
          "throughput": {
            "p50": 46,
            "p75": 42,
            "p90": 35,
            "p95": 29,
            "p99": 23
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
          "endpointId": "384f5057-1b09-483f-a28d-26fe1d0015bd",
          "cacheHitRate": 0.1375968228808133,
          "streamCancellation": true,
          "throughput": {
            "p50": 55,
            "p75": 37,
            "p90": 21,
            "p95": 15,
            "p99": 6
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
          "endpointId": "86d7e4e1-4a9d-4531-be99-f984331abab8",
          "cacheHitRate": 0.8422991462530428,
          "streamCancellation": true,
          "throughput": {
            "p50": 59,
            "p75": 41,
            "p90": 27,
            "p95": 19,
            "p99": 8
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
          "endpointId": "421043ac-2ac1-4a2a-a48f-3a70246e0430",
          "cacheHitRate": 0.9327961913404099,
          "streamCancellation": true,
          "throughput": {
            "p50": 89.5,
            "p75": 68,
            "p90": 56.7,
            "p95": 48.75,
            "p99": 43.34
          }
        }
      ]
    },
    {
      "id": "moonshotai/kimi-k3",
      "name": "Kimi K3",
      "rank": 21,
      "volume": "775B",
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
          "endpointId": "d7e7eb39-4ba4-44f2-a447-020dab97a25d",
          "cacheHitRate": 0.7460657323629745,
          "streamCancellation": true,
          "throughput": {
            "p50": 90,
            "p75": 59.5,
            "p90": 46,
            "p95": 41,
            "p99": 22.84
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
          "endpointId": "8d85b0f2-4294-4402-b245-aa2cc23e718c",
          "cacheHitRate": 0.8243584335431223,
          "streamCancellation": true,
          "throughput": {
            "p50": 139,
            "p75": 115,
            "p90": 90.1,
            "p95": 69.55,
            "p99": 30.93
          }
        },
        {
          "provider": "Wafer",
          "tag": "wafer",
          "tier": null,
          "rates": [
            0.192,
            0.182,
            15.9
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "7ca93c5c-e560-4e12-b256-d362cbaf2bca",
          "cacheHitRate": 0.905111365874569,
          "streamCancellation": true,
          "throughput": {
            "p50": 135,
            "p75": 101,
            "p90": 74,
            "p95": 55.55,
            "p99": 18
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
          "endpointId": "3795e979-6dc5-4b37-8f21-2cff1eb4b055",
          "cacheHitRate": 0.7764457019365273,
          "streamCancellation": true,
          "throughput": {
            "p50": 119,
            "p75": 88,
            "p90": 57,
            "p95": 40,
            "p99": 9.68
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
          "endpointId": "21fab3d0-2708-427e-b0dd-e37008d23179",
          "cacheHitRate": 0.8211743823734609,
          "streamCancellation": true,
          "throughput": {
            "p50": 124,
            "p75": 94,
            "p90": 73,
            "p95": 59.8,
            "p99": 41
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
          "endpointId": "7ebfbbfa-66db-4673-a42b-cbd241283671",
          "cacheHitRate": 0.8674912951016307,
          "streamCancellation": true,
          "throughput": {
            "p50": 144,
            "p75": 116,
            "p90": 83,
            "p95": 61,
            "p99": 33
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
          "endpointId": "57615dec-899a-41e7-8cab-1e2914497f0c",
          "cacheHitRate": 0.7950458525532863,
          "streamCancellation": true,
          "throughput": {
            "p50": 93,
            "p75": 80,
            "p90": 58,
            "p95": 47.2,
            "p99": 17
          }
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
          "endpointId": "5af115c5-b442-4e76-abae-92b15e3e0f9a",
          "cacheHitRate": 0.8811963512981179,
          "streamCancellation": true,
          "throughput": {
            "p50": 145.5,
            "p75": 101.75,
            "p90": 62,
            "p95": 51.35,
            "p99": 24.08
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
          "endpointId": "0a1c4fd3-734e-41cd-88c1-60bb779a9968",
          "cacheHitRate": 0.8601862391542542,
          "streamCancellation": true,
          "throughput": {
            "p50": 145,
            "p75": 115,
            "p90": 77.6,
            "p95": 61.3,
            "p99": 26.26
          }
        },
        {
          "provider": "Makora",
          "tag": "makora/fp4",
          "tier": null,
          "rates": [
            0.8,
            0.4,
            18
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "ef3af8e5-7a36-4eaa-af96-b68ca1dcdb68",
          "cacheHitRate": 0.7513547434429666,
          "streamCancellation": true,
          "throughput": {
            "p50": 99,
            "p75": 75,
            "p90": 56,
            "p95": 47,
            "p99": 19.2
          }
        },
        {
          "provider": "Chutes",
          "tag": "chutes/mxfp4",
          "tier": null,
          "rates": [
            1.85,
            0.140045,
            9.5
          ],
          "status": -2,
          "quantization": "mxfp4",
          "privacy": "logs",
          "endpointId": "eef7b4ee-55f8-466d-b0e9-4f991823345a",
          "cacheHitRate": 0.07353893204518082,
          "streamCancellation": true,
          "throughput": {
            "p50": 26,
            "p75": 23.75,
            "p90": 20,
            "p95": 19,
            "p99": 13.06
          }
        },
        {
          "provider": "Fireworks",
          "tag": "fireworks/spot",
          "tier": null,
          "rates": [
            2.1,
            0.21,
            10.5
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "c71b39f0-5bb3-43fd-9ea1-d6c1b55c3ff6",
          "cacheHitRate": 0.9750379747082328,
          "streamCancellation": true,
          "throughput": {
            "p50": 61,
            "p75": 54,
            "p90": 44,
            "p95": 39,
            "p99": 25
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
          "endpointId": "41a52135-d32a-4e3d-bb99-6e83f56199e2",
          "cacheHitRate": 0.9627083991209556,
          "streamCancellation": true,
          "throughput": {
            "p50": 41.5,
            "p75": 36,
            "p90": 30.1,
            "p95": 25,
            "p99": 22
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
          "endpointId": "2f9124ef-703c-48bb-aaca-5b200abc76df",
          "cacheHitRate": 0.2280756353956731,
          "streamCancellation": true,
          "throughput": {
            "p50": 95,
            "p75": 81,
            "p90": 70.8,
            "p95": 64.4,
            "p99": 46.68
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
          "endpointId": "063f6f18-deab-4ffd-892c-dd55f8ffea27",
          "cacheHitRate": 0.6222135625121149,
          "streamCancellation": false,
          "throughput": {
            "p50": 97,
            "p75": 68,
            "p90": 55,
            "p95": 47,
            "p99": 31
          }
        },
        {
          "provider": "KT",
          "tag": "kt",
          "tier": null,
          "rates": [
            3,
            0.3,
            15
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "logs",
          "endpointId": "44015f85-120c-4d9f-84f8-b1d2e996e01e",
          "cacheHitRate": 0.46804238822246863,
          "streamCancellation": false,
          "throughput": {
            "p50": 164,
            "p75": 128.5,
            "p90": 90,
            "p95": 75.1,
            "p99": 59.55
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
          "endpointId": "d8785fb5-c62d-44ea-a5bc-d5a8ef691e08",
          "cacheHitRate": 0.9041640869454429,
          "streamCancellation": false,
          "throughput": {
            "p50": 122,
            "p75": 87,
            "p90": 59,
            "p95": 41,
            "p99": 13.4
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
          "endpointId": "8c250f96-37af-4986-97fd-728ab82a06d2",
          "cacheHitRate": 0.8361632868814203,
          "streamCancellation": false,
          "throughput": {
            "p50": 128,
            "p75": 89.25,
            "p90": 55.8,
            "p95": 41.85,
            "p99": 29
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
          "endpointId": "8af1d210-6170-42c4-bcfc-a6c59a33ebbe",
          "cacheHitRate": 0.7706369753159351,
          "streamCancellation": true,
          "throughput": {
            "p50": 115.5,
            "p75": 67,
            "p90": 49.7,
            "p95": 45.7,
            "p99": 30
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
          "endpointId": "dc5986e0-9167-488a-b5a3-8a879ac5c373",
          "cacheHitRate": 0.7449126357924424,
          "streamCancellation": true,
          "throughput": {
            "p50": 136,
            "p75": 108.75,
            "p90": 83,
            "p95": 70,
            "p99": 55.4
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
          "endpointId": "4f904c8c-3c21-4f73-81bd-d503fd3974e8",
          "cacheHitRate": 0.8317788131314999,
          "streamCancellation": true,
          "throughput": {
            "p50": 78,
            "p75": 60,
            "p90": 33,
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
          "endpointId": "c931306c-7eb4-4d77-be86-7cdf65f1ca9a",
          "cacheHitRate": 0.7916765300303088,
          "streamCancellation": true,
          "throughput": {
            "p50": 72,
            "p75": 65,
            "p90": 48,
            "p95": 44,
            "p99": 38.4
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
          "endpointId": "1119cd79-663f-4b30-bb1b-84a862607544",
          "cacheHitRate": 0.901734391293239,
          "streamCancellation": true,
          "throughput": {
            "p50": 126,
            "p75": 98,
            "p90": 62,
            "p95": 48.8,
            "p99": 20.68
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
          "endpointId": "650c9b12-7b6d-444d-8d92-df8daef84d7a",
          "cacheHitRate": 0.9635385839093227,
          "streamCancellation": true,
          "throughput": {
            "p50": 28,
            "p75": 22,
            "p90": 16,
            "p95": 12,
            "p99": 7.01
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
          "endpointId": "3b62c90d-95e4-410b-866c-3239a6e93dc1",
          "cacheHitRate": 0.8682567694672356,
          "streamCancellation": false,
          "throughput": {
            "p50": 193,
            "p75": 88,
            "p90": 53,
            "p95": 40.7,
            "p99": 27.4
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
          "endpointId": "e028b763-82b2-4bfd-8269-7d787cd5c083",
          "cacheHitRate": 0,
          "streamCancellation": false,
          "throughput": {
            "p50": 55,
            "p75": 52,
            "p90": 48,
            "p95": 40,
            "p99": 34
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
          "endpointId": "f50728fe-ff50-4cff-af66-e78eceec3dfc",
          "cacheHitRate": 0.685376182399944,
          "streamCancellation": true,
          "throughput": {
            "p50": 106,
            "p75": 74,
            "p90": 50,
            "p95": 43,
            "p99": 30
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
          "endpointId": "40858a97-f093-4e81-9990-03f8d282ccc3",
          "cacheHitRate": 0.13106640504900963,
          "streamCancellation": true,
          "throughput": {
            "p50": 49,
            "p75": 44,
            "p90": 37,
            "p95": 31.95,
            "p99": 21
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
          "endpointId": "3b35bc1d-1b58-48de-a137-fef1df4e426c",
          "cacheHitRate": 0.7850732961959576,
          "streamCancellation": true,
          "throughput": {
            "p50": 101,
            "p75": 72.5,
            "p90": 48.3,
            "p95": 33,
            "p99": 23.23
          }
        }
      ]
    },
    {
      "id": "z-ai/glm-5.4",
      "name": "GLM 5.4",
      "rank": 22,
      "volume": "726B",
      "endpoints": [
        {
          "provider": "PrimeIntellect",
          "tag": "primeintellect",
          "tier": null,
          "rates": [
            1.2,
            0.22,
            4
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "664b4428-d815-4dfa-ba83-c2b700c56f44",
          "cacheHitRate": 0.7772953816015411,
          "streamCancellation": false,
          "throughput": {
            "p50": 137,
            "p75": 105,
            "p90": 82,
            "p95": 65.55,
            "p99": 47.73
          }
        },
        {
          "provider": "Inferact vLLM",
          "tag": "inferact-vllm",
          "tier": null,
          "rates": [
            1.4,
            0.26,
            4.4
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "82fc09a7-9a2a-42ba-bccd-3f1e005bdb97",
          "cacheHitRate": 0.92068807286347,
          "streamCancellation": false,
          "throughput": {
            "p50": 143,
            "p75": 75.5,
            "p90": 42,
            "p95": 30,
            "p99": 16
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
          "endpointId": "3f8a30e7-d586-4c6c-aaf8-11bb2f975c56",
          "cacheHitRate": 0.9694387584644758,
          "streamCancellation": true,
          "throughput": {
            "p50": 107,
            "p75": 75,
            "p90": 48,
            "p95": 31,
            "p99": 14
          }
        },
        {
          "provider": "Friendli",
          "tag": "friendli/zdr",
          "tier": null,
          "rates": [
            1.4,
            0.26,
            4.4
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "1cf6e159-9c68-461d-9268-94f8e952eb83",
          "cacheHitRate": 0.904402104021754,
          "streamCancellation": true,
          "throughput": {
            "p50": 152,
            "p75": 109.5,
            "p90": 73.8,
            "p95": 54,
            "p99": 25.18
          }
        },
        {
          "provider": "Crusoe",
          "tag": "crusoe/fp8",
          "tier": null,
          "rates": [
            1.4,
            0.26,
            4.4
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "9a22e9a6-c12a-4ddd-9b78-2ef5201f52b3",
          "cacheHitRate": 0.9339254634097781,
          "streamCancellation": true,
          "throughput": {
            "p50": 103,
            "p75": 81,
            "p90": 59,
            "p95": 43,
            "p99": 21
          }
        },
        {
          "provider": "BaseTen",
          "tag": "baseten/fp8",
          "tier": null,
          "rates": [
            1.4,
            0.18,
            4.4
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "92191d35-9898-4e31-8faa-b5fa718edf4c",
          "cacheHitRate": 0.8981137709861319,
          "streamCancellation": true,
          "throughput": {
            "p50": 94,
            "p75": 70,
            "p90": 40,
            "p95": 26,
            "p99": 16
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
          "endpointId": "5ac144e0-3528-46a2-ae77-3f5c74699590",
          "cacheHitRate": 0.9167949945233723,
          "streamCancellation": true,
          "throughput": {
            "p50": 89,
            "p75": 66,
            "p90": 44,
            "p95": 32,
            "p99": 17.12
          }
        }
      ]
    },
    {
      "id": "google/gemma-4-31b-it",
      "name": "Gemma 4 31B",
      "rank": 23,
      "volume": "666B",
      "endpoints": [
        {
          "provider": "Chutes",
          "tag": "chutes/fp4",
          "tier": null,
          "rates": [
            0.072,
            0.0072,
            0.222
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "logs",
          "endpointId": "5a7d69c8-0cb3-4b4b-995d-c711e42bd42e",
          "cacheHitRate": 0.24871188143301332,
          "streamCancellation": true,
          "throughput": {
            "p50": 24,
            "p75": 20,
            "p90": 16,
            "p95": 12.8,
            "p99": 7
          }
        },
        {
          "provider": "OpenInference",
          "tag": "open-inference/bf16",
          "tier": null,
          "rates": [
            0.1,
            0.1,
            0.34
          ],
          "status": 0,
          "quantization": "bf16",
          "privacy": "private",
          "endpointId": "affb6c5e-a6d0-4e46-ba38-bbd6483335bf",
          "cacheHitRate": 0.0000053697309962726114,
          "streamCancellation": true,
          "throughput": {
            "p50": 44,
            "p75": 38,
            "p90": 31,
            "p95": 27,
            "p99": 20
          }
        },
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
          "endpointId": "3e3da00f-bda9-4758-9b95-0743c3b8c727",
          "cacheHitRate": 0.10206500751301373,
          "streamCancellation": false,
          "throughput": {
            "p50": 152,
            "p75": 108,
            "p90": 69,
            "p95": 43,
            "p99": 16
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
          "endpointId": "a3bb7748-8088-4463-a894-4b19c64045bd",
          "cacheHitRate": 0.4941784562141424,
          "streamCancellation": true,
          "throughput": {
            "p50": 75,
            "p75": 56,
            "p90": 43,
            "p95": 35,
            "p99": 19.91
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
          "status": -2,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "29b94af5-d8f8-419a-9cf1-ae1f2831142b",
          "cacheHitRate": 0.330633805769716,
          "streamCancellation": true,
          "throughput": {
            "p50": 44,
            "p75": 28,
            "p90": 15,
            "p95": 10,
            "p99": 8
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
          "endpointId": "2865d685-c39a-4884-8e64-968d7e398872",
          "cacheHitRate": 0.2702882675983915,
          "streamCancellation": false,
          "throughput": {
            "p50": 115,
            "p75": 78,
            "p90": 58,
            "p95": 46,
            "p99": 16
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
          "endpointId": "0178c93a-f177-44c9-8873-ac815d9ac7fe",
          "cacheHitRate": 0.6332117517469587,
          "streamCancellation": true,
          "throughput": {
            "p50": 63,
            "p75": 45,
            "p90": 25,
            "p95": 15,
            "p99": 2
          }
        },
        {
          "provider": "Crusoe",
          "tag": "crusoe",
          "tier": null,
          "rates": [
            0.14,
            0.14,
            0.4
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "443b1870-80be-434d-81f5-919b8d44d17e",
          "cacheHitRate": 0.40301114583122916,
          "streamCancellation": true,
          "throughput": {
            "p50": 100,
            "p75": 65,
            "p90": 56,
            "p95": 51,
            "p99": 37
          }
        },
        {
          "provider": "Friendli",
          "tag": "friendli/zdr",
          "tier": null,
          "rates": [
            0.14,
            null,
            0.4
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "5f39227d-1f41-4e5f-858f-5798bfb80e5e",
          "cacheHitRate": 0.131996404021708,
          "streamCancellation": true,
          "throughput": {
            "p50": 110,
            "p75": 83,
            "p90": 61,
            "p95": 49,
            "p99": 28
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
          "endpointId": "9d4644e9-a5e5-41f4-b810-d75f484d2c24",
          "cacheHitRate": 0.390169621130383,
          "streamCancellation": true,
          "throughput": {
            "p50": 50,
            "p75": 40,
            "p90": 27,
            "p95": 20,
            "p99": 8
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
          "endpointId": "424ae6be-ab06-4823-826f-a8c89a59f598",
          "cacheHitRate": 0,
          "streamCancellation": true,
          "throughput": {
            "p50": 27,
            "p75": 21,
            "p90": 18.6,
            "p95": 16,
            "p99": 14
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
          "endpointId": "ea26af86-c836-47ea-a693-ec01e27aa096",
          "cacheHitRate": 0.6863302788434285,
          "streamCancellation": false,
          "throughput": {
            "p50": 15,
            "p75": 5,
            "p90": 3,
            "p95": 3,
            "p99": 1.29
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
          "endpointId": "4149ab03-3b69-45a0-b94c-6c253b8641a1",
          "cacheHitRate": 0,
          "streamCancellation": true,
          "throughput": {
            "p50": 24,
            "p75": 19,
            "p90": 16,
            "p95": 13,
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
          "endpointId": "986bb35d-836c-407a-b6e6-7a6d7ec9e682",
          "cacheHitRate": 0,
          "streamCancellation": true,
          "throughput": {
            "p50": 29,
            "p75": 21,
            "p90": 16,
            "p95": 14,
            "p99": 10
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
          "endpointId": "69779263-75b9-49dd-ae98-7da89f4d9bae",
          "cacheHitRate": 0.42750230528559996,
          "streamCancellation": true,
          "throughput": {
            "p50": 244,
            "p75": 166,
            "p90": 118,
            "p95": 97,
            "p99": 62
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
          "endpointId": "ad20736d-3f92-4cff-8034-294555a8f6a6",
          "cacheHitRate": 0,
          "streamCancellation": false,
          "throughput": {
            "p50": 177,
            "p75": 120,
            "p90": 93.2,
            "p95": 80.4,
            "p99": 31.24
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
          "endpointId": "5cbbae78-c69d-4a66-94b4-159975f8634c",
          "cacheHitRate": 0.04574441894263682,
          "streamCancellation": false,
          "throughput": {
            "p50": 58,
            "p75": 47,
            "p90": 20,
            "p95": 14,
            "p99": 9
          }
        }
      ]
    },
    {
      "id": "qwen/qwen3.8-27b",
      "name": "Qwen3.8 27B",
      "rank": 24,
      "volume": "642B",
      "endpoints": [
        {
          "provider": "Chutes",
          "tag": "chutes/fp8",
          "tier": null,
          "rates": [
            0.0234,
            0.00234,
            0.75
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "864c5d5b-af7f-4dda-a797-eb7d1e566f2f",
          "cacheHitRate": 0.7925760521123201,
          "streamCancellation": true,
          "throughput": {
            "p50": 29,
            "p75": 21,
            "p90": 15,
            "p95": 12,
            "p99": 4
          }
        },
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
          "endpointId": "c02dc976-15cf-47bb-9d26-bd5250f94b8d",
          "cacheHitRate": 0.24653581200886945,
          "streamCancellation": false,
          "throughput": {
            "p50": 29,
            "p75": 25,
            "p90": 20,
            "p95": 18,
            "p99": 12.83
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
          "endpointId": "c3111adb-ce3c-4a9b-9055-f66c1d7b9423",
          "cacheHitRate": 0.8197958757090996,
          "streamCancellation": true,
          "throughput": {
            "p50": 70,
            "p75": 53,
            "p90": 44,
            "p95": 34,
            "p99": 26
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
          "endpointId": "360e373e-d445-4de9-ae30-e33d6198715b",
          "cacheHitRate": 0.7296277572202955,
          "streamCancellation": true,
          "throughput": {
            "p50": 15,
            "p75": 11,
            "p90": 9,
            "p95": 8,
            "p99": 6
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
          "endpointId": "efcd1b24-5dbe-40ac-afdd-270a04040bc2",
          "cacheHitRate": 0.9177018193294105,
          "streamCancellation": true,
          "throughput": {
            "p50": 141,
            "p75": 103,
            "p90": 73,
            "p95": 59,
            "p99": 40.29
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
          "endpointId": "3b527ad0-c5e2-4b70-a913-8774d5b1a887",
          "cacheHitRate": 0.5421686204805876,
          "streamCancellation": false,
          "throughput": {
            "p50": 81,
            "p75": 61,
            "p90": 48.5,
            "p95": 39,
            "p99": 25.3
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
          "endpointId": "ac64fd29-1011-4b18-9e66-42d1cecd983c",
          "cacheHitRate": 0.880201191234033,
          "streamCancellation": true,
          "throughput": {
            "p50": 345,
            "p75": 236,
            "p90": 163,
            "p95": 129,
            "p99": 73
          }
        },
        {
          "provider": "River",
          "tag": "river",
          "tier": null,
          "rates": [
            0.1,
            0.02,
            2
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "ad913edb-78e8-45d2-9380-5dfb3c25fef7",
          "cacheHitRate": 0.9361384785831859,
          "streamCancellation": false,
          "throughput": {
            "p50": 176,
            "p75": 120,
            "p90": 75,
            "p95": 50,
            "p99": 16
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
          "endpointId": "fb446cbf-c76c-4d49-914b-473b5bb4ccc9",
          "cacheHitRate": 0.9229071031622555,
          "streamCancellation": false,
          "throughput": {
            "p50": 97,
            "p75": 64,
            "p90": 48,
            "p95": 40.55,
            "p99": 29.31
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
          "endpointId": "214262f7-b9f8-44a9-860d-001c353a9fb7",
          "cacheHitRate": 0.9422092143121024,
          "streamCancellation": false,
          "throughput": {
            "p50": 120,
            "p75": 92,
            "p90": 67,
            "p95": 52,
            "p99": 21.01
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
          "endpointId": "49f32a08-5bb2-47ee-ad99-1c7c0d65c757",
          "cacheHitRate": 0.7185791869448422,
          "streamCancellation": true,
          "throughput": {
            "p50": 43,
            "p75": 38,
            "p90": 33,
            "p95": 30,
            "p99": 23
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
          "endpointId": "7be5e9de-8a58-47e8-ae55-9aae2c3de86a",
          "cacheHitRate": 0.000576243082381872,
          "streamCancellation": true,
          "throughput": {
            "p50": 76,
            "p75": 47,
            "p90": 22,
            "p95": 14,
            "p99": 8
          }
        },
        {
          "provider": "Reka",
          "tag": "reka/fp8",
          "tier": null,
          "rates": [
            0.2,
            0.04,
            1.5
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "15086968-df2f-4d69-86bb-c74c31644bb6",
          "cacheHitRate": 0.8589046223593017,
          "streamCancellation": true,
          "throughput": {
            "p50": 172,
            "p75": 139,
            "p90": 103,
            "p95": 83,
            "p99": 51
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
          "endpointId": "c15e008c-6180-4155-8707-bde541bc7884",
          "cacheHitRate": 0.4541231540799081,
          "streamCancellation": true,
          "throughput": {
            "p50": 55,
            "p75": 50,
            "p90": 45,
            "p95": 40,
            "p99": 25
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
          "endpointId": "a5d87341-6ae9-4c73-94c3-447f3c3b6373",
          "cacheHitRate": 0.9364151102861228,
          "streamCancellation": false,
          "throughput": {
            "p50": 145,
            "p75": 114,
            "p90": 89,
            "p95": 82,
            "p99": 65.8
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
          "endpointId": "a58a4a1f-4e83-4776-a40e-9f55b72783cb",
          "cacheHitRate": 0.7082863492356744,
          "streamCancellation": true,
          "throughput": {
            "p50": 79,
            "p75": 62,
            "p90": 46,
            "p95": 38,
            "p99": 19.84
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
          "endpointId": "adcebe80-d2d9-40e1-a7a4-37444a12860e",
          "cacheHitRate": 0.8159045281571862,
          "streamCancellation": true,
          "throughput": {
            "p50": 73.5,
            "p75": 67,
            "p90": 53.3,
            "p95": 50.3,
            "p99": 41.18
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
          "endpointId": "ad89633e-dcff-478f-bac3-31fceadc47d2",
          "cacheHitRate": 0,
          "streamCancellation": false,
          "throughput": {
            "p50": 23,
            "p75": 16,
            "p90": 13,
            "p95": 10,
            "p99": 5.92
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
          "endpointId": "255a02bd-df93-4ea7-bda9-44d4373aae18",
          "cacheHitRate": 0.7388674569626394,
          "streamCancellation": false,
          "throughput": {
            "p50": 80.5,
            "p75": 49.75,
            "p90": 32.9,
            "p95": 22.85,
            "p99": 7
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
          "endpointId": "442be870-dbec-4945-9247-8f74095ee8b5",
          "cacheHitRate": 0.9746986195794316,
          "streamCancellation": false,
          "throughput": {
            "p50": 191,
            "p75": 131,
            "p90": 78,
            "p95": 60,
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
          "endpointId": "11790578-9943-44c2-9d33-ffa8ab355460",
          "cacheHitRate": 0.00665937858093068,
          "streamCancellation": false,
          "throughput": {
            "p50": 143,
            "p75": 92,
            "p90": 40,
            "p95": 16,
            "p99": 5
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
          "endpointId": "e56a0de7-f040-4dee-a36a-824fb379d883",
          "cacheHitRate": 0,
          "streamCancellation": true,
          "throughput": {
            "p50": 42,
            "p75": 28,
            "p90": 9,
            "p95": 6,
            "p99": 3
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
          "endpointId": "8eba9d88-f1f1-4280-a5da-29582a63cb76",
          "cacheHitRate": 0.7173131824155814,
          "streamCancellation": true,
          "throughput": {
            "p50": 650,
            "p75": 259,
            "p90": 115.2,
            "p95": 98,
            "p99": 55.52
          }
        }
      ]
    },
    {
      "id": "deepseek/deepseek-v4-pro",
      "name": "DeepSeek V4 Pro 0423",
      "rank": 25,
      "volume": "521B",
      "endpoints": [
        {
          "provider": "Baidu",
          "tag": "baidu/fp8",
          "tier": null,
          "rates": [
            0.25012,
            0.02072,
            0.50024
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "48f7c1a9-3b0c-4f31-a55b-4650d37e35f3",
          "cacheHitRate": 0.823102319112,
          "streamCancellation": true,
          "throughput": {
            "p50": 51,
            "p75": 45,
            "p90": 38,
            "p95": 34,
            "p99": 26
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
          "endpointId": "2ea81970-3427-4ca6-a707-824832e58904",
          "cacheHitRate": 0.815665852057191,
          "streamCancellation": true,
          "throughput": {
            "p50": 111,
            "p75": 82,
            "p90": 60,
            "p95": 48,
            "p99": 21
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
          "endpointId": "6ee768ff-a2d0-4d3c-8318-0d7ffd338418",
          "cacheHitRate": 0.7160144708106341,
          "streamCancellation": false,
          "throughput": {
            "p50": 42,
            "p75": 35,
            "p90": 30,
            "p95": 26.9,
            "p99": 18.36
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
          "endpointId": "704e044d-eeb4-468d-902d-ac25b913bdb9",
          "cacheHitRate": 0.8448616987459812,
          "streamCancellation": true,
          "throughput": {
            "p50": 50.5,
            "p75": 37.75,
            "p90": 29,
            "p95": 24.75,
            "p99": 21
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
          "endpointId": "b78e06e2-7021-47a2-b71e-53534b9ef7e8",
          "cacheHitRate": 0.7115389475330236,
          "streamCancellation": true,
          "throughput": {
            "p50": 52,
            "p75": 38,
            "p90": 27,
            "p95": 21,
            "p99": 12.6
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
          "endpointId": "8cd1049b-ad0c-440b-a5a5-1639856d255d",
          "cacheHitRate": 0.7313201471843657,
          "streamCancellation": false,
          "throughput": {
            "p50": 38,
            "p75": 33,
            "p90": 25,
            "p95": 21,
            "p99": 17.01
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
          "endpointId": "643784db-707e-46ae-9de6-1a9893b66826",
          "cacheHitRate": 0.374993680677027,
          "streamCancellation": false,
          "throughput": {
            "p50": 37.5,
            "p75": 27,
            "p90": 21,
            "p95": 18,
            "p99": 12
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
          "endpointId": "8b7cc94e-51ee-4ae6-ad04-5351067df6b1",
          "cacheHitRate": 0.2687786196883234,
          "streamCancellation": true,
          "throughput": {
            "p50": 42,
            "p75": 33,
            "p90": 27,
            "p95": 24,
            "p99": 19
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
          "endpointId": "6796208c-d124-4f20-b1bd-b27d93dd1d8d",
          "cacheHitRate": 0.7354773081833426,
          "streamCancellation": true,
          "throughput": {
            "p50": 108,
            "p75": 85,
            "p90": 59,
            "p95": 47,
            "p99": 28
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
          "endpointId": "c102b371-8bf2-45bf-85e2-5404566a23d1",
          "cacheHitRate": 0.5411618060310694,
          "streamCancellation": true,
          "throughput": {
            "p50": 53,
            "p75": 41,
            "p90": 34.4,
            "p95": 26.4,
            "p99": 17.64
          }
        }
      ]
    },
    {
      "id": "google/gemma-4-26b-a4b-it",
      "name": "Gemma 4 26B A4B",
      "rank": 26,
      "volume": "501B",
      "endpoints": [
        {
          "provider": "Darkbloom",
          "tag": "darkbloom/int4",
          "tier": null,
          "rates": [
            0.04704,
            0.0125,
            0.16954
          ],
          "status": 0,
          "quantization": "int4",
          "privacy": "logs",
          "endpointId": "0e9b72a2-e1eb-45bd-adc5-81f0f31e185f",
          "cacheHitRate": 0.04945439920529617,
          "streamCancellation": false,
          "throughput": {
            "p50": 85,
            "p75": 71,
            "p90": 58,
            "p95": 45,
            "p99": 23
          }
        },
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
          "endpointId": "d3ca3fc3-c859-4c86-8751-8b39349e85d5",
          "cacheHitRate": 0.33322593874182266,
          "streamCancellation": false,
          "throughput": {
            "p50": 86,
            "p75": 77,
            "p90": 72,
            "p95": 69,
            "p99": 51
          }
        },
        {
          "provider": "Io Net",
          "tag": "io-net/fp8",
          "tier": null,
          "rates": [
            0.06164,
            0.03588,
            0.2668
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "c8598ff0-05b9-4d36-ac6c-e2e7b848322a",
          "cacheHitRate": 0.13504965950970665,
          "streamCancellation": true,
          "throughput": {
            "p50": 79,
            "p75": 65,
            "p90": 48,
            "p95": 40,
            "p99": 27.73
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
          "endpointId": "e22ce918-7adb-4e4f-b2e2-c6c5b3066b69",
          "cacheHitRate": 0.3255865281552344,
          "streamCancellation": false,
          "throughput": {
            "p50": 127,
            "p75": 105,
            "p90": 87,
            "p95": 75,
            "p99": 53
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
          "endpointId": "3dd0f39c-eedd-4d04-8757-19e832b42f6f",
          "cacheHitRate": 0.1318675609377066,
          "streamCancellation": true,
          "throughput": {
            "p50": 132,
            "p75": 112,
            "p90": 89,
            "p95": 74,
            "p99": 57.03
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
          "endpointId": "d71c6981-347d-4622-a86b-2c9e5d0f2c6c",
          "cacheHitRate": 0,
          "streamCancellation": true,
          "throughput": {
            "p50": 84,
            "p75": 73,
            "p90": 62,
            "p95": 55,
            "p99": 42.91
          }
        },
        {
          "provider": "Makora",
          "tag": "makora",
          "tier": null,
          "rates": [
            0.09,
            0.049,
            0.27
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "a40c0765-b206-48bb-83bd-0be51924144d",
          "cacheHitRate": 0.31030425309543186,
          "streamCancellation": true,
          "throughput": {
            "p50": 146,
            "p75": 112,
            "p90": 83,
            "p95": 69,
            "p99": 39
          }
        },
        {
          "provider": "PrimeIntellect",
          "tag": "primeintellect/bf16",
          "tier": null,
          "rates": [
            0.09,
            0.045,
            0.322
          ],
          "status": 0,
          "quantization": "bf16",
          "privacy": "private",
          "endpointId": "484aa713-3b4b-456a-8586-e666d97114aa",
          "cacheHitRate": 0.055773351935163085,
          "streamCancellation": false,
          "throughput": {
            "p50": 121,
            "p75": 89,
            "p90": 65,
            "p95": 46,
            "p99": 19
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
          "endpointId": "78d135a1-6256-443f-9222-fbd9915ae306",
          "cacheHitRate": 0.3108825940796047,
          "streamCancellation": true,
          "throughput": {
            "p50": 142,
            "p75": 117,
            "p90": 94,
            "p95": 80,
            "p99": 27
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
          "endpointId": "e2a16fa6-1f65-413e-9ecb-93901089ddb1",
          "cacheHitRate": 0.10740753370141688,
          "streamCancellation": true,
          "throughput": {
            "p50": 43,
            "p75": 37,
            "p90": 32,
            "p95": 30,
            "p99": 22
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
          "endpointId": "2e9daaa4-87bf-49f7-a44a-2c1d617c2c51",
          "cacheHitRate": 0.2292965834490733,
          "streamCancellation": true,
          "throughput": {
            "p50": 75,
            "p75": 56,
            "p90": 40,
            "p95": 34,
            "p99": 20.2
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
          "endpointId": "91f05fe1-9a18-4bcf-8cfa-093c369d8cea",
          "cacheHitRate": 0.231507211146315,
          "streamCancellation": true,
          "throughput": {
            "p50": 90,
            "p75": 75,
            "p90": 60,
            "p95": 54.55,
            "p99": 39.91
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
          "endpointId": "eb382d64-dce1-42d5-b23d-6fefb91948a3",
          "cacheHitRate": 0.15412636441406138,
          "streamCancellation": false,
          "throughput": {
            "p50": 87.5,
            "p75": 58.25,
            "p90": 41,
            "p95": 34.45,
            "p99": 19.94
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
          "endpointId": "f286e714-9e04-4948-8001-3b478b51e1ec",
          "cacheHitRate": 0.4455430049626732,
          "streamCancellation": false,
          "throughput": {
            "p50": 41,
            "p75": 33,
            "p90": 26,
            "p95": 24,
            "p99": 18.37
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
          "endpointId": "eac29777-0f72-443c-82a3-98f8fba63016",
          "cacheHitRate": 0.18173920227095547,
          "streamCancellation": false,
          "throughput": {
            "p50": 108.5,
            "p75": 87,
            "p90": 67.3,
            "p95": 57,
            "p99": 40.19
          }
        }
      ]
    },
    {
      "id": "thinkingmachines/inkling-2-mini",
      "name": "Inkling 2 Mini",
      "rank": 27,
      "volume": "461B",
      "endpoints": [
        {
          "provider": "Darkbloom",
          "tag": "darkbloom/nvfp4",
          "tier": null,
          "rates": [
            0.02625,
            0.01176,
            0.105
          ],
          "status": 0,
          "quantization": "nvfp4",
          "privacy": "logs",
          "endpointId": "38496bf2-cd9b-44a3-a49d-fdc850780cef",
          "cacheHitRate": 0.2183329234198712,
          "streamCancellation": false,
          "throughput": {
            "p50": 66,
            "p75": 53,
            "p90": 30,
            "p95": 17,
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
          "endpointId": "8bf76872-6b27-4330-a856-b778aaec0143",
          "cacheHitRate": 0.029733389474866864,
          "streamCancellation": false,
          "throughput": {
            "p50": 15,
            "p75": 10,
            "p90": 8,
            "p95": 7.2,
            "p99": 6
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
          "endpointId": "d6bf0dca-c496-4e78-8c90-bf0a2f4d8b12",
          "cacheHitRate": 0.6856415944898568,
          "streamCancellation": false,
          "throughput": {
            "p50": 69,
            "p75": 34,
            "p90": 18,
            "p95": 13,
            "p99": 8
          }
        },
        {
          "provider": "Relace",
          "tag": "relace/fp4",
          "tier": null,
          "rates": [
            0.075,
            0.015,
            0.3
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "fd79d039-90d4-4794-bd0b-2e9ded9701a9",
          "cacheHitRate": 0.7233224604204537,
          "streamCancellation": true,
          "throughput": {
            "p50": 368,
            "p75": 253,
            "p90": 167,
            "p95": 122.4,
            "p99": 68.08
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
          "endpointId": "57436017-1fca-40fe-a7f0-25e9c4977e2f",
          "cacheHitRate": 0.9261511179905414,
          "streamCancellation": true,
          "throughput": {
            "p50": 124,
            "p75": 67,
            "p90": 32,
            "p95": 20.45,
            "p99": 10.29
          }
        },
        {
          "provider": "Io Net",
          "tag": "io-net/nvfp4",
          "tier": null,
          "rates": [
            0.12,
            0.019,
            0.45
          ],
          "status": 0,
          "quantization": "nvfp4",
          "privacy": "private",
          "endpointId": "79706ebb-13e8-4c8e-9a54-8c0d406c0f70",
          "cacheHitRate": 0.5532294817745134,
          "streamCancellation": true,
          "throughput": {
            "p50": 65,
            "p75": 30,
            "p90": 12,
            "p95": 7,
            "p99": 3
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
          "endpointId": "f0f11365-4a95-4745-8913-6f6ee0711667",
          "cacheHitRate": 0.7224965401546578,
          "streamCancellation": false,
          "throughput": {
            "p50": 127,
            "p75": 76,
            "p90": 43.6,
            "p95": 24.6,
            "p99": 11.36
          }
        }
      ]
    },
    {
      "id": "openai/gpt-oss-120b",
      "name": "gpt-oss-120b",
      "rank": 28,
      "volume": "435B",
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
          "endpointId": "cb90ebe8-debc-4bf6-a79f-c1f0f2fbbe88",
          "cacheHitRate": 0.8139863298981699,
          "streamCancellation": true,
          "throughput": {
            "p50": 39,
            "p75": 33,
            "p90": 29,
            "p95": 26,
            "p99": 19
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
          "endpointId": "060d5b0c-6673-45f8-9b66-5679aa6e6d51",
          "cacheHitRate": 0.7615252477538191,
          "streamCancellation": true,
          "throughput": {
            "p50": 46,
            "p75": 35,
            "p90": 26,
            "p95": 23,
            "p99": 18.16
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
          "endpointId": "5595698f-9ce8-4aa8-8037-f0d7d3c13d2a",
          "cacheHitRate": 0.6405805786850689,
          "streamCancellation": true,
          "throughput": {
            "p50": 152,
            "p75": 136,
            "p90": 118,
            "p95": 108,
            "p99": 78.67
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
          "endpointId": "08a6dab7-09b5-4875-8f9b-f498f8f4173a",
          "cacheHitRate": 0.5162367617173717,
          "streamCancellation": true,
          "throughput": {
            "p50": 99,
            "p75": 64,
            "p90": 49,
            "p95": 45,
            "p99": 37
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
          "endpointId": "85835306-dba3-4334-87bc-ab9ffa5c9c62",
          "cacheHitRate": 0.41256603511484974,
          "streamCancellation": true,
          "throughput": {
            "p50": 59,
            "p75": 42,
            "p90": 27,
            "p95": 22,
            "p99": 15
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
          "endpointId": "77161aa8-a8ac-484e-b8b5-641de35b4af9",
          "cacheHitRate": 0.6052615390931513,
          "streamCancellation": true,
          "throughput": {
            "p50": 228,
            "p75": 173,
            "p90": 136,
            "p95": 118,
            "p99": 90.91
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
          "endpointId": "f731010c-7359-4b80-b327-eea871e58f55",
          "cacheHitRate": 0.80197850837155,
          "streamCancellation": true,
          "throughput": {
            "p50": 36,
            "p75": 32,
            "p90": 30,
            "p95": 29,
            "p99": 25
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
          "endpointId": "93ec7f6d-c7aa-44c1-b9a7-2cd664a17b13",
          "cacheHitRate": 0.5332681919106597,
          "streamCancellation": false,
          "throughput": {
            "p50": 244,
            "p75": 205,
            "p90": 168,
            "p95": 147,
            "p99": 108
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
          "endpointId": "8727923e-c4b6-4dac-b5d5-6f2238b35a25",
          "cacheHitRate": 0.5136302727538573,
          "streamCancellation": true,
          "throughput": {
            "p50": 232,
            "p75": 196,
            "p90": 152,
            "p95": 125,
            "p99": 83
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
          "endpointId": "000e507a-4d52-4dee-927a-8ece3a7b0c28",
          "cacheHitRate": 0.7475532665773537,
          "streamCancellation": true,
          "throughput": {
            "p50": 209,
            "p75": 164,
            "p90": 128.1,
            "p95": 105,
            "p99": 76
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
          "endpointId": "cedca069-169c-4bc2-963a-7ad3a21380c8",
          "cacheHitRate": 0.7107960993446539,
          "streamCancellation": true,
          "throughput": {
            "p50": 182,
            "p75": 157,
            "p90": 135,
            "p95": 119.4,
            "p99": 84.68
          }
        },
        {
          "provider": "PrimeIntellect",
          "tag": "primeintellect/fp4",
          "tier": null,
          "rates": [
            0.105,
            0.095,
            0.225
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "6a042b7a-82b2-425b-8d0f-4834f7be44dd",
          "cacheHitRate": 0.2986399131348723,
          "streamCancellation": false,
          "throughput": {
            "p50": 179,
            "p75": 128,
            "p90": 90,
            "p95": 62,
            "p99": 26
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
          "status": -5,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "f487438c-e29a-408a-b38b-14045101a90d",
          "cacheHitRate": 0,
          "streamCancellation": false,
          "throughput": {
            "p50": 402,
            "p75": 321,
            "p90": 157.6,
            "p95": 97.05,
            "p99": 18.87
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
          "endpointId": "de9b9344-2116-44ea-b30a-fd9ec94b1157",
          "cacheHitRate": 0.5145405534220235,
          "streamCancellation": false,
          "throughput": {
            "p50": 380,
            "p75": 341,
            "p90": 291.6,
            "p95": 254.75,
            "p99": 181.26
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
          "endpointId": "b3f80c05-e31a-44f6-b63f-414467b87553",
          "cacheHitRate": 0,
          "streamCancellation": false,
          "throughput": {
            "p50": 297,
            "p75": 208,
            "p90": 139,
            "p95": 99,
            "p99": 80.24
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
          "endpointId": "ce118593-d9b2-4d2d-bcd4-33f0609b42f1",
          "cacheHitRate": 0,
          "streamCancellation": false,
          "throughput": {
            "p50": 62,
            "p75": 41,
            "p90": 29,
            "p95": 25,
            "p99": 20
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
          "endpointId": "c7cc0654-cfe3-4531-bd8a-68cd162ba020",
          "cacheHitRate": 0.29220177489552757,
          "streamCancellation": true,
          "throughput": {
            "p50": 138,
            "p75": 123.25,
            "p90": 108,
            "p95": 98.05,
            "p99": 85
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
          "endpointId": "281b622a-375e-4852-852f-bc708fc289ea",
          "cacheHitRate": 0.20872590409446626,
          "streamCancellation": true,
          "throughput": {
            "p50": 253,
            "p75": 214.75,
            "p90": 156.2,
            "p95": 126.8,
            "p99": 105.19
          }
        },
        {
          "provider": "Amazon Bedrock",
          "tag": "amazon-bedrock/eu-west-1",
          "tier": null,
          "rates": [
            0.18,
            null,
            0.7
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "eda49f69-50b8-4385-9ecd-8452c15a8253",
          "cacheHitRate": 0,
          "streamCancellation": false,
          "throughput": {
            "p50": 192,
            "p75": 140.75,
            "p90": 92.7,
            "p95": 85.45,
            "p99": 67.56
          }
        },
        {
          "provider": "Groq",
          "tag": "groq",
          "tier": null,
          "rates": [
            0.33,
            0.17,
            0.71
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "900c5273-4931-4e9f-bb52-57935dd154b4",
          "cacheHitRate": 0.2857821301675329,
          "streamCancellation": false,
          "throughput": {
            "p50": 363,
            "p75": 292,
            "p90": 218,
            "p95": 175,
            "p99": 108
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
          "endpointId": "20cbeb96-747f-42b6-a371-266a1bcd1e6c",
          "cacheHitRate": 0.48462688656131925,
          "streamCancellation": true,
          "throughput": {
            "p50": 788,
            "p75": 469,
            "p90": 315,
            "p95": 254,
            "p99": 166.54
          }
        }
      ]
    },
    {
      "id": "nvidia/nemotron-3.5-lightning:free",
      "name": "Nemotron 3.5 Lightning (free)",
      "rank": 29,
      "volume": "432B",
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
          "endpointId": "022e8198-179c-47a3-a359-9147cb1b8909",
          "cacheHitRate": 0.7882468862089829,
          "streamCancellation": true,
          "throughput": {
            "p50": 121,
            "p75": 87,
            "p90": 55,
            "p95": 37,
            "p99": 15
          }
        }
      ]
    },
    {
      "id": "mistralai/mistral-nemo",
      "name": "Mistral Nemo",
      "rank": 30,
      "volume": "374B",
      "endpoints": [
        {
          "provider": "Io Net",
          "tag": "io-net/fp8",
          "tier": null,
          "rates": [
            0.01748,
            0.0114,
            0.0228
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "3a7bd110-77e6-43b7-aa15-c18f1f68feb8",
          "cacheHitRate": 0.40687991383597794,
          "streamCancellation": true,
          "throughput": {
            "p50": 52,
            "p75": 41,
            "p90": 31,
            "p95": 24,
            "p99": 12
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
          "endpointId": "6e6d2b74-9300-4395-a7fb-9f70efd96b6e",
          "cacheHitRate": 0,
          "streamCancellation": true,
          "throughput": {
            "p50": 37,
            "p75": 30,
            "p90": 24,
            "p95": 20,
            "p99": 10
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
          "endpointId": "3e0aa374-de51-4cd0-911b-29ae65067e21",
          "cacheHitRate": 0,
          "streamCancellation": true,
          "throughput": {
            "p50": 35,
            "p75": 30,
            "p90": 25,
            "p95": 23,
            "p99": 17.91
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
          "endpointId": "b965261d-82bb-42e7-8612-c843f41fe0fd",
          "cacheHitRate": 0.7074951225885728,
          "streamCancellation": false,
          "throughput": {
            "p50": 53,
            "p75": 42,
            "p90": 30.7,
            "p95": 22,
            "p99": 14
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
          "endpointId": "0e9c6d0e-d8d9-4bdb-a33c-e54a7d3dfb4e",
          "cacheHitRate": 0.45813862402982136,
          "streamCancellation": true,
          "throughput": {
            "p50": 51.5,
            "p75": 39.75,
            "p90": 9,
            "p95": 9,
            "p99": 8.3
          }
        }
      ]
    },
    {
      "id": "qwen/qwen3.6-35b-a3b",
      "name": "Qwen3.6 35B A3B",
      "rank": 31,
      "volume": "373B",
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
          "endpointId": "babd4746-9e93-4855-8578-4b40539a5f4a",
          "cacheHitRate": 0.06140269661110048,
          "streamCancellation": false,
          "throughput": {
            "p50": 53,
            "p75": 47,
            "p90": 41,
            "p95": 37,
            "p99": 29.91
          }
        },
        {
          "provider": "PrimeIntellect",
          "tag": "primeintellect/flex",
          "tier": "flex",
          "rates": [
            0.059,
            0.053,
            0.439
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "3c1cf9fa-ff00-42ec-8ee8-01b7d47f1b91",
          "cacheHitRate": 0,
          "streamCancellation": false,
          "throughput": {
            "p50": 299,
            "p75": 233,
            "p90": 154,
            "p95": 119,
            "p99": 59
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
          "endpointId": "1202fc7c-2fd7-4678-ab1b-a43c8aeb3465",
          "cacheHitRate": 0,
          "streamCancellation": true,
          "throughput": {
            "p50": 96,
            "p75": 64,
            "p90": 44,
            "p95": 32,
            "p99": 15.71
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
          "endpointId": "c0a694e3-0317-4a15-8c53-14a8cf4d116a",
          "streamCancellation": false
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
          "endpointId": "13884dd2-337d-4b36-a853-606e5eb1049a",
          "cacheHitRate": 0.19721779824520277,
          "streamCancellation": true,
          "throughput": {
            "p50": 157,
            "p75": 128,
            "p90": 98,
            "p95": 73.4,
            "p99": 42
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
          "endpointId": "4b2c2cec-2b41-42d0-adf6-131c28558141",
          "cacheHitRate": 0.2946443866673356,
          "streamCancellation": true,
          "throughput": {
            "p50": 127,
            "p75": 87,
            "p90": 69,
            "p95": 59,
            "p99": 29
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
          "endpointId": "8858bfd6-7383-41fa-8cc1-f14511cb2e09",
          "cacheHitRate": 0.6941833874389189,
          "streamCancellation": true,
          "throughput": {
            "p50": 89,
            "p75": 56,
            "p90": 42,
            "p95": 36,
            "p99": 24.06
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
          "endpointId": "35f996a0-1f00-4ec8-bf24-b0e4c510ef6d",
          "cacheHitRate": 0.39760419375533196,
          "streamCancellation": true,
          "throughput": {
            "p50": 67,
            "p75": 42,
            "p90": 29.2,
            "p95": 25.2,
            "p99": 14.08
          }
        },
        {
          "provider": "PrimeIntellect",
          "tag": "primeintellect/fp8",
          "tier": null,
          "rates": [
            0.116,
            0.104,
            0.867
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "1c5860b5-80d6-41c5-aea6-70a8bdb7b694",
          "cacheHitRate": 0.863589905234559,
          "streamCancellation": false,
          "throughput": {
            "p50": 156,
            "p75": 96,
            "p90": 71,
            "p95": 61,
            "p99": 45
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
          "endpointId": "e7e13863-80ed-4593-8244-13d22d5983b9",
          "cacheHitRate": 0.7378897739399132,
          "streamCancellation": true,
          "throughput": {
            "p50": 194.5,
            "p75": 172.5,
            "p90": 153.1,
            "p95": 127.9,
            "p99": 46.77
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
          "endpointId": "a491b9f8-152a-4bfc-a416-c065ab794417",
          "cacheHitRate": 0.8797403877316082,
          "streamCancellation": false,
          "throughput": {
            "p50": 144,
            "p75": 83.75,
            "p90": 58,
            "p95": 47,
            "p99": 20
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
          "endpointId": "c1ef920a-0527-464d-ac1c-a320de7539ab",
          "cacheHitRate": 0,
          "streamCancellation": false,
          "throughput": {
            "p50": 37,
            "p75": 34,
            "p90": 29,
            "p95": 26,
            "p99": 23.32
          }
        }
      ]
    },
    {
      "id": "minimax/minimax-m3",
      "name": "MiniMax M3",
      "rank": 32,
      "volume": "362B",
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
          "endpointId": "32731525-634b-41b6-a582-5f6a1a95fc9d",
          "cacheHitRate": 0.6134065635365871,
          "streamCancellation": true,
          "throughput": {
            "p50": 51,
            "p75": 42.75,
            "p90": 37,
            "p95": 33.3,
            "p99": 28.89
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
          "endpointId": "b4c27216-5aed-4eac-ac2e-e3109cc778e7",
          "cacheHitRate": 0.8096811669961985,
          "streamCancellation": true,
          "throughput": {
            "p50": 198,
            "p75": 145,
            "p90": 105.3,
            "p95": 86,
            "p99": 55.13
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
          "endpointId": "b7674b48-d188-4cd1-96af-e7cf9643d3c8",
          "cacheHitRate": 0.848032364799321,
          "streamCancellation": true,
          "throughput": {
            "p50": 62,
            "p75": 54,
            "p90": 47,
            "p95": 40,
            "p99": 28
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
          "endpointId": "54f0ed93-658b-4143-ba10-65f20bf0da95",
          "cacheHitRate": 0.8185064199083644,
          "streamCancellation": true,
          "throughput": {
            "p50": 70,
            "p75": 57,
            "p90": 43.8,
            "p95": 34.4,
            "p99": 25.28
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
          "endpointId": "20cc2ca2-c6bd-40f6-8ad9-ad93bc8d20a7",
          "cacheHitRate": 0.8747499261590708,
          "streamCancellation": true,
          "throughput": {
            "p50": 139,
            "p75": 95,
            "p90": 57,
            "p95": 46,
            "p99": 37
          }
        },
        {
          "provider": "Minimax",
          "tag": "minimax",
          "tier": null,
          "rates": [
            0.3,
            0.06,
            1.2
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "logs",
          "endpointId": "6851b352-a7e2-45ad-a69e-67ed1208a416",
          "cacheHitRate": 0.9951325502219887,
          "streamCancellation": false,
          "throughput": {
            "p50": 23,
            "p75": 19,
            "p90": 16,
            "p95": 14,
            "p99": 11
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
          "endpointId": "03ef79d0-404d-4955-92c8-242957fe371a",
          "cacheHitRate": 0.6842698498867958,
          "streamCancellation": true,
          "throughput": {
            "p50": 85,
            "p75": 55,
            "p90": 38,
            "p95": 30,
            "p99": 14.91
          }
        }
      ]
    },
    {
      "id": "deepseek/deepseek-v3.2",
      "name": "DeepSeek V3.2",
      "rank": 33,
      "volume": "293B",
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
          "endpointId": "b39a588a-b338-43ba-b046-226b9e24afa8",
          "cacheHitRate": 0.6689503735527567,
          "streamCancellation": false,
          "throughput": {
            "p50": 17,
            "p75": 14,
            "p90": 12,
            "p95": 10,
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
          "endpointId": "25415f3d-51aa-4d10-b465-dafe06e06d26",
          "cacheHitRate": 0.4699799218491579,
          "streamCancellation": true,
          "throughput": {
            "p50": 37,
            "p75": 31,
            "p90": 25,
            "p95": 21.65,
            "p99": 16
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
          "endpointId": "f270e10b-1d21-4345-9e4e-662ddb5ba441",
          "cacheHitRate": 0.6077535252927373,
          "streamCancellation": true,
          "throughput": {
            "p50": 38,
            "p75": 33,
            "p90": 26,
            "p95": 20,
            "p99": 15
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
          "endpointId": "75e0b00b-8cf7-407a-aa0a-6564f158b431",
          "cacheHitRate": 0.6368699295794256,
          "streamCancellation": true,
          "throughput": {
            "p50": 32,
            "p75": 28,
            "p90": 22,
            "p95": 20,
            "p99": 17
          }
        }
      ]
    },
    {
      "id": "nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free",
      "name": "Nemotron 3 Nano Omni (free)",
      "rank": 34,
      "volume": "222B",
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
          "endpointId": "36402cf4-40a3-4188-b964-5625d8052cc0",
          "cacheHitRate": 0.7481014836087969,
          "streamCancellation": true,
          "throughput": {
            "p50": 100,
            "p75": 72,
            "p90": 51,
            "p95": 39,
            "p99": 23
          }
        }
      ]
    },
    {
      "id": "nvidia/nemotron-3.5-super-vl",
      "name": "Nemotron 3.5 Super VL",
      "rank": 35,
      "volume": "201B",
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
          "endpointId": "e114048d-f073-4ea2-be12-05d113480be9",
          "cacheHitRate": 0.20896551060286658,
          "streamCancellation": false,
          "throughput": {
            "p50": 33,
            "p75": 22,
            "p90": 18,
            "p95": 15,
            "p99": 9.73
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
          "endpointId": "719d0b53-cc58-4aa8-856f-dc7192f78729",
          "cacheHitRate": 0.9082900197524645,
          "streamCancellation": true,
          "throughput": {
            "p50": 254,
            "p75": 203,
            "p90": 178.2,
            "p95": 96.3,
            "p99": 72.86
          }
        },
        {
          "provider": "River",
          "tag": "river",
          "tier": null,
          "rates": [
            0.15,
            0.02,
            0.45
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "c67bf88d-b29d-4b95-98f6-85d7acadc0ee",
          "cacheHitRate": 0.9582777688488486,
          "streamCancellation": false,
          "throughput": {
            "p50": 311,
            "p75": 244,
            "p90": 164.8,
            "p95": 148,
            "p99": 96.52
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
          "endpointId": "adca81e3-a0fd-4271-a210-7796fb89d3f3",
          "cacheHitRate": 0.4360873914493237,
          "streamCancellation": false,
          "throughput": {
            "p50": 168,
            "p75": 135,
            "p90": 112,
            "p95": 97,
            "p99": 61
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
          "endpointId": "7c584b34-1286-491c-8ee6-d7909f84fc19",
          "cacheHitRate": 0.9296087385954301,
          "streamCancellation": true,
          "throughput": {
            "p50": 472,
            "p75": 372.75,
            "p90": 150.8,
            "p95": 93.15,
            "p99": 76.23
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
          "endpointId": "1ac1274f-e860-4220-b129-d295f0f43da0",
          "cacheHitRate": 0.980721602701214,
          "streamCancellation": false,
          "throughput": {
            "p50": 278,
            "p75": 193.25,
            "p90": 110.8,
            "p95": 72.25,
            "p99": 51.29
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
          "endpointId": "6a42a031-5822-4d00-a401-090b7f1bc351",
          "cacheHitRate": 0.6469333083390638,
          "streamCancellation": true,
          "throughput": {
            "p50": 293,
            "p75": 214.5,
            "p90": 112,
            "p95": 90.05,
            "p99": 64.81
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
          "endpointId": "53e78594-2a96-4584-bc98-584e0508e436",
          "cacheHitRate": 0.8972597494790293,
          "streamCancellation": true,
          "throughput": {
            "p50": 380,
            "p75": 303,
            "p90": 170.3,
            "p95": 134.15,
            "p99": 90.23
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
          "endpointId": "36dbe4f5-257e-47f0-a30a-5c4890eda440",
          "cacheHitRate": 0.27924962115274077,
          "streamCancellation": true,
          "throughput": {
            "p50": 375,
            "p75": 313,
            "p90": 265,
            "p95": 201,
            "p99": 91.8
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
          "endpointId": "5384b3f0-0402-4832-9b8e-844dba62a32a",
          "cacheHitRate": 0.758427216071814,
          "streamCancellation": true,
          "throughput": {
            "p50": 492,
            "p75": 427,
            "p90": 375.4,
            "p95": 303.7,
            "p99": 205.38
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
          "endpointId": "9797188b-2888-4111-849c-78c9b49a2fd6",
          "cacheHitRate": 0.5232320240465573,
          "streamCancellation": false,
          "throughput": {
            "p50": 297,
            "p75": 212.25,
            "p90": 117,
            "p95": 86,
            "p99": 42
          }
        },
        {
          "provider": "Io Net",
          "tag": "io-net/nvfp4",
          "tier": null,
          "rates": [
            1.67,
            0.65,
            1.6
          ],
          "status": 0,
          "quantization": "nvfp4",
          "privacy": "private",
          "endpointId": "e8814018-a4b1-47b7-b428-0ee09ed36de6",
          "cacheHitRate": 0.3156838399129148,
          "streamCancellation": true,
          "throughput": {
            "p50": 155.5,
            "p75": 73,
            "p90": 63,
            "p95": 57.55,
            "p99": 36.51
          }
        }
      ]
    },
    {
      "id": "mistralai/mistral-large-4-0",
      "name": "Mistral Large 4",
      "rank": 36,
      "volume": "182B",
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
          "endpointId": "540e63db-cc7c-4556-bb67-d449579bcf1a",
          "cacheHitRate": 0.8445929293941287,
          "streamCancellation": false,
          "throughput": {
            "p50": 146,
            "p75": 119,
            "p90": 84,
            "p95": 54,
            "p99": 11.51
          }
        }
      ]
    },
    {
      "id": "qwen/qwen4-35b-a3b",
      "name": "Qwen4 35B A3B",
      "rank": 37,
      "volume": "180B",
      "endpoints": [
        {
          "provider": "PrimeIntellect",
          "tag": "primeintellect/flex",
          "tier": "flex",
          "rates": [
            0.03,
            0.0015,
            0.18
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "35b1b7cb-218b-4cce-8822-1a6ef4ff4de3",
          "cacheHitRate": 0.9185947467303243,
          "streamCancellation": false,
          "throughput": {
            "p50": 139,
            "p75": 104,
            "p90": 79,
            "p95": 64,
            "p99": 36
          }
        },
        {
          "provider": "Chutes",
          "tag": "chutes/fp4",
          "tier": null,
          "rates": [
            0.04,
            0.003,
            0.25
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "logs",
          "endpointId": "d280a601-85aa-40d1-acc2-3983c2875bac",
          "cacheHitRate": 0.928712506930116,
          "streamCancellation": true,
          "throughput": {
            "p50": 74,
            "p75": 59,
            "p90": 44,
            "p95": 38,
            "p99": 22.63
          }
        },
        {
          "provider": "Venice",
          "tag": "venice/fp8",
          "tier": null,
          "rates": [
            0.04,
            null,
            0.3
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "4b3cff29-3fdb-48e6-802d-04ed4bf8e0ec",
          "cacheHitRate": 0,
          "streamCancellation": true,
          "throughput": {
            "p50": 269,
            "p75": 200,
            "p90": 105,
            "p95": 87,
            "p99": 58
          }
        },
        {
          "provider": "Featherless",
          "tag": "featherless/bf16",
          "tier": null,
          "rates": [
            0.054,
            0.0027,
            0.324
          ],
          "status": 0,
          "quantization": "bf16",
          "privacy": "private",
          "endpointId": "4329bf90-c579-4bc5-a43a-54e4859dcce5",
          "cacheHitRate": 0.8549385873246009,
          "streamCancellation": true,
          "throughput": {
            "p50": 156,
            "p75": 119,
            "p90": 74,
            "p95": 51,
            "p99": 27
          }
        },
        {
          "provider": "Makora",
          "tag": "makora/fp4",
          "tier": null,
          "rates": [
            0.06,
            0.003,
            0.36
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "10e68a09-d2a8-4d72-9d3e-88bff7643c08",
          "cacheHitRate": 0.9237445152082858,
          "streamCancellation": true,
          "throughput": {
            "p50": 264,
            "p75": 200,
            "p90": 151,
            "p95": 125.55,
            "p99": 75.91
          }
        },
        {
          "provider": "PrimeIntellect",
          "tag": "primeintellect/fp8",
          "tier": null,
          "rates": [
            0.06,
            0.003,
            0.36
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "ab9ccaa8-7c80-4ab4-8528-43d77a6fd5af",
          "cacheHitRate": 0.8203128292680997,
          "streamCancellation": false,
          "throughput": {
            "p50": 171,
            "p75": 131,
            "p90": 101,
            "p95": 86,
            "p99": 60
          }
        },
        {
          "provider": "Morph",
          "tag": "morph/fp8",
          "tier": null,
          "rates": [
            0.06,
            0.003,
            0.36
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "452bc4e8-f33c-407e-a162-20523f680ff7",
          "cacheHitRate": 0.9755385723811812,
          "streamCancellation": true,
          "throughput": {
            "p50": 156,
            "p75": 122,
            "p90": 94,
            "p95": 78,
            "p99": 34
          }
        },
        {
          "provider": "AkashML",
          "tag": "akashml/fp8",
          "tier": null,
          "rates": [
            0.06,
            0.003,
            0.36
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "72bf1c7d-957f-40bd-b842-eab0c497e3c7",
          "cacheHitRate": 0.48721747480763855,
          "streamCancellation": true,
          "throughput": {
            "p50": 181,
            "p75": 144,
            "p90": 107,
            "p95": 87,
            "p99": 63.21
          }
        },
        {
          "provider": "Alibaba",
          "tag": "alibaba",
          "tier": null,
          "rates": [
            0.06,
            0.003,
            0.36
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "logs",
          "endpointId": "77890af5-d2ae-4804-8985-a506d18a9cef",
          "cacheHitRate": 0.9534353077608506,
          "streamCancellation": false,
          "throughput": {
            "p50": 141,
            "p75": 86,
            "p90": 42,
            "p95": 30,
            "p99": 20
          },
          "write": 0.075
        },
        {
          "provider": "PrimeIntellect",
          "tag": "primeintellect/fast",
          "tier": "priority",
          "rates": [
            0.12,
            0.006,
            0.72
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "d48fb675-c45c-4de4-b3de-ae551944d267",
          "cacheHitRate": 0.8188035500752496,
          "streamCancellation": false,
          "throughput": {
            "p50": 132,
            "p75": 113,
            "p90": 101,
            "p95": 94,
            "p99": 78.97
          }
        }
      ]
    },
    {
      "id": "moonshotai/kimi-k2.6",
      "name": "Kimi K2.6",
      "rank": 38,
      "volume": "146B",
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
          "status": -2,
          "quantization": "int4",
          "privacy": "logs",
          "endpointId": "b16f9c10-99ee-4a75-bd5f-7f9b8b2b2b06",
          "cacheHitRate": 0.35202284557156854,
          "streamCancellation": true,
          "throughput": {
            "p50": 43,
            "p75": 36,
            "p90": 27,
            "p95": 24.5,
            "p99": 17.1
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
          "endpointId": "2a0301df-dc82-4c78-96f7-1b55fef17ec6",
          "cacheHitRate": 0.6800001637273926,
          "streamCancellation": true,
          "throughput": {
            "p50": 39,
            "p75": 34,
            "p90": 28,
            "p95": 25,
            "p99": 19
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
          "endpointId": "594fca7f-d43f-49b3-83eb-a7c906810e8b",
          "cacheHitRate": 0,
          "streamCancellation": true,
          "throughput": {
            "p50": 15,
            "p75": 14,
            "p90": 13,
            "p95": 12,
            "p99": 11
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
          "endpointId": "e69ee126-96d0-46cd-89e8-7519b66ad0b1",
          "cacheHitRate": 0.7225825653151129,
          "streamCancellation": true,
          "throughput": {
            "p50": 100,
            "p75": 69,
            "p90": 46,
            "p95": 36,
            "p99": 23.6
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
          "endpointId": "6543d82c-39bc-43f3-b686-5a30533f6ad7",
          "cacheHitRate": 0.5385887867580462,
          "streamCancellation": true,
          "throughput": {
            "p50": 88,
            "p75": 70,
            "p90": 57,
            "p95": 50.2,
            "p99": 35.44
          }
        },
        {
          "provider": "Inceptron",
          "tag": "inceptron/int4",
          "tier": null,
          "rates": [
            0.741,
            0.16,
            3.6
          ],
          "status": 0,
          "quantization": "int4",
          "privacy": "private",
          "endpointId": "9bdd7d54-5cfa-4fa8-988b-345ef4b9fd68",
          "cacheHitRate": 0.34499933450585146,
          "streamCancellation": false,
          "throughput": {
            "p50": 63,
            "p75": 49,
            "p90": 36,
            "p95": 29,
            "p99": 18.54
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
          "endpointId": "a2828210-ff0a-4882-9a4f-cce2aca73946",
          "cacheHitRate": 0.7337946630160943,
          "streamCancellation": true,
          "throughput": {
            "p50": 16,
            "p75": 11,
            "p90": 6,
            "p95": 4,
            "p99": 2.42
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
          "endpointId": "aa515fc0-facb-44e0-934b-aa0fd1e5e60f",
          "cacheHitRate": 0.21517194238457352,
          "streamCancellation": true,
          "throughput": {
            "p50": 30,
            "p75": 17,
            "p90": 13,
            "p95": 11,
            "p99": 6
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
          "endpointId": "add59ea9-3c98-449b-b159-c5ff38127068",
          "cacheHitRate": 0.45282924240179195,
          "streamCancellation": true,
          "throughput": {
            "p50": 48,
            "p75": 36,
            "p90": 30,
            "p95": 25.6,
            "p99": 15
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
          "endpointId": "6ebc1d51-2760-4277-8c1e-c8ce9e01c18e",
          "cacheHitRate": 0.5981813664596274,
          "streamCancellation": false,
          "throughput": {
            "p50": 19,
            "p75": 18,
            "p90": 16.8,
            "p95": 16,
            "p99": 14.36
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
          "endpointId": "90b5957c-b5ba-485a-9b23-d3e9a8abffc1",
          "cacheHitRate": 0.6975107642967969,
          "streamCancellation": true,
          "throughput": {
            "p50": 26,
            "p75": 21,
            "p90": 17,
            "p95": 15,
            "p99": 12.55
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
          "endpointId": "b76c0aab-9b92-40d1-93cc-2e39523475e2",
          "cacheHitRate": 0.5965256240412459,
          "streamCancellation": true,
          "throughput": {
            "p50": 13,
            "p75": 11,
            "p90": 9,
            "p95": 6,
            "p99": 4
          }
        }
      ]
    },
    {
      "id": "openai/gpt-oss-20b",
      "name": "gpt-oss-20b",
      "rank": 39,
      "volume": "133B",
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
          "endpointId": "e5149726-1456-4cba-8f55-2fd44345af51",
          "cacheHitRate": 0.3935764187930545,
          "streamCancellation": false,
          "throughput": {
            "p50": 90,
            "p75": 70,
            "p90": 52,
            "p95": 42.8,
            "p99": 25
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
          "endpointId": "b61e45c4-cd4f-49c1-945f-fbfc22213878",
          "cacheHitRate": 0.7114208300977846,
          "streamCancellation": true,
          "throughput": {
            "p50": 88,
            "p75": 69,
            "p90": 53,
            "p95": 45,
            "p99": 34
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
          "endpointId": "0e400035-efac-4d09-8615-b96787ff9573",
          "cacheHitRate": 0.4260333295698537,
          "streamCancellation": true,
          "throughput": {
            "p50": 66,
            "p75": 52,
            "p90": 38,
            "p95": 32,
            "p99": 16.7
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
          "endpointId": "e668be79-ecd1-4163-9cec-7a3664486541",
          "cacheHitRate": 0.5916228270101129,
          "streamCancellation": true,
          "throughput": {
            "p50": 155,
            "p75": 139,
            "p90": 121,
            "p95": 94,
            "p99": 56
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
          "endpointId": "bfc33027-e2bd-4d16-9ee2-cee1913475f0",
          "cacheHitRate": 0.5304084571690622,
          "streamCancellation": true,
          "throughput": {
            "p50": 62,
            "p75": 54,
            "p90": 47,
            "p95": 42,
            "p99": 32.91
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
          "endpointId": "8febad8c-bc14-42f6-9b78-67e46f6c0cfb",
          "cacheHitRate": 0.6178602390263352,
          "streamCancellation": true,
          "throughput": {
            "p50": 105,
            "p75": 96,
            "p90": 69,
            "p95": 58,
            "p99": 45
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
          "endpointId": "73e031d2-12fd-49a3-8284-44d902295c23",
          "cacheHitRate": 0,
          "streamCancellation": false,
          "throughput": {
            "p50": 38,
            "p75": 24,
            "p90": 17,
            "p95": 15,
            "p99": 12
          }
        },
        {
          "provider": "Amazon Bedrock",
          "tag": "amazon-bedrock",
          "tier": null,
          "rates": [
            0.07,
            null,
            0.3
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "3dab0c5c-47bb-4f84-aaf0-dcc5aec260bf",
          "cacheHitRate": 0,
          "streamCancellation": false,
          "throughput": {
            "p50": 303,
            "p75": 245,
            "p90": 195,
            "p95": 177,
            "p99": 148.9
          }
        },
        {
          "provider": "Amazon Bedrock",
          "tag": "amazon-bedrock/eu-west-1",
          "tier": null,
          "rates": [
            0.08,
            null,
            0.35
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "9dd64d3e-4b3f-4cf0-b045-35a2c5e1c821",
          "cacheHitRate": 0,
          "streamCancellation": false,
          "throughput": {
            "p50": 191,
            "p75": 164,
            "p90": 145,
            "p95": 136,
            "p99": 120
          }
        },
        {
          "provider": "Groq",
          "tag": "groq",
          "tier": null,
          "rates": [
            0.17,
            0.09,
            0.36
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "60654a45-42cc-48ee-8b1d-47bd44d0ecb0",
          "cacheHitRate": 0.39154935165432764,
          "streamCancellation": false,
          "throughput": {
            "p50": 542,
            "p75": 414,
            "p90": 303,
            "p95": 230.55,
            "p99": 120.91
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
          "endpointId": "e51a0e22-c86d-4fce-8344-5989e5d68461",
          "cacheHitRate": 0.20285731674352367,
          "streamCancellation": false,
          "throughput": {
            "p50": 129,
            "p75": 102,
            "p90": 71,
            "p95": 53.45,
            "p99": 32.49
          }
        }
      ]
    },
    {
      "id": "inclusionai/ling-3.1-flash",
      "name": "Ling 3.1 Flash",
      "rank": 40,
      "volume": "124B",
      "endpoints": [
        {
          "provider": "Ant Digital",
          "tag": "antdigital/fp8",
          "tier": null,
          "rates": [
            0.3,
            0.06,
            0.9
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "51effe82-cb2a-45b4-9955-4321e6b0e37e",
          "cacheHitRate": 0.8865487747498039,
          "streamCancellation": false,
          "throughput": {
            "p50": 74,
            "p75": 64,
            "p90": 53,
            "p95": 44,
            "p99": 23.04
          }
        }
      ]
    },
    {
      "id": "inclusionai/ling-3.0-flash",
      "name": "Ling 3.0 Flash",
      "rank": 41,
      "volume": "124B",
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
          "endpointId": "28ebd5d9-ead0-4950-b885-42cc91eac251",
          "cacheHitRate": 0.5757985504303348,
          "streamCancellation": false,
          "throughput": {
            "p50": 86,
            "p75": 74,
            "p90": 59,
            "p95": 49,
            "p99": 29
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
          "endpointId": "6f2011e4-e17d-433a-9030-2bc4a40662f6",
          "cacheHitRate": 0.5184177772462415,
          "streamCancellation": true,
          "throughput": {
            "p50": 69,
            "p75": 54,
            "p90": 42,
            "p95": 35.05,
            "p99": 22
          }
        }
      ]
    },
    {
      "id": "recursive/flint-v1.0:free",
      "name": "Flint (free)",
      "rank": 42,
      "volume": "119B",
      "endpoints": []
    },
    {
      "id": "recursive/flint-v1.1:free",
      "name": "Flint 1.1 (free)",
      "rank": 43,
      "volume": "105B",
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
          "endpointId": "2fb348b6-a109-4c32-b54a-5c2305f0413d",
          "cacheHitRate": 0.5964349520210643,
          "streamCancellation": false,
          "throughput": {
            "p50": 30,
            "p75": 25,
            "p90": 20,
            "p95": 16,
            "p99": 8
          }
        }
      ]
    },
    {
      "id": "stepfun/step-5",
      "name": "Step 5",
      "rank": 44,
      "volume": "98.7B",
      "endpoints": [
        {
          "provider": "Together",
          "tag": "together",
          "tier": null,
          "rates": [
            1,
            0.1,
            2.7
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "f13f2e28-8784-4643-8567-0128532cbff3",
          "cacheHitRate": 0.9544624222032213,
          "streamCancellation": true,
          "throughput": {
            "p50": 147,
            "p75": 109.75,
            "p90": 80,
            "p95": 66.95,
            "p99": 30.59
          }
        },
        {
          "provider": "StepFun",
          "tag": "stepfun/fp8",
          "tier": null,
          "rates": [
            1,
            0.1,
            2.7
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "1ae82b65-3ec0-4481-ab54-c74f72136dcb",
          "cacheHitRate": 0.903631262022306,
          "streamCancellation": true,
          "throughput": {
            "p50": 71,
            "p75": 50,
            "p90": 36,
            "p95": 29,
            "p99": 13
          }
        }
      ]
    },
    {
      "id": "reflection/beam-1.0-501b-a23b",
      "name": "Beam 1.0 501B A23B",
      "rank": 45,
      "volume": "84.8B",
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
          "endpointId": "bed67b5d-455d-4b49-9937-8661f7cec4bd",
          "cacheHitRate": 0.8156635628666128,
          "streamCancellation": false,
          "throughput": {
            "p50": 223,
            "p75": 191,
            "p90": 161,
            "p95": 146,
            "p99": 111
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
          "endpointId": "52cf4852-e82b-4249-bdf8-726c3424b4ed",
          "cacheHitRate": 0.9673004298826785,
          "streamCancellation": true,
          "throughput": {
            "p50": 279,
            "p75": 190,
            "p90": 122,
            "p95": 92,
            "p99": 67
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
          "endpointId": "4a5ca2fc-93a6-4bc8-98bb-c1a0c8693801",
          "cacheHitRate": 0.8713891741350972,
          "streamCancellation": true,
          "throughput": {
            "p50": 157.5,
            "p75": 105.25,
            "p90": 76.1,
            "p95": 63.1,
            "p99": 36.05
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
          "endpointId": "04299569-d001-4ca9-87d5-3cfe6f03f87e",
          "cacheHitRate": 0.27867962934649987,
          "streamCancellation": true,
          "throughput": {
            "p50": 403,
            "p75": 271,
            "p90": 197,
            "p95": 163.6,
            "p99": 105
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
          "endpointId": "d312f824-d20f-4f5f-afd7-f1fe9475871a",
          "cacheHitRate": 0.9445106955849307,
          "streamCancellation": true,
          "throughput": {
            "p50": 280,
            "p75": 227,
            "p90": 181.6,
            "p95": 153.5,
            "p99": 107.9
          }
        }
      ]
    },
    {
      "id": "tencent/hy4-preview",
      "name": "Hy4 preview",
      "rank": 46,
      "volume": "77.3B",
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
          "endpointId": "4ebb1303-aefa-4362-ba3c-25ff7e8093a3",
          "cacheHitRate": 0.9780496118113327,
          "streamCancellation": false,
          "throughput": {
            "p50": 80,
            "p75": 64.25,
            "p90": 54.3,
            "p95": 43.05,
            "p99": 29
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
          "endpointId": "ad2a4093-3d2a-41d9-adf1-8b499ac8445d",
          "cacheHitRate": 0.9504658763906672,
          "streamCancellation": false,
          "throughput": {
            "p50": 49,
            "p75": 32,
            "p90": 22,
            "p95": 17,
            "p99": 11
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
        }
      ]
    },
    {
      "id": "liquid/lfm-3-1.7b:free",
      "name": "LFM3-1.7B (free)",
      "rank": 47,
      "volume": "71B",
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
          "endpointId": "c1b4dced-1eb7-474c-bd0e-f4ea9d2d789d",
          "cacheHitRate": 0.5061436026959678,
          "streamCancellation": true,
          "throughput": {
            "p50": 187,
            "p75": 125,
            "p90": 75.8,
            "p95": 54,
            "p99": 25.98
          }
        }
      ]
    },
    {
      "id": "nvidia/nemotron-3-ultra-550b-a55b",
      "name": "Nemotron 3 Ultra",
      "rank": 48,
      "volume": "63.4B",
      "endpoints": [
        {
          "provider": "KT",
          "tag": "kt",
          "tier": null,
          "rates": [
            0.25,
            0.1,
            2
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "logs",
          "endpointId": "fb092d0f-7526-4865-877b-2a3572180a7c",
          "cacheHitRate": 0.24137717499144873,
          "streamCancellation": false,
          "throughput": {
            "p50": 99,
            "p75": 82,
            "p90": 67,
            "p95": 58,
            "p99": 40
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/fp4/flex",
          "tier": "flex",
          "rates": [
            0.4,
            0.08,
            1.76
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "e6ca9eee-c869-47fa-a310-87d4fb78362a",
          "cacheHitRate": 0.15443569192666232,
          "streamCancellation": true,
          "throughput": {
            "p50": 142,
            "p75": 85.5,
            "p90": 57.1,
            "p95": 44.1,
            "p99": 31.68
          }
        },
        {
          "provider": "CoreWeave",
          "tag": "coreweave/bf16",
          "tier": null,
          "rates": [
            0.5,
            0.1,
            2.15
          ],
          "status": 0,
          "quantization": "bf16",
          "privacy": "private",
          "endpointId": "b532518d-d1f4-4a77-8006-b908aab3cb1c",
          "cacheHitRate": 0.5149060998021875,
          "streamCancellation": true,
          "throughput": {
            "p50": 231,
            "p75": 171,
            "p90": 116,
            "p95": 92,
            "p99": 55
          }
        },
        {
          "provider": "Venice",
          "tag": "venice/fp8",
          "tier": null,
          "rates": [
            0.5,
            0.1,
            2.2
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "f37857fa-c111-47e7-a6ba-123d71371ace",
          "cacheHitRate": 0.16107667618360905,
          "streamCancellation": true,
          "throughput": {
            "p50": 131,
            "p75": 103,
            "p90": 81,
            "p95": 67.5,
            "p99": 42.7
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/fp4",
          "tier": null,
          "rates": [
            0.5,
            0.1,
            2.2
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "7d4f9061-1fd5-46d6-b439-e85b0b9fcd87",
          "cacheHitRate": 0.27140757517096,
          "streamCancellation": true,
          "throughput": {
            "p50": 111,
            "p75": 85,
            "p90": 58.2,
            "p95": 45,
            "p99": 30.44
          }
        },
        {
          "provider": "Fireworks",
          "tag": "fireworks",
          "tier": null,
          "rates": [
            0.6,
            0.12,
            2.4
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "c0d6dd14-6409-4c52-8952-cc26c4da2f45",
          "cacheHitRate": 0.9068438715196036,
          "streamCancellation": true,
          "throughput": {
            "p50": 178,
            "p75": 136,
            "p90": 98,
            "p95": 80,
            "p99": 45
          }
        },
        {
          "provider": "BaseTen",
          "tag": "baseten/fp4/us",
          "tier": null,
          "rates": [
            0.6,
            0.12,
            2.4
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "9c07a229-5887-471b-ba3f-174838d8d44a",
          "cacheHitRate": 0.37183992189624865,
          "streamCancellation": true,
          "throughput": {
            "p50": 181,
            "p75": 157,
            "p90": 141,
            "p95": 131,
            "p99": 104.7
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/fp4/priority",
          "tier": "priority",
          "rates": [
            0.75,
            0.15,
            3.3
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "69a98300-c942-48d8-be06-e4abe11be476",
          "cacheHitRate": 0.33354040025191817,
          "streamCancellation": true,
          "throughput": {
            "p50": 85,
            "p75": 57,
            "p90": 34,
            "p95": 27,
            "p99": 14.6
          }
        }
      ]
    },
    {
      "id": "meta/muse-spark-open",
      "name": "Muse Spark Open",
      "rank": 49,
      "volume": "63.1B",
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
          "endpointId": "9ada1928-cfa6-495d-9f13-5eaca58b041f",
          "cacheHitRate": 0.7563673398814407,
          "streamCancellation": true,
          "throughput": {
            "p50": 195,
            "p75": 165,
            "p90": 143,
            "p95": 131,
            "p99": 92.81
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
          "endpointId": "f430128a-1660-4b33-9823-02498513bb5a",
          "cacheHitRate": 0.7298730262992634,
          "streamCancellation": true,
          "throughput": {
            "p50": 175,
            "p75": 138,
            "p90": 108.4,
            "p95": 97.2,
            "p99": 71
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
          "endpointId": "cd0c3f0e-ce4a-492e-a53b-baad7e808641",
          "cacheHitRate": 0.9386576686372956,
          "streamCancellation": false,
          "throughput": {
            "p50": 101,
            "p75": 73,
            "p90": 50,
            "p95": 39,
            "p99": 24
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
          "endpointId": "8d4bf3a3-81ba-4284-a631-695182cf5e2d",
          "cacheHitRate": 0.9640070282183112,
          "streamCancellation": true,
          "throughput": {
            "p50": 155,
            "p75": 108.5,
            "p90": 74,
            "p95": 55.5,
            "p99": 29.7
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
          "endpointId": "2523f926-ac6d-405d-82d3-3313aad1336f",
          "cacheHitRate": 0.8589751963317336,
          "streamCancellation": true,
          "throughput": {
            "p50": 258,
            "p75": 216,
            "p90": 171.8,
            "p95": 145.05,
            "p99": 94.08
          }
        }
      ]
    },
    {
      "id": "moonshotai/kimi-k2.7-code",
      "name": "Kimi K2.7 Code",
      "rank": 50,
      "volume": "50.3B",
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
          "endpointId": "e8970c45-7333-4e54-8456-7c8e696474c0",
          "cacheHitRate": 0.8985941004074092,
          "streamCancellation": true,
          "throughput": {
            "p50": 24,
            "p75": 19,
            "p90": 15,
            "p95": 14,
            "p99": 11
          }
        },
        {
          "provider": "Inceptron",
          "tag": "inceptron/int4",
          "tier": null,
          "rates": [
            0.63,
            0.15,
            3.5
          ],
          "status": 0,
          "quantization": "int4",
          "privacy": "private",
          "endpointId": "7371d3a6-b4b2-4175-9efa-7f75319aa509",
          "cacheHitRate": 0.8251939689036777,
          "streamCancellation": false,
          "throughput": {
            "p50": 49,
            "p75": 39,
            "p90": 26,
            "p95": 18,
            "p99": 8.17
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
          "endpointId": "40cb12bf-2be8-4938-959d-7635ac774d25",
          "cacheHitRate": 0.8621643538498208,
          "streamCancellation": false,
          "throughput": {
            "p50": 21,
            "p75": 18,
            "p90": 16,
            "p95": 14,
            "p99": 8.68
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
          "endpointId": "ddb46cb3-7a0d-46af-9d0c-dc73857999f8",
          "cacheHitRate": 0.33617059183103004,
          "streamCancellation": false,
          "throughput": {
            "p50": 83,
            "p75": 71,
            "p90": 45,
            "p95": 34,
            "p99": 21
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
          "endpointId": "71c89bc8-f596-4940-a9d6-fc996d99e5b1",
          "cacheHitRate": 0.741899112040962,
          "streamCancellation": true,
          "throughput": {
            "p50": 78,
            "p75": 39.5,
            "p90": 30,
            "p95": 25.2,
            "p99": 14.64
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
          "endpointId": "571461af-99ef-45f0-8b18-b13b9d4fa17e",
          "cacheHitRate": 0.7799030868105978,
          "streamCancellation": true,
          "throughput": {
            "p50": 72,
            "p75": 45.25,
            "p90": 33.1,
            "p95": 26.05,
            "p99": 21.42
          }
        }
      ]
    }
  ],
  "refreshedAt": "2026-12-06T02:01:10.367Z"
};
