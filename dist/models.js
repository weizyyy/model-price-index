window.OPEN_MODEL_DATA = {
  "weekThrough": "2026-12-09",
  "pricingDate": "2026-12-10",
  "models": [
    {
      "id": "deepseek/deepseek-v4.1-flash-1017",
      "name": "DeepSeek V4.1 Flash 1017",
      "rank": 1,
      "volume": "71.7T",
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
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "8f31c510-c6ab-4ce3-9c0d-162d2d78fe02",
          "cacheHitRate": 0.9601236123912035,
          "streamCancellation": true,
          "throughput": {
            "p50": 48,
            "p75": 25,
            "p90": 13,
            "p95": 9,
            "p99": 4.91
          }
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
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "a79e9269-183e-4bf8-8d54-6f667d8be0b0",
          "cacheHitRate": 0.9497704544284387,
          "streamCancellation": true,
          "throughput": {
            "p50": 41,
            "p75": 22,
            "p90": 12,
            "p95": 8,
            "p99": 5
          }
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
          "cacheHitRate": 0.9043749465104594,
          "streamCancellation": true,
          "throughput": {
            "p50": 103,
            "p75": 78,
            "p90": 57,
            "p95": 44,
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
          "endpointId": "47b37868-a457-4ad1-ad10-fe9caa270ae4",
          "cacheHitRate": 0.8312478790855108,
          "streamCancellation": true,
          "throughput": {
            "p50": 91,
            "p75": 70,
            "p90": 53,
            "p95": 42,
            "p99": 24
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
          "cacheHitRate": 0.7703069767254351,
          "streamCancellation": false,
          "throughput": {
            "p50": 69,
            "p75": 54,
            "p90": 43,
            "p95": 38,
            "p99": 27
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
          "cacheHitRate": 0.8830531150376706,
          "streamCancellation": true,
          "throughput": {
            "p50": 77,
            "p75": 60,
            "p90": 49,
            "p95": 44,
            "p99": 30
          }
        },
        {
          "provider": "Pearl Research",
          "tag": "pearl-research/fp4",
          "tier": null,
          "rates": [
            0.05,
            0.003,
            0.3
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "e9ec4131-d517-4d00-8e5f-6232001de29e",
          "cacheHitRate": 0.9484574099453466,
          "streamCancellation": false,
          "throughput": {
            "p50": 147,
            "p75": 97,
            "p90": 66,
            "p95": 50,
            "p99": 31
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
          "cacheHitRate": 0.9283060842129762,
          "streamCancellation": true,
          "throughput": {
            "p50": 155,
            "p75": 115.75,
            "p90": 86,
            "p95": 69,
            "p99": 42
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
          "cacheHitRate": 0.9567131450631989,
          "streamCancellation": false,
          "throughput": {
            "p50": 71,
            "p75": 47,
            "p90": 27,
            "p95": 18,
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
          "endpointId": "e768a23f-2848-4af0-a7c0-c02cf79ed41c",
          "cacheHitRate": 0.9328891131231893,
          "streamCancellation": true,
          "throughput": {
            "p50": 124,
            "p75": 95,
            "p90": 70,
            "p95": 57,
            "p99": 37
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
          "cacheHitRate": 0.9198184211955003,
          "streamCancellation": true,
          "throughput": {
            "p50": 113,
            "p75": 86,
            "p90": 59,
            "p95": 44,
            "p99": 19
          }
        },
        {
          "provider": "Fireworks",
          "tag": "fireworks/spot/flex",
          "tier": "flex",
          "rates": [
            0.075,
            0.0015,
            0.3
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "7039d8d5-b9e2-4c9b-9e1d-3af7048a653d",
          "cacheHitRate": 0.9540036980812555,
          "streamCancellation": true,
          "throughput": {
            "p50": 88,
            "p75": 45,
            "p90": 34.6,
            "p95": 27.9,
            "p99": 23.76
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
          "cacheHitRate": 0.9329545792242552,
          "streamCancellation": true,
          "throughput": {
            "p50": 104,
            "p75": 69,
            "p90": 42,
            "p95": 28,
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
          "cacheHitRate": 0.9704209963245035,
          "streamCancellation": true,
          "throughput": {
            "p50": 56,
            "p75": 51,
            "p90": 41,
            "p95": 31,
            "p99": 18
          }
        },
        {
          "provider": "Relace",
          "tag": "relace/fp4",
          "tier": null,
          "rates": [
            0.08,
            0.002,
            0.33
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "485d24f3-be58-4b01-b08e-62f7b9f1f6ac",
          "cacheHitRate": 0.9481548548997447,
          "streamCancellation": true,
          "throughput": {
            "p50": 212,
            "p75": 150,
            "p90": 101,
            "p95": 77,
            "p99": 45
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
          "cacheHitRate": 0.8809279677878036,
          "streamCancellation": true,
          "throughput": {
            "p50": 157,
            "p75": 120,
            "p90": 88,
            "p95": 72,
            "p99": 50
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
          "cacheHitRate": 0.9028515985660783,
          "streamCancellation": true,
          "throughput": {
            "p50": 165.5,
            "p75": 127.75,
            "p90": 95,
            "p95": 78,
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
          "cacheHitRate": 0.892807599845024,
          "streamCancellation": true,
          "throughput": {
            "p50": 155,
            "p75": 95,
            "p90": 60,
            "p95": 44,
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
          "endpointId": "a34868e3-d8e3-46c4-acf2-19c86ae3365a",
          "cacheHitRate": 0.9685958204882962,
          "streamCancellation": true,
          "throughput": {
            "p50": 122,
            "p75": 97,
            "p90": 76,
            "p95": 64,
            "p99": 45
          }
        },
        {
          "provider": "ModelRun",
          "tag": "modelrun/fp4",
          "tier": null,
          "rates": [
            0.1,
            0.003,
            0.34
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "8151dfde-838e-419d-95a3-f71683de8579",
          "cacheHitRate": 0.9065929043087945,
          "streamCancellation": true,
          "throughput": {
            "p50": 124,
            "p75": 89,
            "p90": 61,
            "p95": 50,
            "p99": 30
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
          "cacheHitRate": 0.9043546296388079,
          "streamCancellation": true,
          "throughput": {
            "p50": 102,
            "p75": 83,
            "p90": 67,
            "p95": 55,
            "p99": 33
          }
        },
        {
          "provider": "StepFun",
          "tag": "stepfun/fp8",
          "tier": null,
          "rates": [
            0.105,
            0.0021,
            0.42
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "66be8e3a-dd2d-4845-83d1-20d18305ae02",
          "cacheHitRate": 0.900443747314288,
          "streamCancellation": true,
          "throughput": {
            "p50": 174,
            "p75": 118,
            "p90": 81,
            "p95": 61,
            "p99": 32
          }
        },
        {
          "provider": "StreamLake",
          "tag": "streamlake/fp8",
          "tier": null,
          "rates": [
            0.105,
            0.0021,
            0.42
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "c26e4e2a-a739-4930-b69e-c454c9d4ae21",
          "cacheHitRate": 0.9216326784874768,
          "streamCancellation": true,
          "throughput": {
            "p50": 67,
            "p75": 43,
            "p90": 29,
            "p95": 22,
            "p99": 13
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
          "cacheHitRate": 0.9435260609357646,
          "streamCancellation": false,
          "throughput": {
            "p50": 173,
            "p75": 124,
            "p90": 83,
            "p95": 65,
            "p99": 31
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
          "endpointId": "c68208f1-385e-4b1b-b2dd-007afc78497f",
          "cacheHitRate": 0.9456502349011789,
          "streamCancellation": true,
          "throughput": {
            "p50": 103,
            "p75": 71,
            "p90": 39.2,
            "p95": 29.6,
            "p99": 23.52
          }
        },
        {
          "provider": "Pareto Inference",
          "tag": "pareto-inference/fp8",
          "tier": null,
          "rates": [
            0.15,
            0.003,
            0.6
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "04b524a4-a552-4160-9294-5f0b6afac29c",
          "cacheHitRate": 0.948575397829347,
          "streamCancellation": false,
          "throughput": {
            "p50": 81,
            "p75": 61,
            "p90": 42,
            "p95": 32,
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
          "cacheHitRate": 0.8960257131227344,
          "streamCancellation": false,
          "throughput": {
            "p50": 144,
            "p75": 105,
            "p90": 76,
            "p95": 62,
            "p99": 32.7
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
          "cacheHitRate": 0.9152114313836871,
          "streamCancellation": true,
          "throughput": {
            "p50": 150,
            "p75": 110,
            "p90": 73,
            "p95": 56,
            "p99": 23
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
          "cacheHitRate": 0.96693436620427,
          "streamCancellation": false,
          "throughput": {
            "p50": 54,
            "p75": 37.5,
            "p90": 20,
            "p95": 9.1,
            "p99": 2.64
          }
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
          "cacheHitRate": 0.4475075081140533,
          "streamCancellation": true,
          "throughput": {
            "p50": 92,
            "p75": 62,
            "p90": 48,
            "p95": 39,
            "p99": 22
          }
        },
        {
          "provider": "Alibaba",
          "tag": "alibaba",
          "tier": null,
          "rates": [
            0.1698,
            0.0036,
            0.6786
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "logs",
          "endpointId": "7be9abfd-5172-47b6-8950-0fc8c98318e6",
          "cacheHitRate": 0.9660637235798576,
          "streamCancellation": false,
          "throughput": {
            "p50": 116,
            "p75": 79,
            "p90": 58,
            "p95": 48,
            "p99": 27
          },
          "schedule": [
            {
              "rates": [
                0.1698,
                0.0036,
                0.6786
              ],
              "utc_start": 0,
              "utc_end": 1400
            },
            {
              "rates": [
                0.0846,
                0.0018,
                0.339
              ],
              "utc_start": 1400,
              "utc_end": 0
            }
          ]
        },
        {
          "provider": "Venice",
          "tag": "venice/fp8",
          "tier": null,
          "rates": [
            0.18,
            0.0045,
            0.72
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "57183cbe-82ab-4f1b-9d23-6cfdd0f7221b",
          "cacheHitRate": 0.8827053074514056,
          "streamCancellation": true,
          "throughput": {
            "p50": 149,
            "p75": 97,
            "p90": 58,
            "p95": 40,
            "p99": 21
          }
        },
        {
          "provider": "Inceptron",
          "tag": "inceptron/fp4",
          "tier": null,
          "rates": [
            0.18,
            0.006,
            0.8
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "5aeb824f-5c97-4fc2-8a13-d1ccb8efefa1",
          "cacheHitRate": 0.9584519172705382,
          "streamCancellation": false,
          "throughput": {
            "p50": 141,
            "p75": 108,
            "p90": 78,
            "p95": 62,
            "p99": 35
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
          "endpointId": "2b9b6bb4-dec5-474f-bfc9-7ade62a8f0a4",
          "cacheHitRate": 0.9182081243139525,
          "streamCancellation": false,
          "throughput": {
            "p50": 206,
            "p75": 161,
            "p90": 120,
            "p95": 100,
            "p99": 59.91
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
          "cacheHitRate": 0.9589559174386064,
          "streamCancellation": true,
          "throughput": {
            "p50": 171,
            "p75": 125,
            "p90": 84,
            "p95": 65,
            "p99": 37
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
          "endpointId": "97877a2b-db8c-463c-be76-91fe6a7ecd64",
          "cacheHitRate": 0.9270876609422443,
          "streamCancellation": true,
          "throughput": {
            "p50": 190,
            "p75": 141,
            "p90": 102,
            "p95": 80,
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
          "cacheHitRate": 0.8663109366211182,
          "streamCancellation": true,
          "throughput": {
            "p50": 178,
            "p75": 138,
            "p90": 103,
            "p95": 86,
            "p99": 60
          }
        },
        {
          "provider": "Fireworks",
          "tag": "fireworks/us/spot",
          "tier": null,
          "rates": [
            0.225,
            0.0045,
            0.9
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "390ea7d7-0b33-4cb4-ac95-9b201d50824a",
          "cacheHitRate": 0.9287062824219893,
          "streamCancellation": true,
          "throughput": {
            "p50": 197,
            "p75": 163,
            "p90": 124,
            "p95": 106,
            "p99": 69.91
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
          "cacheHitRate": 0.4008109719478123,
          "streamCancellation": true,
          "throughput": {
            "p50": 53,
            "p75": 48,
            "p90": 33,
            "p95": 25.55,
            "p99": 15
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
          "cacheHitRate": 0.35131934041091817,
          "streamCancellation": false,
          "throughput": {
            "p50": 155,
            "p75": 119,
            "p90": 85,
            "p95": 63,
            "p99": 32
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
          "cacheHitRate": 0.6038800153531776,
          "streamCancellation": true,
          "throughput": {
            "p50": 56,
            "p75": 37,
            "p90": 23,
            "p95": 20,
            "p99": 14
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
          "cacheHitRate": 0.9337437449824175,
          "streamCancellation": false,
          "throughput": {
            "p50": 89,
            "p75": 69,
            "p90": 50,
            "p95": 35.15,
            "p99": 16.63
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
          "cacheHitRate": 0.9447725370186871,
          "streamCancellation": false,
          "throughput": {
            "p50": 318,
            "p75": 230,
            "p90": 152,
            "p95": 112,
            "p99": 50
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
          "cacheHitRate": 0.9532912934529333,
          "streamCancellation": true,
          "throughput": {
            "p50": 209,
            "p75": 149,
            "p90": 96,
            "p95": 73,
            "p99": 48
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
          "cacheHitRate": 0.9264950728265158,
          "streamCancellation": true,
          "throughput": {
            "p50": 39,
            "p75": 28,
            "p90": 21,
            "p95": 16,
            "p99": 9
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
          "cacheHitRate": 0.9549659759159572,
          "streamCancellation": false,
          "throughput": {
            "p50": 110.5,
            "p75": 56.75,
            "p90": 21,
            "p95": 9,
            "p99": 3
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
          "cacheHitRate": 0.9569183810778997,
          "streamCancellation": true,
          "throughput": {
            "p50": 193,
            "p75": 143,
            "p90": 95,
            "p95": 68,
            "p99": 33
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
          "cacheHitRate": 0.9423507824546317,
          "streamCancellation": true,
          "throughput": {
            "p50": 169,
            "p75": 124,
            "p90": 77,
            "p95": 53,
            "p99": 24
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
          "cacheHitRate": 0.9533982334727474,
          "streamCancellation": true,
          "throughput": {
            "p50": 164,
            "p75": 130.25,
            "p90": 100,
            "p95": 79,
            "p99": 43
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
          "cacheHitRate": 0.8998396570983007,
          "streamCancellation": true,
          "throughput": {
            "p50": 146,
            "p75": 111,
            "p90": 90,
            "p95": 79,
            "p99": 59.64
          }
        },
        {
          "provider": "DeepSeek",
          "tag": "deepseek",
          "tier": null,
          "rates": [
            0.3,
            0.006,
            1.2
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "train",
          "endpointId": "60635952-47c7-4106-b40c-2b08c4c92dfd",
          "cacheHitRate": 0.9708404248121364,
          "streamCancellation": true,
          "throughput": {
            "p50": 121,
            "p75": 82,
            "p90": 57,
            "p95": 45,
            "p99": 31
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
          "cacheHitRate": 0.9716792256377279,
          "streamCancellation": true,
          "throughput": {
            "p50": 212,
            "p75": 177,
            "p90": 121,
            "p95": 85,
            "p99": 39.91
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
          "cacheHitRate": 0.9549655830415745,
          "streamCancellation": true,
          "throughput": {
            "p50": 185,
            "p75": 141,
            "p90": 100,
            "p95": 81,
            "p99": 45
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
          "cacheHitRate": 0.8917296500680815,
          "streamCancellation": true,
          "throughput": {
            "p50": 354,
            "p75": 248,
            "p90": 184,
            "p95": 152,
            "p99": 101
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
          "endpointId": "67a64d45-797f-4c35-917e-46088d833ee6",
          "cacheHitRate": 0.9200141477407056,
          "streamCancellation": true,
          "throughput": {
            "p50": 206,
            "p75": 156,
            "p90": 114,
            "p95": 94,
            "p99": 62
          }
        },
        {
          "provider": "Particle AI",
          "tag": "particle-ai/us/fast",
          "tier": "priority",
          "rates": [
            0.6,
            0.012,
            2.4
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "a8c43153-6357-4523-ac47-0b0fc9a48c0d",
          "cacheHitRate": 0.9005007587951603,
          "streamCancellation": true,
          "throughput": {
            "p50": 375,
            "p75": 272,
            "p90": 183,
            "p95": 145,
            "p99": 89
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
          "cacheHitRate": 0.9155868198119146,
          "streamCancellation": true,
          "throughput": {
            "p50": 272,
            "p75": 159,
            "p90": 76,
            "p95": 28,
            "p99": 4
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
          "cacheHitRate": 0.9020410395399007,
          "streamCancellation": true,
          "throughput": {
            "p50": 380,
            "p75": 288,
            "p90": 195,
            "p95": 146,
            "p99": 89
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
          "cacheHitRate": 0.9130767281262745,
          "streamCancellation": true,
          "throughput": {
            "p50": 672,
            "p75": 439,
            "p90": 279,
            "p95": 198,
            "p99": 98.22
          }
        }
      ]
    },
    {
      "id": "z-ai/glm-5.3-flash",
      "name": "GLM 5.3 Flash",
      "rank": 2,
      "volume": "14.4T",
      "endpoints": [
        {
          "provider": "Relace",
          "tag": "relace/fp4",
          "tier": null,
          "rates": [
            0.0356,
            0.03,
            0.0784
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "9a787b89-d6e4-4238-9b58-732d74dbbb49",
          "cacheHitRate": 0.7835726460314052,
          "streamCancellation": true,
          "throughput": {
            "p50": 104,
            "p75": 84,
            "p90": 64,
            "p95": 55,
            "p99": 41
          }
        },
        {
          "provider": "Fireworks",
          "tag": "fireworks/spot/flex",
          "tier": "flex",
          "rates": [
            0.0375,
            0.0075,
            0.125
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "d0adaf0a-bb95-4f05-9616-ddcdbaa93acf",
          "cacheHitRate": 0.3893511879444336,
          "streamCancellation": true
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
          "cacheHitRate": 0.7251070608145167,
          "streamCancellation": true,
          "throughput": {
            "p50": 128,
            "p75": 91,
            "p90": 61,
            "p95": 47,
            "p99": 24
          }
        },
        {
          "provider": "Pareto Inference",
          "tag": "pareto-inference/nvfp4",
          "tier": null,
          "rates": [
            0.0585,
            0.0156,
            0.235
          ],
          "status": 0,
          "quantization": "nvfp4",
          "privacy": "private",
          "endpointId": "0924c011-4abd-42ef-a8fe-92e66918796a",
          "cacheHitRate": 0.6271625031560367,
          "streamCancellation": false,
          "throughput": {
            "p50": 26,
            "p75": 16,
            "p90": 10,
            "p95": 7,
            "p99": 4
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
          "cacheHitRate": 0.41490733826624127,
          "streamCancellation": false,
          "throughput": {
            "p50": 24.5,
            "p75": 17,
            "p90": 14,
            "p95": 12,
            "p99": 10.61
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
          "cacheHitRate": 0.681135693784028,
          "streamCancellation": true,
          "throughput": {
            "p50": 122,
            "p75": 88,
            "p90": 60,
            "p95": 45,
            "p99": 27
          }
        },
        {
          "provider": "Fireworks",
          "tag": "fireworks/spot",
          "tier": null,
          "rates": [
            0.075,
            0.015,
            0.25
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "331c15cd-a006-437a-b8da-91fdc9c26d29",
          "cacheHitRate": 0.7187082940110131,
          "streamCancellation": true,
          "throughput": {
            "p50": 120,
            "p75": 87,
            "p90": 61,
            "p95": 46,
            "p99": 23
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
          "cacheHitRate": 0.8764859239753654,
          "streamCancellation": true,
          "throughput": {
            "p50": 14,
            "p75": 6,
            "p90": 3,
            "p95": 2,
            "p99": 1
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
          "cacheHitRate": 0.7924558377120865,
          "streamCancellation": true,
          "throughput": {
            "p50": 47,
            "p75": 32,
            "p90": 19,
            "p95": 14,
            "p99": 8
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
          "cacheHitRate": 0.6138108009453123,
          "streamCancellation": false,
          "throughput": {
            "p50": 50,
            "p75": 40,
            "p90": 31,
            "p95": 27,
            "p99": 21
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
          "cacheHitRate": 0.9019468483642837,
          "streamCancellation": true,
          "throughput": {
            "p50": 162,
            "p75": 117,
            "p90": 75,
            "p95": 49,
            "p99": 21
          }
        },
        {
          "provider": "Particle AI",
          "tag": "particle-ai/nvfp4",
          "tier": null,
          "rates": [
            0.11,
            0.02,
            0.6
          ],
          "status": 0,
          "quantization": "nvfp4",
          "privacy": "private",
          "endpointId": "81b2ef52-3735-4d9a-a8d1-b8017e67cef4",
          "cacheHitRate": 0.9141781890205558,
          "streamCancellation": true,
          "throughput": {
            "p50": 178,
            "p75": 121,
            "p90": 83,
            "p95": 63,
            "p99": 36
          }
        },
        {
          "provider": "Fireworks",
          "tag": "fireworks/us/spot",
          "tier": null,
          "rates": [
            0.1125,
            0.0225,
            0.375
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "01d25e65-9287-45de-8f33-f6700ca90c91",
          "cacheHitRate": 0.6753636396229781,
          "streamCancellation": true,
          "throughput": {
            "p50": 150,
            "p75": 115,
            "p90": 83,
            "p95": 56,
            "p99": 25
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
          "cacheHitRate": 0.7599631820161893,
          "streamCancellation": true,
          "throughput": {
            "p50": 114,
            "p75": 82,
            "p90": 58,
            "p95": 45,
            "p99": 21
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
          "cacheHitRate": 0.48306830515533694,
          "streamCancellation": false,
          "throughput": {
            "p50": 93,
            "p75": 74,
            "p90": 55,
            "p95": 47,
            "p99": 36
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
          "cacheHitRate": 0.779876856934457,
          "streamCancellation": true,
          "throughput": {
            "p50": 149,
            "p75": 107,
            "p90": 79,
            "p95": 62,
            "p99": 23.91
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
          "cacheHitRate": 0.6844220748564991,
          "streamCancellation": false,
          "throughput": {
            "p50": 83,
            "p75": 69,
            "p90": 53,
            "p95": 44,
            "p99": 25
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
          "cacheHitRate": 0.715193719268503,
          "streamCancellation": true,
          "throughput": {
            "p50": 90,
            "p75": 72,
            "p90": 51.1,
            "p95": 29,
            "p99": 17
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
          "cacheHitRate": 0.8369464539009503,
          "streamCancellation": true,
          "throughput": {
            "p50": 112,
            "p75": 82,
            "p90": 63,
            "p95": 54,
            "p99": 39
          }
        },
        {
          "provider": "InferenceNet",
          "tag": "inference-net/us",
          "tier": null,
          "rates": [
            0.145,
            0.029,
            0.35
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "565f1577-f737-412c-9690-0a414ba8fb84",
          "cacheHitRate": 0.887491428306919,
          "streamCancellation": true,
          "throughput": {
            "p50": 117,
            "p75": 91,
            "p90": 70,
            "p95": 57,
            "p99": 35
          }
        },
        {
          "provider": "InferenceNet",
          "tag": "inference-net/fp4",
          "tier": null,
          "rates": [
            0.145,
            0.029,
            0.35
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "7688c4bb-df42-4097-a964-cf038b69f7f2",
          "cacheHitRate": 0.9335585189756233,
          "streamCancellation": true,
          "throughput": {
            "p50": 112,
            "p75": 86,
            "p90": 66,
            "p95": 54,
            "p99": 34
          }
        },
        {
          "provider": "ModelRun",
          "tag": "modelrun/fp4",
          "tier": null,
          "rates": [
            0.15,
            0.03,
            0.5
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "097932ea-f55e-4658-9312-536e16051f64",
          "cacheHitRate": 0.7382241788555575,
          "streamCancellation": true,
          "throughput": {
            "p50": 155,
            "p75": 116,
            "p90": 86,
            "p95": 67,
            "p99": 35.38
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
          "status": -2,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "208e4cff-3bb3-4c8e-bbf0-edf9dd620385",
          "cacheHitRate": 0.7194959631237026,
          "streamCancellation": true,
          "throughput": {
            "p50": 16,
            "p75": 13.25,
            "p90": 10,
            "p95": 7.95,
            "p99": 4.06
          }
        },
        {
          "provider": "Doubleword",
          "tag": "doubleword/fp4",
          "tier": null,
          "rates": [
            0.15,
            0.03,
            0.5
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "384e78f1-dfc0-48ad-ae3d-f29d7105bb56",
          "cacheHitRate": 0.5196719340019722,
          "streamCancellation": false,
          "throughput": {
            "p50": 90,
            "p75": 49,
            "p90": 30,
            "p95": 23,
            "p99": 13.91
          }
        },
        {
          "provider": "Mistral",
          "tag": "mistral/fp8",
          "tier": null,
          "rates": [
            0.15,
            0.03,
            0.5
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "9ef14aca-3683-430e-8a01-ad33cccc7a72",
          "cacheHitRate": 0.6689111557159558,
          "streamCancellation": false,
          "throughput": {
            "p50": 135,
            "p75": 88,
            "p90": 44.4,
            "p95": 26,
            "p99": 5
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
          "cacheHitRate": 0.3065752663361151,
          "streamCancellation": false,
          "throughput": {
            "p50": 88,
            "p75": 73.25,
            "p90": 45.7,
            "p95": 15.85,
            "p99": 5.28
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
          "cacheHitRate": 0.972880318756605,
          "streamCancellation": true,
          "throughput": {
            "p50": 87,
            "p75": 70,
            "p90": 55,
            "p95": 43,
            "p99": 19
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
          "cacheHitRate": 0.6608294508387971,
          "streamCancellation": false,
          "throughput": {
            "p50": 84,
            "p75": 59,
            "p90": 32,
            "p95": 18,
            "p99": 8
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
          "cacheHitRate": 0.7558573255923949,
          "streamCancellation": true,
          "throughput": {
            "p50": 122,
            "p75": 91,
            "p90": 63,
            "p95": 45,
            "p99": 21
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
          "cacheHitRate": 0.5340078144173734,
          "streamCancellation": true,
          "throughput": {
            "p50": 139,
            "p75": 107,
            "p90": 75,
            "p95": 59,
            "p99": 36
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
          "cacheHitRate": 0.8150631497464716,
          "streamCancellation": true,
          "throughput": {
            "p50": 152,
            "p75": 120,
            "p90": 87,
            "p95": 68,
            "p99": 40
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
          "cacheHitRate": 0.7976727259766657,
          "streamCancellation": true,
          "throughput": {
            "p50": 103,
            "p75": 77,
            "p90": 55,
            "p95": 43,
            "p99": 19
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
          "cacheHitRate": 0.7793289282559267,
          "streamCancellation": true,
          "throughput": {
            "p50": 69,
            "p75": 56,
            "p90": 44,
            "p95": 36,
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
          "cacheHitRate": 0.860714207197798,
          "streamCancellation": true,
          "throughput": {
            "p50": 73,
            "p75": 55,
            "p90": 41,
            "p95": 32,
            "p99": 21.31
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
          "cacheHitRate": 0.8308983751401414,
          "streamCancellation": true,
          "throughput": {
            "p50": 82,
            "p75": 65,
            "p90": 49,
            "p95": 39,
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
          "cacheHitRate": 0.5835187355467811,
          "streamCancellation": true,
          "throughput": {
            "p50": 43,
            "p75": 37,
            "p90": 31,
            "p95": 25,
            "p99": 13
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
          "cacheHitRate": 0.7964674539975933,
          "streamCancellation": true,
          "throughput": {
            "p50": 28,
            "p75": 23,
            "p90": 19,
            "p95": 17,
            "p99": 14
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
          "cacheHitRate": 0.3438541149168123,
          "streamCancellation": true,
          "throughput": {
            "p50": 30,
            "p75": 22,
            "p90": 17,
            "p95": 14,
            "p99": 9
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
          "cacheHitRate": 0.8380829220834634,
          "streamCancellation": true,
          "throughput": {
            "p50": 180,
            "p75": 126,
            "p90": 83,
            "p95": 64,
            "p99": 40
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
          "cacheHitRate": 0.5923190118159121,
          "streamCancellation": true,
          "throughput": {
            "p50": 186,
            "p75": 143,
            "p90": 103,
            "p95": 80,
            "p99": 36.91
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
          "cacheHitRate": 0.6872069198048049,
          "streamCancellation": true,
          "throughput": {
            "p50": 139,
            "p75": 98,
            "p90": 57,
            "p95": 36,
            "p99": 12
          }
        },
        {
          "provider": "Reka",
          "tag": "reka",
          "tier": null,
          "rates": [
            0.225,
            0.045,
            0.75
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "8e427c3a-c460-4db7-a40f-227b6d2ed05a",
          "cacheHitRate": 0.5370361011416832,
          "streamCancellation": true,
          "throughput": {
            "p50": 322,
            "p75": 255,
            "p90": 180,
            "p95": 141,
            "p99": 72
          }
        },
        {
          "provider": "Particle AI",
          "tag": "particle-ai/nvfp4/fast",
          "tier": "priority",
          "rates": [
            0.4,
            0.08,
            1.3
          ],
          "status": 0,
          "quantization": "nvfp4",
          "privacy": "private",
          "endpointId": "c14085bf-9552-4419-9abe-6069cc0205f2",
          "cacheHitRate": 0.8262759326947011,
          "streamCancellation": true,
          "throughput": {
            "p50": 239,
            "p75": 189.75,
            "p90": 139,
            "p95": 113,
            "p99": 72
          }
        }
      ]
    },
    {
      "id": "deepseek/deepseek-v4.1-flash",
      "name": "DeepSeek V4.1 Flash",
      "rank": 3,
      "volume": "12.6T",
      "endpoints": [
        {
          "provider": "Baidu",
          "tag": "baidu/fp8",
          "tier": null,
          "rates": [
            0.0498,
            0.000996,
            0.1992
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "6cadd6c2-cfae-47ac-8997-c79825bd9047",
          "cacheHitRate": 0.8082859695866842,
          "streamCancellation": true,
          "throughput": {
            "p50": 100,
            "p75": 63,
            "p90": 45,
            "p95": 37,
            "p99": 25.91
          }
        },
        {
          "provider": "Wafer",
          "tag": "wafer/us",
          "tier": null,
          "rates": [
            0.05,
            0.018,
            0.48
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "e60ec254-043a-4595-845a-8ffaa1de3d9a",
          "cacheHitRate": 0.8973238615127258,
          "streamCancellation": true,
          "throughput": {
            "p50": 174,
            "p75": 133,
            "p90": 97,
            "p95": 79,
            "p99": 50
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
          "cacheHitRate": 0.8948098424124513,
          "streamCancellation": true,
          "throughput": {
            "p50": 139,
            "p75": 114,
            "p90": 95,
            "p95": 84,
            "p99": 63.91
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
          "cacheHitRate": 0.9163544061141776,
          "streamCancellation": true,
          "throughput": {
            "p50": 195,
            "p75": 147,
            "p90": 107,
            "p95": 89,
            "p99": 58.91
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
          "cacheHitRate": 0.7912479679415815,
          "streamCancellation": true,
          "throughput": {
            "p50": 123,
            "p75": 88,
            "p90": 69,
            "p95": 53,
            "p99": 37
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
          "cacheHitRate": 0.9277117283522484,
          "streamCancellation": false,
          "throughput": {
            "p50": 184,
            "p75": 136,
            "p90": 95,
            "p95": 76,
            "p99": 45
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
          "cacheHitRate": 0.9183009247658318,
          "streamCancellation": true,
          "throughput": {
            "p50": 221,
            "p75": 164,
            "p90": 110,
            "p95": 89,
            "p99": 56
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
          "cacheHitRate": 0.9141947279314541,
          "streamCancellation": true,
          "throughput": {
            "p50": 105,
            "p75": 85,
            "p90": 67,
            "p95": 58,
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
          "endpointId": "63da1026-2fa6-4170-ae75-04229aacbf98",
          "cacheHitRate": 0.8826398260514468,
          "streamCancellation": true,
          "throughput": {
            "p50": 233,
            "p75": 174,
            "p90": 119,
            "p95": 91,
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
          "cacheHitRate": 0.8816076854017705,
          "streamCancellation": true,
          "throughput": {
            "p50": 150,
            "p75": 110,
            "p90": 83,
            "p95": 72,
            "p99": 54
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
          "cacheHitRate": 0.916973240958935,
          "streamCancellation": true,
          "throughput": {
            "p50": 151,
            "p75": 93,
            "p90": 45.1,
            "p95": 30,
            "p99": 15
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
          "cacheHitRate": 0.934430946555494,
          "streamCancellation": false,
          "throughput": {
            "p50": 131,
            "p75": 102,
            "p90": 74,
            "p95": 58,
            "p99": 37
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
          "cacheHitRate": 0.8774264065957088,
          "streamCancellation": true,
          "throughput": {
            "p50": 179,
            "p75": 135,
            "p90": 102,
            "p95": 86,
            "p99": 62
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
          "cacheHitRate": 0.9491148967262747,
          "streamCancellation": true,
          "throughput": {
            "p50": 158,
            "p75": 120,
            "p90": 84,
            "p95": 66,
            "p99": 33
          }
        },
        {
          "provider": "Ionstream",
          "tag": "ionstream",
          "tier": null,
          "rates": [
            0.2,
            0.015,
            0.7
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "a7390b74-5de0-4826-90c2-511f1da016e1",
          "cacheHitRate": 0.931306271130362,
          "streamCancellation": true,
          "throughput": {
            "p50": 193,
            "p75": 143,
            "p90": 106,
            "p95": 89,
            "p99": 57.91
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
          "cacheHitRate": 0.9140626400342722,
          "streamCancellation": true,
          "throughput": {
            "p50": 153,
            "p75": 123,
            "p90": 99,
            "p95": 86,
            "p99": 60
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
          "cacheHitRate": 0.8515960826532728,
          "streamCancellation": true,
          "throughput": {
            "p50": 154,
            "p75": 125,
            "p90": 102,
            "p95": 87,
            "p99": 62
          }
        },
        {
          "provider": "Fireworks",
          "tag": "fireworks/us/spot",
          "tier": null,
          "rates": [
            0.225,
            0.0045,
            0.9
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "e2a626d9-d0f8-4af9-9aa1-7e9b6596c643",
          "cacheHitRate": 0.842782274830175,
          "streamCancellation": true,
          "throughput": {
            "p50": 179,
            "p75": 115,
            "p90": 58,
            "p95": 38,
            "p99": 18.91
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
          "cacheHitRate": 0.9455433090711057,
          "streamCancellation": true,
          "throughput": {
            "p50": 195,
            "p75": 137,
            "p90": 94,
            "p95": 74,
            "p99": 46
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
          "cacheHitRate": 0.8797996686525323,
          "streamCancellation": true,
          "throughput": {
            "p50": 182,
            "p75": 122,
            "p90": 76,
            "p95": 48.55,
            "p99": 23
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
          "cacheHitRate": 0.6458397998487616,
          "streamCancellation": true,
          "throughput": {
            "p50": 151,
            "p75": 89,
            "p90": 53,
            "p95": 38.9,
            "p99": 16.98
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
          "cacheHitRate": 0.7906751791460224,
          "streamCancellation": false,
          "throughput": {
            "p50": 49,
            "p75": 29,
            "p90": 20,
            "p95": 16,
            "p99": 13.6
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
          "cacheHitRate": 0.48008060819977205,
          "streamCancellation": true,
          "throughput": {
            "p50": 164,
            "p75": 98,
            "p90": 36,
            "p95": 24,
            "p99": 17.03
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
          "cacheHitRate": 0.7901506523321018,
          "streamCancellation": true,
          "throughput": {
            "p50": 195,
            "p75": 146,
            "p90": 107,
            "p95": 77.55,
            "p99": 29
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
          "cacheHitRate": 0.5757472782653744,
          "streamCancellation": false,
          "throughput": {
            "p50": 49,
            "p75": 30,
            "p90": 21,
            "p95": 16.6,
            "p99": 11.32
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
          "cacheHitRate": 0.7680874211674982,
          "streamCancellation": true,
          "throughput": {
            "p50": 42,
            "p75": 24,
            "p90": 16.3,
            "p95": 11,
            "p99": 8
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
          "cacheHitRate": 0.5510789472224309,
          "streamCancellation": true,
          "throughput": {
            "p50": 125,
            "p75": 82,
            "p90": 37,
            "p95": 26,
            "p99": 17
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
          "cacheHitRate": 0.9234457155276946,
          "streamCancellation": true,
          "throughput": {
            "p50": 219,
            "p75": 148,
            "p90": 116,
            "p95": 99,
            "p99": 57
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
          "cacheHitRate": 0.8697549472449447,
          "streamCancellation": true,
          "throughput": {
            "p50": 115,
            "p75": 58,
            "p90": 32,
            "p95": 23,
            "p99": 14.56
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
          "cacheHitRate": 0.8498392153799934,
          "streamCancellation": true,
          "throughput": {
            "p50": 154,
            "p75": 82,
            "p90": 37.8,
            "p95": 21.1,
            "p99": 8.68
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
          "cacheHitRate": 0.9370249905056384,
          "streamCancellation": true,
          "throughput": {
            "p50": 199,
            "p75": 143,
            "p90": 99,
            "p95": 71,
            "p99": 39.91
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
          "cacheHitRate": 0.956511118732378,
          "streamCancellation": true,
          "throughput": {
            "p50": 155,
            "p75": 98,
            "p90": 62,
            "p95": 53,
            "p99": 37.73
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
          "cacheHitRate": 0.8535291930405056,
          "streamCancellation": true,
          "throughput": {
            "p50": 134,
            "p75": 71,
            "p90": 38,
            "p95": 29,
            "p99": 18.39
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
          "cacheHitRate": 0.942705257632047,
          "streamCancellation": true,
          "throughput": {
            "p50": 219,
            "p75": 154,
            "p90": 102.1,
            "p95": 86,
            "p99": 57.91
          }
        }
      ]
    },
    {
      "id": "tencent/hy4-flash",
      "name": "Hy4 flash",
      "rank": 4,
      "volume": "7.66T",
      "endpoints": [
        {
          "provider": "Fireworks",
          "tag": "fireworks/spot",
          "tier": null,
          "rates": [
            0.035,
            0.0015,
            0.1405
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "2b68ff72-a5cb-490f-b412-d3cc290e0251",
          "cacheHitRate": 0.9352258358538356,
          "streamCancellation": true,
          "throughput": {
            "p50": 136,
            "p75": 108,
            "p90": 81,
            "p95": 65,
            "p99": 35
          }
        },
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
          "cacheHitRate": 0.8176439590914797,
          "streamCancellation": false,
          "throughput": {
            "p50": 41,
            "p75": 34,
            "p90": 25,
            "p95": 19,
            "p99": 11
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
          "cacheHitRate": 0.9549038458349712,
          "streamCancellation": true,
          "throughput": {
            "p50": 106,
            "p75": 70,
            "p90": 46,
            "p95": 36,
            "p99": 21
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
          "cacheHitRate": 0.5988976579403206,
          "streamCancellation": true,
          "throughput": {
            "p50": 66,
            "p75": 55,
            "p90": 44,
            "p95": 37,
            "p99": 27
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
          "cacheHitRate": 0.9329058113711312,
          "streamCancellation": false,
          "throughput": {
            "p50": 66,
            "p75": 35,
            "p90": 21,
            "p95": 16,
            "p99": 9
          }
        }
      ]
    },
    {
      "id": "moonshotai/kimi-k3.1-pro",
      "name": "Kimi K3.1 Pro",
      "rank": 5,
      "volume": "6.72T",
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
          "cacheHitRate": 0.9147901303648156,
          "streamCancellation": true,
          "throughput": {
            "p50": 56,
            "p75": 45,
            "p90": 35,
            "p95": 30,
            "p99": 18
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
          "cacheHitRate": 0.9016868389246818,
          "streamCancellation": true,
          "throughput": {
            "p50": 59,
            "p75": 51,
            "p90": 43.1,
            "p95": 37,
            "p99": 22
          }
        },
        {
          "provider": "Fireworks",
          "tag": "fireworks/spot",
          "tier": null,
          "rates": [
            1,
            0.1,
            5
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "8e01fcc9-c58a-4ea4-a2cc-9b3bc68ecc4f",
          "cacheHitRate": 0.8379953313384074,
          "streamCancellation": true,
          "throughput": {
            "p50": 47,
            "p75": 38,
            "p90": 30,
            "p95": 25,
            "p99": 17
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
          "cacheHitRate": 0.9216378281554426,
          "streamCancellation": true,
          "throughput": {
            "p50": 62,
            "p75": 40,
            "p90": 30,
            "p95": 25,
            "p99": 17.36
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
          "cacheHitRate": 0.9227356343164392,
          "streamCancellation": true,
          "throughput": {
            "p50": 59,
            "p75": 38,
            "p90": 23,
            "p95": 16,
            "p99": 6
          }
        },
        {
          "provider": "Fireworks",
          "tag": "fireworks/us/spot",
          "tier": null,
          "rates": [
            1.25,
            0.125,
            6.25
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "277e4e9d-ed22-4ffd-89e9-7c5661dd8175",
          "cacheHitRate": 0.8854487830525423,
          "streamCancellation": true,
          "throughput": {
            "p50": 42,
            "p75": 35,
            "p90": 28,
            "p95": 23,
            "p99": 14.91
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
          "cacheHitRate": 0.8987926834530827,
          "streamCancellation": true,
          "throughput": {
            "p50": 46,
            "p75": 39,
            "p90": 30,
            "p95": 24,
            "p99": 14
          }
        },
        {
          "provider": "Nex AGI",
          "tag": "nex-agi/mxfp4",
          "tier": null,
          "rates": [
            1.4,
            0.14,
            7
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "logs",
          "endpointId": "22a5f649-fc8e-4e41-87cb-9fb43c637eef",
          "cacheHitRate": 0.967134143869489,
          "streamCancellation": false,
          "throughput": {
            "p50": 46,
            "p75": 39,
            "p90": 29,
            "p95": 22.6,
            "p99": 15.56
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
          "privacy": "private",
          "endpointId": "2cb99d93-8f72-47e1-8d8e-6fc3e43ff529",
          "cacheHitRate": 0.8932442278358587,
          "streamCancellation": false,
          "throughput": {
            "p50": 44,
            "p75": 33,
            "p90": 23,
            "p95": 17,
            "p99": 11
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
          "privacy": "logs",
          "endpointId": "1160e104-612a-4807-9219-81401c7c5ae0",
          "cacheHitRate": 0.1251921196031857,
          "streamCancellation": true,
          "throughput": {
            "p50": 17,
            "p75": 14,
            "p90": 12,
            "p95": 11,
            "p99": 6.81
          }
        },
        {
          "provider": "Doubleword",
          "tag": "doubleword/mxfp4",
          "tier": null,
          "rates": [
            1.8,
            0.19998,
            9
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "5887e06d-10f1-424b-b440-496442340075",
          "cacheHitRate": 0.9240174235018279,
          "streamCancellation": false,
          "throughput": {
            "p50": 115,
            "p75": 75,
            "p90": 55,
            "p95": 44,
            "p99": 29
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
          "cacheHitRate": 0.9282255451405144,
          "streamCancellation": true,
          "throughput": {
            "p50": 62,
            "p75": 54,
            "p90": 46,
            "p95": 40,
            "p99": 23.91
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
          "cacheHitRate": 0.9179637722900705,
          "streamCancellation": true,
          "throughput": {
            "p50": 52,
            "p75": 42,
            "p90": 31,
            "p95": 24,
            "p99": 12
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
          "cacheHitRate": 0.9462981431386875,
          "streamCancellation": true,
          "throughput": {
            "p50": 53,
            "p75": 43,
            "p90": 33,
            "p95": 25.55,
            "p99": 13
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
          "cacheHitRate": 0.8713195826198346,
          "streamCancellation": true,
          "throughput": {
            "p50": 23,
            "p75": 15,
            "p90": 10,
            "p95": 7,
            "p99": 3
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
          "cacheHitRate": 0.8917573484408491,
          "streamCancellation": true,
          "throughput": {
            "p50": 64,
            "p75": 53,
            "p90": 39,
            "p95": 31,
            "p99": 17.91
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
          "cacheHitRate": 0.8578784179091254,
          "streamCancellation": true,
          "throughput": {
            "p50": 48,
            "p75": 33,
            "p90": 26,
            "p95": 21,
            "p99": 7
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
          "cacheHitRate": 0.8311473910895988,
          "streamCancellation": true,
          "throughput": {
            "p50": 55,
            "p75": 45,
            "p90": 36,
            "p95": 29.75,
            "p99": 20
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
          "cacheHitRate": 0.8688737297148509,
          "streamCancellation": false,
          "throughput": {
            "p50": 77,
            "p75": 41,
            "p90": 22,
            "p95": 15,
            "p99": 8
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
          "cacheHitRate": 0.8905554145022424,
          "streamCancellation": false,
          "throughput": {
            "p50": 74,
            "p75": 57,
            "p90": 40.2,
            "p95": 22,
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
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "2327dc5f-daf6-4106-b4bd-0633037f93c7",
          "cacheHitRate": 0.9050164369640914,
          "streamCancellation": true,
          "throughput": {
            "p50": 48,
            "p75": 41,
            "p90": 35,
            "p95": 31,
            "p99": 21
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
          "endpointId": "ebc840ab-8c6a-4b8f-96cd-82b3fb2694c9",
          "cacheHitRate": 0.7982675574354879,
          "streamCancellation": false,
          "throughput": {
            "p50": 84,
            "p75": 65,
            "p90": 44,
            "p95": 31,
            "p99": 13.64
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
          "cacheHitRate": 0.8993167030762471,
          "streamCancellation": true,
          "throughput": {
            "p50": 44,
            "p75": 34,
            "p90": 26,
            "p95": 21,
            "p99": 12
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
          "cacheHitRate": 0.90483725832386,
          "streamCancellation": true,
          "throughput": {
            "p50": 46,
            "p75": 30,
            "p90": 18,
            "p95": 14,
            "p99": 8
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
          "cacheHitRate": 0.9179961005333049,
          "streamCancellation": true,
          "throughput": {
            "p50": 105,
            "p75": 74,
            "p90": 55,
            "p95": 47,
            "p99": 31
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
          "cacheHitRate": 0.9095605952927454,
          "streamCancellation": true,
          "throughput": {
            "p50": 34,
            "p75": 25,
            "p90": 16,
            "p95": 13,
            "p99": 8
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
          "cacheHitRate": 0.968370459593263,
          "streamCancellation": true,
          "throughput": {
            "p50": 26,
            "p75": 21,
            "p90": 18,
            "p95": 15,
            "p99": 11
          }
        },
        {
          "provider": "Particle AI",
          "tag": "particle-ai/mxfp4",
          "tier": null,
          "rates": [
            2.28,
            0.23,
            11.39
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "e22f144a-bc42-4bd9-a90d-98048c552b2b",
          "cacheHitRate": 0.9268279771811005,
          "streamCancellation": true,
          "throughput": {
            "p50": 53,
            "p75": 47,
            "p90": 42,
            "p95": 38,
            "p99": 29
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
          "cacheHitRate": 0.9348221436972393,
          "streamCancellation": false,
          "throughput": {
            "p50": 32,
            "p75": 26,
            "p90": 19,
            "p95": 15,
            "p99": 7.25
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
          "cacheHitRate": 0.912167047724457,
          "streamCancellation": true,
          "throughput": {
            "p50": 43,
            "p75": 36,
            "p90": 30,
            "p95": 25,
            "p99": 17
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
          "cacheHitRate": 0.9540203999649275,
          "streamCancellation": true,
          "throughput": {
            "p50": 76,
            "p75": 62,
            "p90": 49,
            "p95": 39,
            "p99": 19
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
          "cacheHitRate": 0.9674835042729409,
          "streamCancellation": true,
          "throughput": {
            "p50": 74,
            "p75": 61,
            "p90": 47,
            "p95": 38,
            "p99": 20
          }
        },
        {
          "provider": "Particle AI",
          "tag": "particle-ai/mxfp4/fast",
          "tier": "priority",
          "rates": [
            2.9,
            0.29,
            14.5
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "aac3e2a5-7624-4690-8406-fa243f2a774c",
          "cacheHitRate": 0.9374225118476439,
          "streamCancellation": true,
          "throughput": {
            "p50": 95,
            "p75": 82,
            "p90": 70,
            "p95": 62,
            "p99": 39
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
          "cacheHitRate": 0.8835708775597276,
          "streamCancellation": false,
          "throughput": {
            "p50": 107,
            "p75": 39,
            "p90": 22,
            "p95": 17.4,
            "p99": 14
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
          "cacheHitRate": 0.9369501156559471,
          "streamCancellation": true,
          "throughput": {
            "p50": 90,
            "p75": 60.75,
            "p90": 45.5,
            "p95": 36,
            "p99": 26.85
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
          "status": -2,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "5e042a92-6830-4507-84a4-9e1c6f113b90",
          "cacheHitRate": 0.9288873388544499,
          "streamCancellation": false,
          "throughput": {
            "p50": 58,
            "p75": 39,
            "p90": 25,
            "p95": 20,
            "p99": 7.62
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
          "cacheHitRate": 0.9875785370388481,
          "streamCancellation": false,
          "throughput": {
            "p50": 52,
            "p75": 38,
            "p90": 24,
            "p95": 18.8,
            "p99": 13.52
          }
        }
      ]
    },
    {
      "id": "nvidia/nemotron-3-ultra-550b-a55b:free",
      "name": "Nemotron 3 Ultra (free)",
      "rank": 6,
      "volume": "4.47T",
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
          "cacheHitRate": 0.8698044051804181,
          "streamCancellation": true,
          "throughput": {
            "p50": 36,
            "p75": 27,
            "p90": 20,
            "p95": 15,
            "p99": 7
          }
        }
      ]
    },
    {
      "id": "minimax/minimax-m3.1-flash",
      "name": "MiniMax M3.1 Flash",
      "rank": 7,
      "volume": "4.35T",
      "endpoints": [
        {
          "provider": "Venice",
          "tag": "venice",
          "tier": null,
          "rates": [
            0.13125,
            0.013125,
            0.525
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "1ff00035-a428-4bae-94b0-ed47a6cd0105",
          "cacheHitRate": 0.9275777978866726,
          "streamCancellation": true,
          "throughput": {
            "p50": 232,
            "p75": 136,
            "p90": 83,
            "p95": 60,
            "p99": 29.97
          }
        },
        {
          "provider": "ModelRun",
          "tag": "modelrun/fp4",
          "tier": null,
          "rates": [
            0.135,
            0.0135,
            0.54
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "c23050de-e072-4c61-81a5-df71513dd477",
          "cacheHitRate": 0.4716950932260895,
          "streamCancellation": true,
          "throughput": {
            "p50": 102,
            "p75": 88,
            "p90": 75,
            "p95": 63,
            "p99": 44
          }
        },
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
          "cacheHitRate": 0.809784888501194,
          "streamCancellation": false,
          "throughput": {
            "p50": 128,
            "p75": 95,
            "p90": 72,
            "p95": 47,
            "p99": 10
          }
        },
        {
          "provider": "Doubleword",
          "tag": "doubleword/nvfp4",
          "tier": null,
          "rates": [
            0.14,
            0.014,
            0.58
          ],
          "status": 0,
          "quantization": "nvfp4",
          "privacy": "private",
          "endpointId": "91436691-a227-435b-8af4-2d1484cf7952",
          "cacheHitRate": 0.6002138177836798,
          "streamCancellation": false,
          "throughput": {
            "p50": 145,
            "p75": 130,
            "p90": 110.4,
            "p95": 96,
            "p99": 49.72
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
          "cacheHitRate": 0.7279451519190767,
          "streamCancellation": true,
          "throughput": {
            "p50": 119,
            "p75": 101,
            "p90": 81,
            "p95": 70,
            "p99": 45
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
          "cacheHitRate": 0.452090341182124,
          "streamCancellation": true,
          "throughput": {
            "p50": 54.5,
            "p75": 42.5,
            "p90": 34.7,
            "p95": 26.9,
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
          "endpointId": "365202e3-301c-4dfc-9301-53f5f68829d0",
          "cacheHitRate": 0.5285954630111772,
          "streamCancellation": true,
          "throughput": {
            "p50": 87,
            "p75": 66,
            "p90": 52,
            "p95": 46,
            "p99": 33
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
          "cacheHitRate": 0.4070885930617921,
          "streamCancellation": false,
          "throughput": {
            "p50": 62.5,
            "p75": 42,
            "p90": 27,
            "p95": 21,
            "p99": 13.75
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
          "cacheHitRate": 0.16882503262178633,
          "streamCancellation": false,
          "throughput": {
            "p50": 117,
            "p75": 81,
            "p90": 52,
            "p95": 40,
            "p99": 20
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
          "cacheHitRate": 0.887726305637947,
          "streamCancellation": true,
          "throughput": {
            "p50": 101,
            "p75": 71,
            "p90": 49,
            "p95": 40,
            "p99": 26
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
          "cacheHitRate": 0.9377993977660574,
          "streamCancellation": true,
          "throughput": {
            "p50": 60.5,
            "p75": 48.75,
            "p90": 37.3,
            "p95": 27.45,
            "p99": 8.92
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
          "cacheHitRate": 0.8018380641585843,
          "streamCancellation": true,
          "throughput": {
            "p50": 110,
            "p75": 75,
            "p90": 47,
            "p95": 32,
            "p99": 12.91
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
          "cacheHitRate": 0.927722950164724,
          "streamCancellation": false,
          "throughput": {
            "p50": 93,
            "p75": 64,
            "p90": 42,
            "p95": 31,
            "p99": 18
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
        }
      ]
    },
    {
      "id": "amazon/ergo-1.0",
      "name": "Amazon Ergo",
      "rank": 8,
      "volume": "3.47T",
      "endpoints": [
        {
          "provider": "Chutes",
          "tag": "chutes/mxfp4",
          "tier": null,
          "rates": [
            0.765,
            0.0294525,
            2.385
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "logs",
          "endpointId": "23e6388d-8b09-4c96-b498-e12ff71f2fc2",
          "cacheHitRate": 0.635716879170771,
          "streamCancellation": true,
          "throughput": {
            "p50": 75,
            "p75": 48,
            "p90": 28.6,
            "p95": 19,
            "p99": 4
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
          "cacheHitRate": 0.9650563202401691,
          "streamCancellation": true,
          "throughput": {
            "p50": 70,
            "p75": 54,
            "p90": 36,
            "p95": 25.55,
            "p99": 6.91
          }
        },
        {
          "provider": "Doubleword",
          "tag": "doubleword/mxfp4",
          "tier": null,
          "rates": [
            0.9,
            0.027,
            2.7
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "f5314755-f67d-447c-ade6-9f36e767f6e5",
          "cacheHitRate": 0.954033873765804,
          "streamCancellation": false,
          "throughput": {
            "p50": 99,
            "p75": 81,
            "p90": 59,
            "p95": 42,
            "p99": 18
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
          "cacheHitRate": 0.9458126426568936,
          "streamCancellation": true,
          "throughput": {
            "p50": 71,
            "p75": 47,
            "p90": 16,
            "p95": 8,
            "p99": 1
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
          "cacheHitRate": 0.9613883071880956,
          "streamCancellation": true,
          "throughput": {
            "p50": 73,
            "p75": 49,
            "p90": 22,
            "p95": 8.7,
            "p99": 1
          }
        },
        {
          "provider": "Io Net",
          "tag": "io-net/fp4",
          "tier": null,
          "rates": [
            0.9,
            0.045,
            2.7
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "a9ce8961-905b-44db-a130-7868924ea273",
          "cacheHitRate": 0.9873877582935607,
          "streamCancellation": true,
          "throughput": {
            "p50": 56,
            "p75": 49,
            "p90": 42,
            "p95": 37,
            "p99": 27.21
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
          "cacheHitRate": 0.9767128135317222,
          "streamCancellation": true,
          "throughput": {
            "p50": 77,
            "p75": 62,
            "p90": 43,
            "p95": 31,
            "p99": 15
          }
        },
        {
          "provider": "PrimaLabs",
          "tag": "primalabs/mxfp4",
          "tier": null,
          "rates": [
            1,
            0.03,
            3
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "136196d3-cb8d-49d3-b91b-2e8e4a2dcbfe",
          "cacheHitRate": 0.9266296723133676,
          "streamCancellation": false,
          "throughput": {
            "p50": 135,
            "p75": 106,
            "p90": 71,
            "p95": 45,
            "p99": 2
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
          "privacy": "logs",
          "endpointId": "25d74339-6f7d-49ad-a076-5bb23a52607a",
          "cacheHitRate": 0.9353238794931334,
          "streamCancellation": true,
          "throughput": {
            "p50": 122,
            "p75": 92,
            "p90": 67,
            "p95": 47.8,
            "p99": 12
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
          "cacheHitRate": 0.8651198285020117,
          "streamCancellation": false,
          "throughput": {
            "p50": 51,
            "p75": 30,
            "p90": 18,
            "p95": 12,
            "p99": 4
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
          "cacheHitRate": 0.9131950973961416,
          "streamCancellation": true,
          "throughput": {
            "p50": 33,
            "p75": 21,
            "p90": 14,
            "p95": 10,
            "p99": 5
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
          "cacheHitRate": 0.13611455269848452,
          "streamCancellation": true,
          "throughput": {
            "p50": 100.5,
            "p75": 71,
            "p90": 50,
            "p95": 40,
            "p99": 22.93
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
          "cacheHitRate": 0.9729460174507605,
          "streamCancellation": true,
          "throughput": {
            "p50": 47,
            "p75": 28,
            "p90": 23,
            "p95": 21,
            "p99": 17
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
          "cacheHitRate": 0.9832514859403187,
          "streamCancellation": false,
          "throughput": {
            "p50": 163,
            "p75": 93,
            "p90": 49,
            "p95": 33,
            "p99": 17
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
          "cacheHitRate": 0.9839919085580965,
          "streamCancellation": false,
          "throughput": {
            "p50": 156,
            "p75": 97,
            "p90": 53,
            "p95": 34,
            "p99": 16
          }
        }
      ]
    },
    {
      "id": "z-ai/glm-5.3",
      "name": "GLM 5.3",
      "rank": 9,
      "volume": "3.25T",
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
          "cacheHitRate": 0.7561445583568599,
          "streamCancellation": true,
          "throughput": {
            "p50": 52,
            "p75": 41,
            "p90": 30,
            "p95": 22,
            "p99": 10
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
          "cacheHitRate": 0.7610429284573146,
          "streamCancellation": true,
          "throughput": {
            "p50": 47,
            "p75": 39,
            "p90": 32,
            "p95": 28,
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
          "endpointId": "fdba52ce-2d94-467b-91c6-a331910f8c27",
          "cacheHitRate": 0.7594562799011927,
          "streamCancellation": true,
          "throughput": {
            "p50": 46,
            "p75": 38,
            "p90": 28,
            "p95": 20,
            "p99": 11.54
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
          "privacy": "logs",
          "endpointId": "21452c02-0c70-4fcc-8e93-73f1eeab8f52",
          "cacheHitRate": 0.8995080221935365,
          "streamCancellation": true,
          "throughput": {
            "p50": 84.5,
            "p75": 54.75,
            "p90": 37.1,
            "p95": 33.55,
            "p99": 27.93
          }
        },
        {
          "provider": "InferenceNet",
          "tag": "inference-net/us",
          "tier": null,
          "rates": [
            0.32,
            0.064,
            3.78
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "1061ce74-29d3-48aa-9023-6cd65a1f4fef",
          "cacheHitRate": 0.908345136165273,
          "streamCancellation": true,
          "throughput": {
            "p50": 82,
            "p75": 64,
            "p90": 49,
            "p95": 38,
            "p99": 17
          }
        },
        {
          "provider": "InferenceNet",
          "tag": "inference-net/fp4",
          "tier": null,
          "rates": [
            0.32,
            0.064,
            3.78
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "11786268-f727-4553-928a-5b0d8033b513",
          "cacheHitRate": 0.9000554993692066,
          "streamCancellation": true,
          "throughput": {
            "p50": 76,
            "p75": 62,
            "p90": 49,
            "p95": 40,
            "p99": 18
          }
        },
        {
          "provider": "Fireworks",
          "tag": "fireworks/spot/flex",
          "tier": "flex",
          "rates": [
            0.35,
            0.065,
            1.1
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "6b46a471-7fb8-43f2-a108-67e55932a737",
          "cacheHitRate": 0.7931996992436414,
          "streamCancellation": true,
          "throughput": {
            "p50": 106.5,
            "p75": 82,
            "p90": 45.1,
            "p95": 41.15,
            "p99": 28.61
          }
        },
        {
          "provider": "Doubleword",
          "tag": "doubleword/nvfp4",
          "tier": null,
          "rates": [
            0.45,
            0.0675,
            1.75
          ],
          "status": 0,
          "quantization": "nvfp4",
          "privacy": "private",
          "endpointId": "8e3f9342-ac3d-4b19-91d5-054c580ee622",
          "cacheHitRate": 0.34785665671861177,
          "streamCancellation": false,
          "throughput": {
            "p50": 60,
            "p75": 49,
            "p90": 37,
            "p95": 28,
            "p99": 19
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
          "cacheHitRate": 0.9532638716791115,
          "streamCancellation": true,
          "throughput": {
            "p50": 66,
            "p75": 43,
            "p90": 22,
            "p95": 13.3,
            "p99": 6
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
          "cacheHitRate": 0.863582737919928,
          "streamCancellation": false,
          "throughput": {
            "p50": 58,
            "p75": 48,
            "p90": 42,
            "p95": 39,
            "p99": 31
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
          "cacheHitRate": 0.8926859212188404,
          "streamCancellation": true,
          "throughput": {
            "p50": 99,
            "p75": 82,
            "p90": 65,
            "p95": 53,
            "p99": 28.91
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
          "cacheHitRate": 0.8947151616872705,
          "streamCancellation": true,
          "throughput": {
            "p50": 60,
            "p75": 45,
            "p90": 33,
            "p95": 23,
            "p99": 14
          }
        },
        {
          "provider": "Decart",
          "tag": "decart/fp4",
          "tier": null,
          "rates": [
            0.56,
            0.1,
            1.78
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "4d67d501-6f88-4519-b572-320d1e451f9d",
          "cacheHitRate": 0.9446133731628873,
          "streamCancellation": false,
          "throughput": {
            "p50": 102,
            "p75": 83,
            "p90": 67,
            "p95": 57,
            "p99": 35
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
          "cacheHitRate": 0.8144094295834476,
          "streamCancellation": true,
          "throughput": {
            "p50": 56,
            "p75": 43,
            "p90": 24,
            "p95": 16,
            "p99": 6.8
          }
        },
        {
          "provider": "ModelRun",
          "tag": "modelrun/fp4",
          "tier": null,
          "rates": [
            0.6,
            0.1,
            1.8
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "ad891376-6279-4fcd-8ffe-e1407c9fdadc",
          "cacheHitRate": 0.8774529802988774,
          "streamCancellation": true,
          "throughput": {
            "p50": 98,
            "p75": 72,
            "p90": 51,
            "p95": 41,
            "p99": 21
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
          "cacheHitRate": 0.8795103226555162,
          "streamCancellation": false,
          "throughput": {
            "p50": 96,
            "p75": 83,
            "p90": 75,
            "p95": 71,
            "p99": 56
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
          "cacheHitRate": 0.7290461283821232,
          "streamCancellation": false,
          "throughput": {
            "p50": 50,
            "p75": 46,
            "p90": 40,
            "p95": 34.75,
            "p99": 26.15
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
          "cacheHitRate": 0.9067515994894023,
          "streamCancellation": true,
          "throughput": {
            "p50": 128,
            "p75": 99,
            "p90": 68.2,
            "p95": 53,
            "p99": 24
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
          "cacheHitRate": 0.8906065907854679,
          "streamCancellation": true,
          "throughput": {
            "p50": 63,
            "p75": 50,
            "p90": 43,
            "p95": 37,
            "p99": 19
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
          "cacheHitRate": 0.9172726679827345,
          "streamCancellation": true,
          "throughput": {
            "p50": 100,
            "p75": 80,
            "p90": 67,
            "p95": 61,
            "p99": 41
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
          "cacheHitRate": 0.8919015977701378,
          "streamCancellation": true,
          "throughput": {
            "p50": 42,
            "p75": 33,
            "p90": 25,
            "p95": 21.6,
            "p99": 13.72
          }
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
          "cacheHitRate": 0.5861336532812572,
          "streamCancellation": true,
          "throughput": {
            "p50": 78,
            "p75": 64,
            "p90": 55,
            "p95": 49,
            "p99": 32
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
          "cacheHitRate": 0.8477706297358981,
          "streamCancellation": true,
          "throughput": {
            "p50": 89,
            "p75": 73,
            "p90": 61,
            "p95": 53,
            "p99": 35
          }
        },
        {
          "provider": "Makora",
          "tag": "makora/fp4",
          "tier": null,
          "rates": [
            1,
            0.26,
            1.8
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "f8fc284a-08a0-491d-8718-52afb19007aa",
          "cacheHitRate": 0.6416488042091328,
          "streamCancellation": true,
          "throughput": {
            "p50": 74,
            "p75": 60,
            "p90": 47,
            "p95": 38,
            "p99": 17.31
          }
        },
        {
          "provider": "Inceptron",
          "tag": "inceptron/fp4",
          "tier": null,
          "rates": [
            1,
            0.0903,
            2.6
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "fcd269ed-cf26-4492-a7de-57bb66d6b3ea",
          "cacheHitRate": 0.9481501720104224,
          "streamCancellation": false,
          "throughput": {
            "p50": 109,
            "p75": 73,
            "p90": 46,
            "p95": 31,
            "p99": 11
          }
        },
        {
          "provider": "Fireworks",
          "tag": "fireworks/us/spot",
          "tier": null,
          "rates": [
            1.05,
            0.195,
            3.3
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "9d8c9267-a64b-464d-8ceb-67875739fc6e",
          "cacheHitRate": 0.7147800339628826,
          "streamCancellation": true,
          "throughput": {
            "p50": 84,
            "p75": 76,
            "p90": 68,
            "p95": 62,
            "p99": 20.28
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
          "cacheHitRate": 0.3893567806230635,
          "streamCancellation": true,
          "throughput": {
            "p50": 42,
            "p75": 32,
            "p90": 24,
            "p95": 19,
            "p99": 9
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
          "endpointId": "726a4847-fff4-47e6-926d-f0ad8c970f9c",
          "cacheHitRate": 0.930910048241514,
          "streamCancellation": false,
          "throughput": {
            "p50": 44,
            "p75": 34,
            "p90": 26,
            "p95": 21,
            "p99": 9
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
          "cacheHitRate": 0.8152655884896322,
          "streamCancellation": true,
          "throughput": {
            "p50": 59,
            "p75": 51,
            "p90": 40,
            "p95": 30,
            "p99": 20.98
          }
        },
        {
          "provider": "Together",
          "tag": "together",
          "tier": null,
          "rates": [
            1.26,
            0.234,
            3.96
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "647ef611-8c3c-4ceb-80e3-1ced53f97444",
          "cacheHitRate": 0.872316772600177,
          "streamCancellation": true,
          "throughput": {
            "p50": 115,
            "p75": 80,
            "p90": 67,
            "p95": 61,
            "p99": 47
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
          "cacheHitRate": 0.6750328141185036,
          "streamCancellation": true,
          "throughput": {
            "p50": 103,
            "p75": 89,
            "p90": 75,
            "p95": 63,
            "p99": 42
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
          "cacheHitRate": 0.7190837388089718,
          "streamCancellation": true,
          "throughput": {
            "p50": 69,
            "p75": 41.5,
            "p90": 29.6,
            "p95": 24.3,
            "p99": 19.3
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
          "cacheHitRate": 0.2356108591301588,
          "streamCancellation": false,
          "throughput": {
            "p50": 56,
            "p75": 47,
            "p90": 40,
            "p95": 30,
            "p99": 13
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
          "endpointId": "0efcf3da-b4cd-4f92-9ab9-e1fe3d666108",
          "cacheHitRate": 0.7276082040764709,
          "streamCancellation": false,
          "throughput": {
            "p50": 91,
            "p75": 65,
            "p90": 42.7,
            "p95": 31,
            "p99": 20.54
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
          "cacheHitRate": 0.8799204333997607,
          "streamCancellation": true,
          "throughput": {
            "p50": 111,
            "p75": 88,
            "p90": 56,
            "p95": 44,
            "p99": 30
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
          "cacheHitRate": 0.5937696309816756,
          "streamCancellation": false,
          "throughput": {
            "p50": 105.5,
            "p75": 84,
            "p90": 70,
            "p95": 64,
            "p99": 50.31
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
          "cacheHitRate": 0.8970918830988275,
          "streamCancellation": true,
          "throughput": {
            "p50": 132,
            "p75": 92,
            "p90": 66,
            "p95": 56,
            "p99": 36.09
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
          "cacheHitRate": 0.8737599686300427,
          "streamCancellation": true,
          "throughput": {
            "p50": 99,
            "p75": 79,
            "p90": 62,
            "p95": 54,
            "p99": 33.25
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
          "cacheHitRate": 0.13390494234455466,
          "streamCancellation": true,
          "throughput": {
            "p50": 88,
            "p75": 70.5,
            "p90": 53,
            "p95": 44,
            "p99": 31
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
          "cacheHitRate": 0.9184684678030984,
          "streamCancellation": true,
          "throughput": {
            "p50": 56,
            "p75": 47,
            "p90": 38.9,
            "p95": 27.45,
            "p99": 10.69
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
          "cacheHitRate": 0.8853392851463826,
          "streamCancellation": true,
          "throughput": {
            "p50": 64,
            "p75": 41,
            "p90": 30,
            "p95": 23.55,
            "p99": 15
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
          "cacheHitRate": 0.8840245999717534,
          "streamCancellation": false,
          "throughput": {
            "p50": 81,
            "p75": 42,
            "p90": 9,
            "p95": 4.9,
            "p99": 1
          }
        },
        {
          "provider": "Together",
          "tag": "together/us",
          "tier": null,
          "rates": [
            1.575,
            0.2925,
            4.95
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "75de0972-1f60-4b1c-b2f3-5d18113ed54d",
          "cacheHitRate": 0.9208969954723996,
          "streamCancellation": true,
          "throughput": {
            "p50": 79,
            "p75": 69,
            "p90": 62.2,
            "p95": 57,
            "p99": 34.48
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
          "cacheHitRate": 0.9795511680428395,
          "streamCancellation": false,
          "throughput": {
            "p50": 78,
            "p75": 47,
            "p90": 28,
            "p95": 22,
            "p99": 10.75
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
          "cacheHitRate": 0.990241919435426,
          "streamCancellation": false,
          "throughput": {
            "p50": 91,
            "p75": 39,
            "p90": 29.8,
            "p95": 25,
            "p99": 23.16
          }
        },
        {
          "provider": "Doubleword",
          "tag": "doubleword/fast",
          "tier": "priority",
          "rates": [
            2.1,
            0.21,
            6.6
          ],
          "status": 0,
          "quantization": "nvfp4",
          "privacy": "private",
          "endpointId": "42548cbb-79ca-4cd3-99f0-517d7e93853b",
          "cacheHitRate": 0.9825054098869942,
          "streamCancellation": false,
          "throughput": {
            "p50": 92,
            "p75": 67,
            "p90": 45,
            "p95": 36.25,
            "p99": 31.45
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
          "cacheHitRate": 0.9514928745138567,
          "streamCancellation": true,
          "throughput": {
            "p50": 106.5,
            "p75": 63,
            "p90": 39,
            "p95": 30,
            "p99": 10.41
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
          "cacheHitRate": 0.9669552633288799,
          "streamCancellation": true,
          "throughput": {
            "p50": 106,
            "p75": 71,
            "p90": 50.3,
            "p95": 33.45,
            "p99": 14.43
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
          "cacheHitRate": 0.8142901168889504,
          "streamCancellation": true,
          "throughput": {
            "p50": 305,
            "p75": 198,
            "p90": 121.5,
            "p95": 84.25,
            "p99": 38.25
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
          "cacheHitRate": 0.7916025954885755,
          "streamCancellation": true,
          "throughput": {
            "p50": 186,
            "p75": 152,
            "p90": 127,
            "p95": 112,
            "p99": 62.42
          }
        }
      ]
    },
    {
      "id": "nvidia/nemotron-3.5-super-vl:free",
      "name": "Nemotron 3.5 Super VL (free)",
      "rank": 10,
      "volume": "2.88T",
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
          "cacheHitRate": 0.8413193807670563,
          "streamCancellation": true,
          "throughput": {
            "p50": 73,
            "p75": 52,
            "p90": 32,
            "p95": 21,
            "p99": 8
          }
        }
      ]
    },
    {
      "id": "z-ai/glm-5.4",
      "name": "GLM 5.4",
      "rank": 11,
      "volume": "2.28T",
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
          "cacheHitRate": 0.9245970846389513,
          "streamCancellation": false,
          "throughput": {
            "p50": 168,
            "p75": 132,
            "p90": 98,
            "p95": 80,
            "p99": 49
          }
        },
        {
          "provider": "Nebius",
          "tag": "nebius/fp8",
          "tier": null,
          "rates": [
            1.4,
            0.26,
            4.4
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "c309c445-2cb3-4c88-951b-e848cf8d64ec",
          "cacheHitRate": 0.6829282731189342,
          "streamCancellation": false,
          "throughput": {
            "p50": 56,
            "p75": 33,
            "p90": 20,
            "p95": 14,
            "p99": 5.5
          }
        },
        {
          "provider": "Alibaba",
          "tag": "alibaba",
          "tier": null,
          "rates": [
            1.4,
            0.28,
            4.4
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "logs",
          "endpointId": "9df3a97b-2519-44ae-8f78-f2fa9b1ee0c9",
          "cacheHitRate": 0.6087693634897415,
          "streamCancellation": false,
          "throughput": {
            "p50": 39,
            "p75": 29,
            "p90": 17,
            "p95": 9,
            "p99": 3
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
          "cacheHitRate": 0.9566229945008148,
          "streamCancellation": false,
          "throughput": {
            "p50": 196,
            "p75": 134,
            "p90": 86,
            "p95": 57,
            "p99": 14.91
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
          "cacheHitRate": 0.9556003054944453,
          "streamCancellation": true,
          "throughput": {
            "p50": 231,
            "p75": 175,
            "p90": 121,
            "p95": 91.55,
            "p99": 48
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
          "cacheHitRate": 0.9194795311548299,
          "streamCancellation": true,
          "throughput": {
            "p50": 121,
            "p75": 101,
            "p90": 77,
            "p95": 59,
            "p99": 33
          }
        },
        {
          "provider": "Crusoe",
          "tag": "crusoe",
          "tier": null,
          "rates": [
            1.4,
            0.26,
            4.4
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "9a22e9a6-c12a-4ddd-9b78-2ef5201f52b3",
          "cacheHitRate": 0.9596740241266949,
          "streamCancellation": true,
          "throughput": {
            "p50": 101,
            "p75": 81,
            "p90": 60,
            "p95": 41.5,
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
          "cacheHitRate": 0.9097393520856942,
          "streamCancellation": true,
          "throughput": {
            "p50": 128.5,
            "p75": 92,
            "p90": 67.8,
            "p95": 54.85,
            "p99": 29.58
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
          "cacheHitRate": 0.8969612908398982,
          "streamCancellation": true,
          "throughput": {
            "p50": 72,
            "p75": 49,
            "p90": 36,
            "p95": 29,
            "p99": 17
          }
        }
      ]
    },
    {
      "id": "deepseek/deepseek-v4-flash-0731",
      "name": "DeepSeek V4 Flash 0731",
      "rank": 12,
      "volume": "2.26T",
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
          "cacheHitRate": 0.563115565756068,
          "streamCancellation": true,
          "throughput": {
            "p50": 82,
            "p75": 65,
            "p90": 54,
            "p95": 48,
            "p99": 38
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
          "status": -5,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "b8dd64fa-0427-4e72-9a66-3c348e4acc75",
          "cacheHitRate": 0.3320283701521748,
          "streamCancellation": true,
          "throughput": {
            "p50": 132.5,
            "p75": 81.5,
            "p90": 18.1,
            "p95": 7.1,
            "p99": 1.11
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
          "cacheHitRate": 0.5246478058618147,
          "streamCancellation": true,
          "throughput": {
            "p50": 82,
            "p75": 48,
            "p90": 31,
            "p95": 22,
            "p99": 11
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
          "cacheHitRate": 0.7955867890995917,
          "streamCancellation": true,
          "throughput": {
            "p50": 175,
            "p75": 133,
            "p90": 99,
            "p95": 76,
            "p99": 32.91
          }
        },
        {
          "provider": "Doubleword",
          "tag": "doubleword/fp8",
          "tier": null,
          "rates": [
            0.09,
            0.018,
            0.22
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "910ade11-3882-4308-afc5-f199ecb6e026",
          "cacheHitRate": 0.5719414234502376,
          "streamCancellation": false,
          "throughput": {
            "p50": 66,
            "p75": 49,
            "p90": 38,
            "p95": 31.55,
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
          "endpointId": "6adda83c-1b10-42e2-a4af-708cbc1a29f6",
          "cacheHitRate": 0.4314789955247796,
          "streamCancellation": true,
          "throughput": {
            "p50": 62,
            "p75": 41,
            "p90": 31,
            "p95": 25,
            "p99": 16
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
          "cacheHitRate": 0.721921290992101,
          "streamCancellation": true,
          "throughput": {
            "p50": 133,
            "p75": 102,
            "p90": 75,
            "p95": 61,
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
          "endpointId": "4d5286fc-8f37-40c2-a518-e1ae100d45fc",
          "cacheHitRate": 0.28695524951483636,
          "streamCancellation": true,
          "throughput": {
            "p50": 64,
            "p75": 51,
            "p90": 42,
            "p95": 38,
            "p99": 31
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
          "cacheHitRate": 0.6603541618574174,
          "streamCancellation": true,
          "throughput": {
            "p50": 145,
            "p75": 93,
            "p90": 62,
            "p95": 49,
            "p99": 31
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
          "cacheHitRate": 0.730162292796994,
          "streamCancellation": true,
          "throughput": {
            "p50": 130,
            "p75": 77,
            "p90": 53,
            "p95": 42.2,
            "p99": 26.64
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
          "cacheHitRate": 0.7004174052076975,
          "streamCancellation": true,
          "throughput": {
            "p50": 152,
            "p75": 110,
            "p90": 78,
            "p95": 62,
            "p99": 37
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
          "cacheHitRate": 0.7203229460498485,
          "streamCancellation": true,
          "throughput": {
            "p50": 131,
            "p75": 102,
            "p90": 78.1,
            "p95": 65,
            "p99": 42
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
          "cacheHitRate": 0.8115568925989161,
          "streamCancellation": false,
          "throughput": {
            "p50": 88,
            "p75": 48,
            "p90": 38,
            "p95": 27,
            "p99": 17.53
          }
        },
        {
          "provider": "StreamLake",
          "tag": "streamlake/fp8",
          "tier": null,
          "rates": [
            0.132,
            0.0042,
            0.396
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "d880a270-04ff-479c-b312-6246c0f985b0",
          "cacheHitRate": 0.9582130587815602,
          "streamCancellation": true,
          "throughput": {
            "p50": 74,
            "p75": 49,
            "p90": 25,
            "p95": 20,
            "p99": 14
          }
        },
        {
          "provider": "Relace",
          "tag": "relace/fp4",
          "tier": null,
          "rates": [
            0.14,
            0.028,
            0.28
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "57c1bfab-049c-4d6a-ab34-ac1007a6043b",
          "cacheHitRate": 0.6965937977186734,
          "streamCancellation": true,
          "throughput": {
            "p50": 180,
            "p75": 134,
            "p90": 99,
            "p95": 78,
            "p99": 50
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
          "cacheHitRate": 0.4737273481360923,
          "streamCancellation": true,
          "throughput": {
            "p50": 90,
            "p75": 64,
            "p90": 46,
            "p95": 37,
            "p99": 25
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
          "cacheHitRate": 0.6337656224469203,
          "streamCancellation": true,
          "throughput": {
            "p50": 56,
            "p75": 44,
            "p90": 37,
            "p95": 33,
            "p99": 28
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
          "cacheHitRate": 0.9739747635521626,
          "streamCancellation": true,
          "throughput": {
            "p50": 52,
            "p75": 39,
            "p90": 24,
            "p95": 14,
            "p99": 8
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
          "cacheHitRate": 0.7982111124904266,
          "streamCancellation": false,
          "throughput": {
            "p50": 23,
            "p75": 20,
            "p90": 18,
            "p95": 16,
            "p99": 9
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
          "cacheHitRate": 0.9610746497347954,
          "streamCancellation": false,
          "throughput": {
            "p50": 94,
            "p75": 54,
            "p90": 37.2,
            "p95": 27,
            "p99": 18.12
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
          "cacheHitRate": 0.9399377165929729,
          "streamCancellation": false,
          "throughput": {
            "p50": 88,
            "p75": 58,
            "p90": 37,
            "p95": 30,
            "p99": 22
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
      "id": "baidu/ernie-5.5-flash-preview:free",
      "name": "ERNIE-5.5-Flash-Preview (free)",
      "rank": 13,
      "volume": "1.78T",
      "endpoints": []
    },
    {
      "id": "deepseek/deepseek-v4-flash",
      "name": "DeepSeek V4 Flash 0423",
      "rank": 14,
      "volume": "1.68T",
      "endpoints": [
        {
          "provider": "Baidu",
          "tag": "baidu/fp8",
          "tier": null,
          "rates": [
            0.06986,
            0.013972,
            0.13972
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "fa22fe84-7ea9-49b0-a8eb-4d87ede9de31",
          "cacheHitRate": 0.5564369379099922,
          "streamCancellation": true,
          "throughput": {
            "p50": 88,
            "p75": 74,
            "p90": 59,
            "p95": 49,
            "p99": 36
          }
        },
        {
          "provider": "Cohere",
          "tag": "cohere/zdr/fp8",
          "tier": null,
          "rates": [
            0.07,
            0.014,
            0.14
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "bcaeaab6-017d-410f-9fbb-1e48e5667e25",
          "cacheHitRate": 0.6676586727498292,
          "streamCancellation": true,
          "throughput": {
            "p50": 100,
            "p75": 76,
            "p90": 57,
            "p95": 47,
            "p99": 29
          }
        },
        {
          "provider": "StreamLake",
          "tag": "streamlake/fp8",
          "tier": null,
          "rates": [
            0.07,
            0.014,
            0.14
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "13515b01-fed6-4afb-a382-ca3b4d7d7b8b",
          "cacheHitRate": 0.7662781288590658,
          "streamCancellation": true,
          "throughput": {
            "p50": 97,
            "p75": 70,
            "p90": 49,
            "p95": 41,
            "p99": 30
          }
        },
        {
          "provider": "Relace",
          "tag": "relace/fp4",
          "tier": null,
          "rates": [
            0.07,
            0.04,
            0.25
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "f967eede-84b1-45f9-8c98-50f4feb2d8a8",
          "cacheHitRate": 0.8303813111209795,
          "streamCancellation": true,
          "throughput": {
            "p50": 180,
            "p75": 126,
            "p90": 88,
            "p95": 65.55,
            "p99": 15.91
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
          "cacheHitRate": 0.6916396472240126,
          "streamCancellation": true,
          "throughput": {
            "p50": 102,
            "p75": 71,
            "p90": 53,
            "p95": 45,
            "p99": 37.76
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
          "cacheHitRate": 0.6653944958967462,
          "streamCancellation": true,
          "throughput": {
            "p50": 158.5,
            "p75": 118,
            "p90": 91,
            "p95": 76,
            "p99": 51.91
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
          "cacheHitRate": 0.33077619895119004,
          "streamCancellation": false,
          "throughput": {
            "p50": 123,
            "p75": 97,
            "p90": 68,
            "p95": 53,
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
          "endpointId": "6f98ee37-bfe4-4953-94f5-4601905adabc",
          "cacheHitRate": 0.7170656363154432,
          "streamCancellation": true,
          "throughput": {
            "p50": 150,
            "p75": 112,
            "p90": 86,
            "p95": 72.55,
            "p99": 47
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
          "cacheHitRate": 0.5004264647544584,
          "streamCancellation": true,
          "throughput": {
            "p50": 42,
            "p75": 30.5,
            "p90": 23.8,
            "p95": 22,
            "p99": 19.74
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
          "cacheHitRate": 0.5327016557079722,
          "streamCancellation": true,
          "throughput": {
            "p50": 131,
            "p75": 103,
            "p90": 78,
            "p95": 61,
            "p99": 31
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
          "cacheHitRate": 0.6502341584164748,
          "streamCancellation": true,
          "throughput": {
            "p50": 112,
            "p75": 82,
            "p90": 62,
            "p95": 43.6,
            "p99": 26.76
          }
        }
      ]
    },
    {
      "id": "tencent/hy4",
      "name": "Hy4",
      "rank": 15,
      "volume": "1.6T",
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
          "cacheHitRate": 0.9691072836830246,
          "streamCancellation": false,
          "throughput": {
            "p50": 42,
            "p75": 27,
            "p90": 17,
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
          "cacheHitRate": 0.9191962130450332,
          "streamCancellation": true,
          "throughput": {
            "p50": 42,
            "p75": 31,
            "p90": 22,
            "p95": 17,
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
          "cacheHitRate": 0.9618985445987188,
          "streamCancellation": true,
          "throughput": {
            "p50": 116,
            "p75": 95,
            "p90": 70,
            "p95": 56,
            "p99": 30
          }
        }
      ]
    },
    {
      "id": "xiaomi/mimo-v2.6-flash",
      "name": "MiMo-V2.6-Flash",
      "rank": 16,
      "volume": "1.52T",
      "endpoints": [
        {
          "provider": "Darkbloom",
          "tag": "darkbloom/fp4",
          "tier": null,
          "rates": [
            0.1,
            0.0028,
            0.2772
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "logs",
          "endpointId": "e4495a5b-36ee-45b8-be70-95af1fa34dc7",
          "cacheHitRate": 0.10355043263431146,
          "streamCancellation": false,
          "throughput": {
            "p50": 19,
            "p75": 14,
            "p90": 9,
            "p95": 8,
            "p99": 5
          }
        },
        {
          "provider": "Makora",
          "tag": "makora/fp8",
          "tier": null,
          "rates": [
            0.14,
            0.003,
            0.27
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "784c9d91-dce7-4a89-adc1-98960547e58e",
          "cacheHitRate": 0.7410675774060312,
          "streamCancellation": true,
          "throughput": {
            "p50": 38,
            "p75": 24,
            "p90": 17,
            "p95": 14,
            "p99": 8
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
          "cacheHitRate": 0.8446995659805436,
          "streamCancellation": true,
          "throughput": {
            "p50": 52,
            "p75": 36,
            "p90": 25,
            "p95": 19,
            "p99": 9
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
          "cacheHitRate": 0.9356564654500343,
          "streamCancellation": true,
          "throughput": {
            "p50": 45,
            "p75": 29,
            "p90": 19,
            "p95": 14,
            "p99": 8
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
          "cacheHitRate": 0.7931060174160526,
          "streamCancellation": true,
          "throughput": {
            "p50": 47,
            "p75": 27,
            "p90": 14,
            "p95": 10,
            "p99": 7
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
          "cacheHitRate": 0.9476495506884277,
          "streamCancellation": false,
          "throughput": {
            "p50": 33,
            "p75": 27,
            "p90": 22,
            "p95": 18.55,
            "p99": 11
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
          "cacheHitRate": 0.7102180880417108,
          "streamCancellation": true,
          "throughput": {
            "p50": 159,
            "p75": 79,
            "p90": 47,
            "p95": 35,
            "p99": 15
          }
        }
      ]
    },
    {
      "id": "thinkingmachines/inkling-2-small",
      "name": "Inkling 2 Small",
      "rank": 17,
      "volume": "1.52T",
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
          "cacheHitRate": 0.9730106889409297,
          "streamCancellation": false,
          "throughput": {
            "p50": 137.5,
            "p75": 84.75,
            "p90": 57,
            "p95": 48.95,
            "p99": 28.59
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
          "cacheHitRate": 0.9830456436739686,
          "streamCancellation": false,
          "throughput": {
            "p50": 83,
            "p75": 33,
            "p90": 22,
            "p95": 19,
            "p99": 15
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
          "cacheHitRate": 0.9878849195314284,
          "streamCancellation": true,
          "throughput": {
            "p50": 76,
            "p75": 29,
            "p90": 21,
            "p95": 18,
            "p99": 14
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
          "cacheHitRate": 0.9707815904916312,
          "streamCancellation": true,
          "throughput": {
            "p50": 43,
            "p75": 23,
            "p90": 14,
            "p95": 10,
            "p99": 4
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
          "status": -5,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "29930655-05ea-4bc8-a502-eb178f39df3f",
          "cacheHitRate": 0.6895128521116493,
          "streamCancellation": true,
          "throughput": {
            "p50": 38,
            "p75": 33,
            "p90": 27,
            "p95": 24,
            "p99": 21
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
          "cacheHitRate": 0.9836541126447196,
          "streamCancellation": false,
          "throughput": {
            "p50": 116,
            "p75": 51,
            "p90": 23,
            "p95": 20,
            "p99": 16.01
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
          "cacheHitRate": 0.7664517229030037,
          "streamCancellation": true,
          "throughput": {
            "p50": 127.5,
            "p75": 102.5,
            "p90": 71,
            "p95": 67.1,
            "p99": 51.58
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
          "cacheHitRate": 0.2650418182239418,
          "streamCancellation": false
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
          "cacheHitRate": 0.961225328283949,
          "streamCancellation": true,
          "throughput": {
            "p50": 199,
            "p75": 64,
            "p90": 34,
            "p95": 28,
            "p99": 21
          }
        }
      ]
    },
    {
      "id": "qwen/qwen4-35b-a3b",
      "name": "Qwen4 35B A3B",
      "rank": 18,
      "volume": "1.04T",
      "endpoints": [
        {
          "provider": "Darkbloom",
          "tag": "darkbloom/int4",
          "tier": null,
          "rates": [
            0.024,
            0.0012,
            0.144
          ],
          "status": 0,
          "quantization": "int4",
          "privacy": "logs",
          "endpointId": "905e779c-8c47-49bb-8b02-46bb36d22265",
          "cacheHitRate": 0,
          "streamCancellation": false,
          "throughput": {
            "p50": 66,
            "p75": 37,
            "p90": 25,
            "p95": 16,
            "p99": 5
          }
        },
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
          "cacheHitRate": 0.941725994151299,
          "streamCancellation": false,
          "throughput": {
            "p50": 115,
            "p75": 82,
            "p90": 54,
            "p95": 39,
            "p99": 21
          }
        },
        {
          "provider": "Chutes",
          "tag": "chutes/fp4",
          "tier": null,
          "rates": [
            0.039,
            0.002925,
            0.29
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "logs",
          "endpointId": "7aff2353-cdb0-408c-bc0e-6a3512d9ca63",
          "cacheHitRate": 0.7292804995847247,
          "streamCancellation": true,
          "throughput": {
            "p50": 93,
            "p75": 66,
            "p90": 42,
            "p95": 33,
            "p99": 21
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
            "p50": 188,
            "p75": 126,
            "p90": 80,
            "p95": 64,
            "p99": 32
          }
        },
        {
          "provider": "Makora",
          "tag": "makora/fp4",
          "tier": null,
          "rates": [
            0.06,
            0.003,
            0.35
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "10e68a09-d2a8-4d72-9d3e-88bff7643c08",
          "cacheHitRate": 0.7731389386199362,
          "streamCancellation": true,
          "throughput": {
            "p50": 188,
            "p75": 148,
            "p90": 109,
            "p95": 84,
            "p99": 50
          }
        },
        {
          "provider": "Io Net",
          "tag": "io-net/fp8",
          "tier": null,
          "rates": [
            0.06,
            0.003,
            0.36
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "3cb24ce7-74a1-4b71-966f-1124ed9941c9",
          "cacheHitRate": 0.686924739701786,
          "streamCancellation": true,
          "throughput": {
            "p50": 80,
            "p75": 54,
            "p90": 28,
            "p95": 17,
            "p99": 8
          }
        },
        {
          "provider": "Featherless",
          "tag": "featherless/bf16",
          "tier": null,
          "rates": [
            0.06,
            0.003,
            0.36
          ],
          "status": 0,
          "quantization": "bf16",
          "privacy": "private",
          "endpointId": "4329bf90-c579-4bc5-a43a-54e4859dcce5",
          "cacheHitRate": 0.8074777585493362,
          "streamCancellation": true,
          "throughput": {
            "p50": 63,
            "p75": 42,
            "p90": 24,
            "p95": 9,
            "p99": 2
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
          "cacheHitRate": 0.8581765184756088,
          "streamCancellation": false,
          "throughput": {
            "p50": 130,
            "p75": 100,
            "p90": 75,
            "p95": 61,
            "p99": 35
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
          "cacheHitRate": 0.9261895813252904,
          "streamCancellation": true,
          "throughput": {
            "p50": 75,
            "p75": 61,
            "p90": 41,
            "p95": 20,
            "p99": 6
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
          "privacy": "logs",
          "endpointId": "72bf1c7d-957f-40bd-b842-eab0c497e3c7",
          "cacheHitRate": 0.6637220641851654,
          "streamCancellation": true,
          "throughput": {
            "p50": 180,
            "p75": 138,
            "p90": 90,
            "p95": 63,
            "p99": 27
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
          "cacheHitRate": 0.9253371893544605,
          "streamCancellation": false,
          "throughput": {
            "p50": 82,
            "p75": 60,
            "p90": 47,
            "p95": 37,
            "p99": 18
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
          "cacheHitRate": 0.8524441851361467,
          "streamCancellation": false,
          "throughput": {
            "p50": 141,
            "p75": 111,
            "p90": 87,
            "p95": 72,
            "p99": 46.2
          }
        }
      ]
    },
    {
      "id": "z-ai/glm-5.2",
      "name": "GLM 5.2",
      "rank": 19,
      "volume": "885B",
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
          "cacheHitRate": 0.7125014822979119,
          "streamCancellation": true,
          "throughput": {
            "p50": 99,
            "p75": 79,
            "p90": 63,
            "p95": 54,
            "p99": 37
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
          "cacheHitRate": 0.664400145241649,
          "streamCancellation": true,
          "throughput": {
            "p50": 99,
            "p75": 71,
            "p90": 46,
            "p95": 30,
            "p99": 10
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
          "cacheHitRate": 0.840371475388242,
          "streamCancellation": true,
          "throughput": {
            "p50": 59,
            "p75": 53,
            "p90": 44,
            "p95": 38,
            "p99": 26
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
          "cacheHitRate": 0.6672156680114478,
          "streamCancellation": true,
          "throughput": {
            "p50": 101,
            "p75": 78,
            "p90": 46,
            "p95": 28.7,
            "p99": 5.74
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
          "cacheHitRate": 0.5039121806533956,
          "streamCancellation": true,
          "throughput": {
            "p50": 40,
            "p75": 27,
            "p90": 16,
            "p95": 11,
            "p99": 6
          }
        },
        {
          "provider": "StreamLake",
          "tag": "streamlake/fp8",
          "tier": null,
          "rates": [
            0.56,
            0.104,
            1.76
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "d3402db2-8df2-4611-8495-9c1c08ebc154",
          "cacheHitRate": 0.9065901723871396,
          "streamCancellation": true,
          "throughput": {
            "p50": 36,
            "p75": 27,
            "p90": 22,
            "p95": 19,
            "p99": 12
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
          "cacheHitRate": 0.7342998090333175,
          "streamCancellation": true,
          "throughput": {
            "p50": 84,
            "p75": 67,
            "p90": 53.1,
            "p95": 41,
            "p99": 24.62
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
          "cacheHitRate": 0.6472262906776076,
          "streamCancellation": true,
          "throughput": {
            "p50": 181,
            "p75": 117,
            "p90": 65,
            "p95": 57.55,
            "p99": 42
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
          "cacheHitRate": 0.7642471420982988,
          "streamCancellation": false,
          "throughput": {
            "p50": 61,
            "p75": 54,
            "p90": 48,
            "p95": 43,
            "p99": 28.6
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
          "endpointId": "2bb351d3-a495-4291-9a64-662c53c5b113",
          "cacheHitRate": 0.5653609307830004,
          "streamCancellation": true,
          "throughput": {
            "p50": 27,
            "p75": 16,
            "p90": 8,
            "p95": 6,
            "p99": 3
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
          "cacheHitRate": 0.6999141756431756,
          "streamCancellation": true,
          "throughput": {
            "p50": 61,
            "p75": 35.25,
            "p90": 21,
            "p95": 14.65,
            "p99": 5.39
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
          "cacheHitRate": 0.6141828414821644,
          "streamCancellation": true,
          "throughput": {
            "p50": 83,
            "p75": 62,
            "p90": 46,
            "p95": 27,
            "p99": 12.2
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
          "cacheHitRate": 0.6664245179528754,
          "streamCancellation": false,
          "throughput": {
            "p50": 77,
            "p75": 61,
            "p90": 48,
            "p95": 42.2,
            "p99": 33.06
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
          "cacheHitRate": 0.386934798978137,
          "streamCancellation": false,
          "throughput": {
            "p50": 58,
            "p75": 34,
            "p90": 20,
            "p95": 14,
            "p99": 8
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
          "cacheHitRate": 0.5330497499079365,
          "streamCancellation": false,
          "throughput": {
            "p50": 15.5,
            "p75": 8,
            "p90": 5,
            "p95": 4,
            "p99": 2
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
          "cacheHitRate": 0.8580789056669127,
          "streamCancellation": true,
          "throughput": {
            "p50": 93,
            "p75": 70,
            "p90": 57,
            "p95": 49,
            "p99": 36.23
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
          "cacheHitRate": 0.8351027807322577,
          "streamCancellation": true,
          "throughput": {
            "p50": 139,
            "p75": 98,
            "p90": 51,
            "p95": 31.8,
            "p99": 12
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
          "cacheHitRate": 0.7465747380703392,
          "streamCancellation": true,
          "throughput": {
            "p50": 114.5,
            "p75": 81,
            "p90": 60,
            "p95": 50.05,
            "p99": 29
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
          "cacheHitRate": 0.49953108725972295,
          "streamCancellation": true,
          "throughput": {
            "p50": 63,
            "p75": 24,
            "p90": 10,
            "p95": 7,
            "p99": 4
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
          "cacheHitRate": 0.7719818504819,
          "streamCancellation": true,
          "throughput": {
            "p50": 78,
            "p75": 57,
            "p90": 42,
            "p95": 33,
            "p99": 21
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
          "cacheHitRate": 0.8568415015838667,
          "streamCancellation": true,
          "throughput": {
            "p50": 50,
            "p75": 43,
            "p90": 36.2,
            "p95": 30.6,
            "p99": 19.92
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
          "cacheHitRate": 0.5343523056310763,
          "streamCancellation": true,
          "throughput": {
            "p50": 218.5,
            "p75": 104.75,
            "p90": 49.7,
            "p95": 29,
            "p99": 11.35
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
          "cacheHitRate": 0.5734758818254055,
          "streamCancellation": true,
          "throughput": {
            "p50": 310,
            "p75": 178,
            "p90": 105,
            "p95": 71.85,
            "p99": 24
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
          "cacheHitRate": 0.7977151469243554,
          "streamCancellation": false,
          "throughput": {
            "p50": 80,
            "p75": 43,
            "p90": 24,
            "p95": 18,
            "p99": 10
          }
        }
      ]
    },
    {
      "id": "xiaomi/mimo-v2.6-pro",
      "name": "MiMo-V2.6-Pro",
      "rank": 20,
      "volume": "812B",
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
          "cacheHitRate": 0.5587604560523632,
          "streamCancellation": true,
          "throughput": {
            "p50": 45,
            "p75": 31,
            "p90": 23,
            "p95": 19,
            "p99": 10.91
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
          "cacheHitRate": 0.89236645018585,
          "streamCancellation": false,
          "throughput": {
            "p50": 40,
            "p75": 31,
            "p90": 24,
            "p95": 20,
            "p99": 13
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
          "cacheHitRate": 0.8850881594936892,
          "streamCancellation": false,
          "throughput": {
            "p50": 191,
            "p75": 153,
            "p90": 120,
            "p95": 100,
            "p99": 78
          }
        }
      ]
    },
    {
      "id": "qwen/qwen3.8-flash",
      "name": "Qwen3.8 Flash",
      "rank": 21,
      "volume": "765B",
      "endpoints": [
        {
          "provider": "Alibaba",
          "tag": "alibaba",
          "tier": null,
          "rates": [
            0.113,
            0.014,
            0.382
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "logs",
          "endpointId": "84b1e4a7-5aed-4464-818f-1994f0b4ee18",
          "cacheHitRate": 0.8275925356995085,
          "streamCancellation": false,
          "throughput": {
            "p50": 59,
            "p75": 48,
            "p90": 39,
            "p95": 33,
            "p99": 23
          },
          "write": 0.177
        },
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
          "cacheHitRate": 0.48724815735662097,
          "streamCancellation": false,
          "throughput": {
            "p50": 65,
            "p75": 52,
            "p90": 39,
            "p95": 33,
            "p99": 23
          }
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
          "endpointId": "8662cb53-8652-42d5-bb80-e47e590163b8",
          "cacheHitRate": 0.3539584296681906,
          "streamCancellation": true,
          "throughput": {
            "p50": 46,
            "p75": 36,
            "p90": 27,
            "p95": 24,
            "p99": 17
          }
        }
      ]
    },
    {
      "id": "deepseek/deepseek-v4-pro-0813",
      "name": "DeepSeek V4 Pro 0813",
      "rank": 22,
      "volume": "719B",
      "endpoints": [
        {
          "provider": "Relace",
          "tag": "relace/fp4",
          "tier": null,
          "rates": [
            0.1294,
            0.13,
            4.4
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "7c95abfd-8b25-4b0e-9593-133c65327763",
          "cacheHitRate": 0.8140793784233067,
          "streamCancellation": true,
          "throughput": {
            "p50": 97,
            "p75": 78,
            "p90": 59,
            "p95": 42,
            "p99": 13
          }
        },
        {
          "provider": "Baidu",
          "tag": "baidu/fp8",
          "tier": null,
          "rates": [
            0.14388,
            0.004578,
            0.43164
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "a040a5d7-5f1a-416e-bc79-f4b86d692ba5",
          "cacheHitRate": 0.7603455051463781,
          "streamCancellation": true,
          "throughput": {
            "p50": 38,
            "p75": 28,
            "p90": 23,
            "p95": 21,
            "p99": 17
          }
        },
        {
          "provider": "Wafer",
          "tag": "wafer/mxfp4",
          "tier": null,
          "rates": [
            0.77,
            0.274,
            4.3
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "9469918e-687e-4536-ad5e-cff40023919c",
          "cacheHitRate": 0.7364100763748911,
          "streamCancellation": true,
          "throughput": {
            "p50": 86,
            "p75": 71,
            "p90": 59,
            "p95": 52,
            "p99": 35.41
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
          "cacheHitRate": 0.8388107858587706,
          "streamCancellation": true,
          "throughput": {
            "p50": 66,
            "p75": 49,
            "p90": 35,
            "p95": 25,
            "p99": 7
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
          "cacheHitRate": 0.7482559812116009,
          "streamCancellation": true,
          "throughput": {
            "p50": 56,
            "p75": 49.75,
            "p90": 35,
            "p95": 23.55,
            "p99": 13.61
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
          "cacheHitRate": 0.8090985059228037,
          "streamCancellation": false,
          "throughput": {
            "p50": 36,
            "p75": 25.75,
            "p90": 15.2,
            "p95": 13.1,
            "p99": 5.31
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
          "cacheHitRate": 0.8735192144153118,
          "streamCancellation": false,
          "throughput": {
            "p50": 42,
            "p75": 34,
            "p90": 21,
            "p95": 18,
            "p99": 11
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
          "cacheHitRate": 0.7897316043197494,
          "streamCancellation": true,
          "throughput": {
            "p50": 56,
            "p75": 36,
            "p90": 23,
            "p95": 17.1,
            "p99": 11.62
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
          "cacheHitRate": 0.8186347013324751,
          "streamCancellation": true,
          "throughput": {
            "p50": 59,
            "p75": 37,
            "p90": 25,
            "p95": 20,
            "p99": 11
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
          "cacheHitRate": 0.5413945645341622,
          "streamCancellation": true,
          "throughput": {
            "p50": 85,
            "p75": 56,
            "p90": 43,
            "p95": 38,
            "p99": 30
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
          "cacheHitRate": 0.709582653250317,
          "streamCancellation": false,
          "throughput": {
            "p50": 19,
            "p75": 17,
            "p90": 15,
            "p95": 14,
            "p99": 13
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
          "cacheHitRate": 0.8729649432832791,
          "streamCancellation": false,
          "throughput": {
            "p50": 54,
            "p75": 37,
            "p90": 23,
            "p95": 17,
            "p99": 10.24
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
          "cacheHitRate": 0.9231638219784133,
          "streamCancellation": true,
          "throughput": {
            "p50": 65,
            "p75": 50,
            "p90": 34,
            "p95": 28,
            "p99": 15.7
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
          "cacheHitRate": 0.9362364708703702,
          "streamCancellation": true,
          "throughput": {
            "p50": 160,
            "p75": 108,
            "p90": 82,
            "p95": 66.25,
            "p99": 45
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
          "cacheHitRate": 0.8419273028460347,
          "streamCancellation": false,
          "throughput": {
            "p50": 44,
            "p75": 38,
            "p90": 28,
            "p95": 23,
            "p99": 16
          }
        },
        {
          "provider": "DeepSeek",
          "tag": "deepseek",
          "tier": null,
          "rates": [
            1.32,
            0.044,
            3.96
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "train",
          "endpointId": "3b1b0465-08e5-4144-9b29-24eb9e7d572d",
          "cacheHitRate": 0.7697487891908947,
          "streamCancellation": true,
          "throughput": {
            "p50": 64,
            "p75": 49,
            "p90": 36,
            "p95": 32,
            "p99": 26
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
          "cacheHitRate": 0.7096402474462072,
          "streamCancellation": true,
          "throughput": {
            "p50": 53,
            "p75": 37,
            "p90": 24.4,
            "p95": 20.2,
            "p99": 12.36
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
          "cacheHitRate": 0.9737212680577514,
          "streamCancellation": true,
          "throughput": {
            "p50": 72,
            "p75": 55,
            "p90": 41,
            "p95": 36.75,
            "p99": 31.7
          }
        }
      ]
    },
    {
      "id": "moonshotai/kimi-k3",
      "name": "Kimi K3",
      "rank": 23,
      "volume": "699B",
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
          "cacheHitRate": 0.8839803122177146,
          "streamCancellation": true,
          "throughput": {
            "p50": 50,
            "p75": 37,
            "p90": 24,
            "p95": 20.8,
            "p99": 12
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
          "cacheHitRate": 0.864154420424529,
          "streamCancellation": true,
          "throughput": {
            "p50": 79,
            "p75": 63,
            "p90": 46,
            "p95": 33,
            "p99": 17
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
          "cacheHitRate": 0.8883414802856259,
          "streamCancellation": true,
          "throughput": {
            "p50": 80,
            "p75": 64,
            "p90": 45,
            "p95": 37,
            "p99": 15.32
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
          "cacheHitRate": 0.9385282175068258,
          "streamCancellation": true,
          "throughput": {
            "p50": 79,
            "p75": 61,
            "p90": 46,
            "p95": 37,
            "p99": 17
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
          "cacheHitRate": 0.774562940804086,
          "streamCancellation": true,
          "throughput": {
            "p50": 66,
            "p75": 59,
            "p90": 46,
            "p95": 34,
            "p99": 23.58
          }
        },
        {
          "provider": "Makora",
          "tag": "makora/fp4",
          "tier": null,
          "rates": [
            1,
            0.3,
            15
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "ef3af8e5-7a36-4eaa-af96-b68ca1dcdb68",
          "cacheHitRate": 0.8813345805174468,
          "streamCancellation": true,
          "throughput": {
            "p50": 29,
            "p75": 26,
            "p90": 23,
            "p95": 21,
            "p99": 18
          }
        },
        {
          "provider": "InferenceNet",
          "tag": "inference-net/us",
          "tier": null,
          "rates": [
            1.07,
            0.107,
            15.75
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "3795e979-6dc5-4b37-8f21-2cff1eb4b055",
          "cacheHitRate": 0.8260061265541849,
          "streamCancellation": true,
          "throughput": {
            "p50": 68,
            "p75": 53,
            "p90": 40,
            "p95": 31,
            "p99": 16.12
          }
        },
        {
          "provider": "InferenceNet",
          "tag": "inference-net/fp4",
          "tier": null,
          "rates": [
            1.07,
            0.107,
            15.75
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "21fab3d0-2708-427e-b0dd-e37008d23179",
          "cacheHitRate": 0.9489668255663558,
          "streamCancellation": true,
          "throughput": {
            "p50": 57,
            "p75": 47,
            "p90": 39,
            "p95": 32.6,
            "p99": 19.8
          }
        },
        {
          "provider": "Fireworks",
          "tag": "fireworks/spot",
          "tier": null,
          "rates": [
            1.5,
            0.15,
            7.5
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "c71b39f0-5bb3-43fd-9ea1-d6c1b55c3ff6",
          "cacheHitRate": 0.9015221573838356,
          "streamCancellation": true,
          "throughput": {
            "p50": 54,
            "p75": 47,
            "p90": 42,
            "p95": 38,
            "p99": 29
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
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "logs",
          "endpointId": "eef7b4ee-55f8-466d-b0e9-4f991823345a",
          "cacheHitRate": 0.09848326271066582,
          "streamCancellation": true,
          "throughput": {
            "p50": 21,
            "p75": 16,
            "p90": 12,
            "p95": 10,
            "p99": 6
          }
        },
        {
          "provider": "InferenceNet",
          "tag": "inference-net/us/fast",
          "tier": "priority",
          "rates": [
            1.87,
            0.187,
            18
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "5af115c5-b442-4e76-abae-92b15e3e0f9a",
          "cacheHitRate": 0.9718294927705751,
          "streamCancellation": true,
          "throughput": {
            "p50": 84,
            "p75": 58.75,
            "p90": 43,
            "p95": 33,
            "p99": 15.79
          }
        },
        {
          "provider": "InferenceNet",
          "tag": "inference-net/fast",
          "tier": "priority",
          "rates": [
            1.87,
            0.187,
            18
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "0a1c4fd3-734e-41cd-88c1-60bb779a9968",
          "cacheHitRate": 0.9161194973895,
          "streamCancellation": true,
          "throughput": {
            "p50": 81,
            "p75": 59,
            "p90": 40,
            "p95": 29,
            "p99": 13.03
          }
        },
        {
          "provider": "KT",
          "tag": "kt",
          "tier": null,
          "rates": [
            2,
            0.2,
            15
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "logs",
          "endpointId": "44015f85-120c-4d9f-84f8-b1d2e996e01e",
          "cacheHitRate": 0.8563019406990039,
          "streamCancellation": false,
          "throughput": {
            "p50": 85,
            "p75": 55,
            "p90": 37,
            "p95": 30,
            "p99": 23.6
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
          "cacheHitRate": 0.10240986003028738,
          "streamCancellation": true,
          "throughput": {
            "p50": 30,
            "p75": 23,
            "p90": 18,
            "p95": 14,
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
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "2f9124ef-703c-48bb-aaca-5b200abc76df",
          "cacheHitRate": 0.8220946707987484,
          "streamCancellation": true,
          "throughput": {
            "p50": 58,
            "p75": 48,
            "p90": 39,
            "p95": 34,
            "p99": 21.89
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
          "cacheHitRate": 0.02657856004299473,
          "streamCancellation": false,
          "throughput": {
            "p50": 68,
            "p75": 58,
            "p90": 45,
            "p95": 37.55,
            "p99": 24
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
          "cacheHitRate": 0.7660616304219581,
          "streamCancellation": false,
          "throughput": {
            "p50": 44,
            "p75": 40,
            "p90": 35,
            "p95": 32,
            "p99": 24.23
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
          "cacheHitRate": 0.7786291109752533,
          "streamCancellation": false,
          "throughput": {
            "p50": 188,
            "p75": 138,
            "p90": 98,
            "p95": 61,
            "p99": 25.33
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
          "cacheHitRate": 0.8299779651261745,
          "streamCancellation": true,
          "throughput": {
            "p50": 102.5,
            "p75": 58,
            "p90": 43,
            "p95": 35.25,
            "p99": 15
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
          "cacheHitRate": 0.8269670977705843,
          "streamCancellation": true,
          "throughput": {
            "p50": 88,
            "p75": 57,
            "p90": 40,
            "p95": 31,
            "p99": 21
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
          "cacheHitRate": 0.8291122082035847,
          "streamCancellation": true,
          "throughput": {
            "p50": 89,
            "p75": 75,
            "p90": 63,
            "p95": 55,
            "p99": 41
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
          "cacheHitRate": 0.9264680269543752,
          "streamCancellation": true,
          "throughput": {
            "p50": 51,
            "p75": 42,
            "p90": 34,
            "p95": 23.75,
            "p99": 12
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
          "cacheHitRate": 0.6571335803735868,
          "streamCancellation": true,
          "throughput": {
            "p50": 133,
            "p75": 84,
            "p90": 51.6,
            "p95": 40.8,
            "p99": 22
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
          "cacheHitRate": 0.9162090788302478,
          "streamCancellation": true,
          "throughput": {
            "p50": 38,
            "p75": 31,
            "p90": 22,
            "p95": 16,
            "p99": 8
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
          "cacheHitRate": 0.7870001681022013,
          "streamCancellation": false,
          "throughput": {
            "p50": 204,
            "p75": 155,
            "p90": 92.6,
            "p95": 61,
            "p99": 34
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
          "cacheHitRate": 0.6579386867355522,
          "streamCancellation": false,
          "throughput": {
            "p50": 35,
            "p75": 26,
            "p90": 18,
            "p95": 14,
            "p99": 5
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
          "cacheHitRate": 0.2957271281270709,
          "streamCancellation": true,
          "throughput": {
            "p50": 147,
            "p75": 128,
            "p90": 90.8,
            "p95": 60.8,
            "p99": 40.21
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
          "cacheHitRate": 0.732048401983862,
          "streamCancellation": true,
          "throughput": {
            "p50": 46,
            "p75": 42,
            "p90": 38,
            "p95": 36.15,
            "p99": 28.98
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
          "cacheHitRate": 0.864941299896129,
          "streamCancellation": true,
          "throughput": {
            "p50": 83,
            "p75": 41,
            "p90": 19,
            "p95": 14,
            "p99": 10
          }
        }
      ]
    },
    {
      "id": "qwen/qwen3.8-27b",
      "name": "Qwen3.8 27B",
      "rank": 24,
      "volume": "688B",
      "endpoints": [
        {
          "provider": "Chutes",
          "tag": "chutes/fp8",
          "tier": null,
          "rates": [
            0.034,
            0.01632,
            1.44
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "864c5d5b-af7f-4dda-a797-eb7d1e566f2f",
          "cacheHitRate": 0.7610378121544,
          "streamCancellation": true,
          "throughput": {
            "p50": 39,
            "p75": 33,
            "p90": 28,
            "p95": 23,
            "p99": 8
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
          "cacheHitRate": 0.04056518642198169,
          "streamCancellation": false,
          "throughput": {
            "p50": 31,
            "p75": 25,
            "p90": 19,
            "p95": 16.35,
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
          "endpointId": "c3111adb-ce3c-4a9b-9055-f66c1d7b9423",
          "cacheHitRate": 0.5035255645140251,
          "streamCancellation": true,
          "throughput": {
            "p50": 80,
            "p75": 52,
            "p90": 34,
            "p95": 21,
            "p99": 8.62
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
          "cacheHitRate": 0.6336442843826934,
          "streamCancellation": true,
          "throughput": {
            "p50": 45,
            "p75": 34,
            "p90": 24,
            "p95": 20,
            "p99": 12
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
          "cacheHitRate": 0.8086270413382838,
          "streamCancellation": true,
          "throughput": {
            "p50": 157,
            "p75": 130,
            "p90": 108,
            "p95": 91,
            "p99": 49
          }
        },
        {
          "provider": "PrimeIntellect",
          "tag": "primeintellect/flex",
          "tier": "flex",
          "rates": [
            0.059,
            0.049,
            1.901
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "3b527ad0-c5e2-4b70-a913-8774d5b1a887",
          "cacheHitRate": 0,
          "streamCancellation": false,
          "throughput": {
            "p50": 85,
            "p75": 49,
            "p90": 31,
            "p95": 22.4,
            "p99": 8.88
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
          "cacheHitRate": 0.8605237658374091,
          "streamCancellation": true,
          "throughput": {
            "p50": 232,
            "p75": 145,
            "p90": 100,
            "p95": 80,
            "p99": 48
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
          "cacheHitRate": 0.7146432340936839,
          "streamCancellation": false,
          "throughput": {
            "p50": 110,
            "p75": 61,
            "p90": 43,
            "p95": 34.15,
            "p99": 25.43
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
          "cacheHitRate": 0.7969796391901741,
          "streamCancellation": false,
          "throughput": {
            "p50": 92.5,
            "p75": 65,
            "p90": 49,
            "p95": 34,
            "p99": 12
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
          "cacheHitRate": 0.8999316227671397,
          "streamCancellation": false,
          "throughput": {
            "p50": 116,
            "p75": 89,
            "p90": 64,
            "p95": 49,
            "p99": 23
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
          "cacheHitRate": 0.47001757020139334,
          "streamCancellation": true,
          "throughput": {
            "p50": 60,
            "p75": 51,
            "p90": 44,
            "p95": 40,
            "p99": 29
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
          "cacheHitRate": 0.15477455840591556,
          "streamCancellation": true,
          "throughput": {
            "p50": 57,
            "p75": 46,
            "p90": 34.2,
            "p95": 25.3,
            "p99": 18.46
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
          "cacheHitRate": 0.8572027381635525,
          "streamCancellation": true,
          "throughput": {
            "p50": 132,
            "p75": 91,
            "p90": 57,
            "p95": 44,
            "p99": 28
          }
        },
        {
          "provider": "ModelRun",
          "tag": "modelrun/fp4",
          "tier": null,
          "rates": [
            0.2,
            0.09,
            1.85
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "20f01041-8f57-482c-adc3-3f3e5feff1cd",
          "cacheHitRate": 0.9503892612098603,
          "streamCancellation": true,
          "throughput": {
            "p50": 154,
            "p75": 129,
            "p90": 106,
            "p95": 91,
            "p99": 54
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
          "privacy": "logs",
          "endpointId": "c15e008c-6180-4155-8707-bde541bc7884",
          "cacheHitRate": 0.3407637976817936,
          "streamCancellation": true,
          "throughput": {
            "p50": 49,
            "p75": 42,
            "p90": 36,
            "p95": 32,
            "p99": 21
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
          "cacheHitRate": 0.16050113923518666,
          "streamCancellation": false,
          "throughput": {
            "p50": 50,
            "p75": 15,
            "p90": 4,
            "p95": 2,
            "p99": 0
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
          "cacheHitRate": 0.7532482072232292,
          "streamCancellation": true,
          "throughput": {
            "p50": 64,
            "p75": 49,
            "p90": 36,
            "p95": 31,
            "p99": 21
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
          "cacheHitRate": 0.7084184850455356,
          "streamCancellation": true,
          "throughput": {
            "p50": 47,
            "p75": 39,
            "p90": 32,
            "p95": 27,
            "p99": 19.07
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
            "p50": 20,
            "p75": 13,
            "p90": 8,
            "p95": 5,
            "p99": 3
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
          "cacheHitRate": 0.7485217320326589,
          "streamCancellation": false,
          "throughput": {
            "p50": 83,
            "p75": 66,
            "p90": 51,
            "p95": 39,
            "p99": 13.48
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
          "cacheHitRate": 0.9480302366761753,
          "streamCancellation": false,
          "throughput": {
            "p50": 200,
            "p75": 144,
            "p90": 87,
            "p95": 60.45,
            "p99": 34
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
          "cacheHitRate": 0.6200350209353348,
          "streamCancellation": false,
          "throughput": {
            "p50": 95,
            "p75": 70,
            "p90": 51.9,
            "p95": 32,
            "p99": 22.49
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
            "p50": 39.5,
            "p75": 25,
            "p90": 13.6,
            "p95": 5.6,
            "p99": 1.93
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
          "cacheHitRate": 0.7021062973011766,
          "streamCancellation": true,
          "throughput": {
            "p50": 662,
            "p75": 245.5,
            "p90": 154.9,
            "p95": 123.9,
            "p99": 52.96
          }
        }
      ]
    },
    {
      "id": "google/gemma-4-31b-it",
      "name": "Gemma 4 31B",
      "rank": 25,
      "volume": "643B",
      "endpoints": [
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
          "cacheHitRate": 0.000006522347498852984,
          "streamCancellation": true,
          "throughput": {
            "p50": 46,
            "p75": 37,
            "p90": 32,
            "p95": 29.4,
            "p99": 23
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
          "cacheHitRate": 0.14614635408019444,
          "streamCancellation": false,
          "throughput": {
            "p50": 161,
            "p75": 100,
            "p90": 64,
            "p95": 44,
            "p99": 20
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
          "cacheHitRate": 0.389624978033948,
          "streamCancellation": true,
          "throughput": {
            "p50": 77,
            "p75": 56,
            "p90": 41.1,
            "p95": 34,
            "p99": 21
          }
        },
        {
          "provider": "Chutes",
          "tag": "chutes/fp4",
          "tier": null,
          "rates": [
            0.1104,
            0.065136,
            0.296
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "logs",
          "endpointId": "5a7d69c8-0cb3-4b4b-995d-c711e42bd42e",
          "cacheHitRate": 0.3864198224949281,
          "streamCancellation": true,
          "throughput": {
            "p50": 30,
            "p75": 27,
            "p90": 21,
            "p95": 17,
            "p99": 14
          }
        },
        {
          "provider": "Makora",
          "tag": "makora/fp8",
          "tier": null,
          "rates": [
            0.12,
            0.075,
            0.34
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "992aee88-bcf6-47e6-a5db-df68dba17cc7",
          "cacheHitRate": 0.14628287116800806,
          "streamCancellation": true,
          "throughput": {
            "p50": 84,
            "p75": 60,
            "p90": 43,
            "p95": 35,
            "p99": 22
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
          "cacheHitRate": 0.18504755263535622,
          "streamCancellation": false,
          "throughput": {
            "p50": 96,
            "p75": 76,
            "p90": 59,
            "p95": 50,
            "p99": 32.91
          }
        },
        {
          "provider": "ModelRun",
          "tag": "modelrun/fp4",
          "tier": null,
          "rates": [
            0.125,
            0.075,
            0.34
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "bb363372-c31e-44ce-b876-9f32cb4b169f",
          "cacheHitRate": 0.23376843977591558,
          "streamCancellation": true,
          "throughput": {
            "p50": 91,
            "p75": 68,
            "p90": 50,
            "p95": 41,
            "p99": 28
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
          "cacheHitRate": 0.4726013482265633,
          "streamCancellation": true,
          "throughput": {
            "p50": 55,
            "p75": 45,
            "p90": 36,
            "p95": 31,
            "p99": 20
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
          "cacheHitRate": 0.25960718486364115,
          "streamCancellation": true,
          "throughput": {
            "p50": 128,
            "p75": 94,
            "p90": 61.7,
            "p95": 44,
            "p99": 24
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
          "cacheHitRate": 0.12188821444670378,
          "streamCancellation": true,
          "throughput": {
            "p50": 130,
            "p75": 87,
            "p90": 46,
            "p95": 33,
            "p99": 17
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
          "cacheHitRate": 0.3380591983718568,
          "streamCancellation": true,
          "throughput": {
            "p50": 65,
            "p75": 49,
            "p90": 35,
            "p95": 27,
            "p99": 14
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
            "p50": 54,
            "p75": 42,
            "p90": 32,
            "p95": 25,
            "p99": 13
          }
        },
        {
          "provider": "AkashML",
          "tag": "akashml/fp4",
          "tier": null,
          "rates": [
            0.2,
            0.1,
            0.335
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "logs",
          "endpointId": "8b9e3e85-af7e-4dd0-b873-93a26b7ee195",
          "cacheHitRate": 0.19644687759337334,
          "streamCancellation": true,
          "throughput": {
            "p50": 49,
            "p75": 45,
            "p90": 41,
            "p95": 39,
            "p99": 26.35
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
          "cacheHitRate": 0.05682513108092719,
          "streamCancellation": false,
          "throughput": {
            "p50": 49,
            "p75": 29,
            "p90": 15.4,
            "p95": 11,
            "p99": 6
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
            "p50": 55,
            "p75": 40,
            "p90": 28,
            "p95": 22,
            "p99": 13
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
            "p50": 54,
            "p75": 36.75,
            "p90": 20.7,
            "p95": 15.7,
            "p99": 9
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
          "cacheHitRate": 0.2887067875446099,
          "streamCancellation": true,
          "throughput": {
            "p50": 265,
            "p75": 124,
            "p90": 86,
            "p95": 66,
            "p99": 43.54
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
            "p50": 89,
            "p75": 43,
            "p90": 26,
            "p95": 16,
            "p99": 6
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
          "cacheHitRate": 0.13246284458175325,
          "streamCancellation": false,
          "throughput": {
            "p50": 49,
            "p75": 40,
            "p90": 29,
            "p95": 18,
            "p99": 9
          }
        }
      ]
    },
    {
      "id": "deepseek/deepseek-v4-pro",
      "name": "DeepSeek V4 Pro 0423",
      "rank": 26,
      "volume": "479B",
      "endpoints": [
        {
          "provider": "Baidu",
          "tag": "baidu/fp8",
          "tier": null,
          "rates": [
            0.56446,
            0.04676,
            1.12892
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "48f7c1a9-3b0c-4f31-a55b-4650d37e35f3",
          "cacheHitRate": 0.7887693659571212,
          "streamCancellation": true,
          "throughput": {
            "p50": 55,
            "p75": 49,
            "p90": 41,
            "p95": 35,
            "p99": 26
          }
        },
        {
          "provider": "Relace",
          "tag": "relace/fp4",
          "tier": null,
          "rates": [
            0.5646,
            0.22,
            1.5427
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "2ea81970-3427-4ca6-a707-824832e58904",
          "cacheHitRate": 0.8200627644049815,
          "streamCancellation": true,
          "throughput": {
            "p50": 129,
            "p75": 101,
            "p90": 74,
            "p95": 57.55,
            "p99": 23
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
          "cacheHitRate": 0.7797838228837082,
          "streamCancellation": false,
          "throughput": {
            "p50": 39,
            "p75": 31,
            "p90": 24,
            "p95": 21,
            "p99": 10.9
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
          "cacheHitRate": 0.8378197340707247,
          "streamCancellation": true,
          "throughput": {
            "p50": 41,
            "p75": 32,
            "p90": 24.8,
            "p95": 15.9,
            "p99": 8.78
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
          "cacheHitRate": 0.7256341115797498,
          "streamCancellation": true,
          "throughput": {
            "p50": 42,
            "p75": 31,
            "p90": 26,
            "p95": 23,
            "p99": 17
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
          "cacheHitRate": 0.901142535292518,
          "streamCancellation": false,
          "throughput": {
            "p50": 39,
            "p75": 35,
            "p90": 30,
            "p95": 27,
            "p99": 18.7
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
          "cacheHitRate": 0.8248677568142978,
          "streamCancellation": false,
          "throughput": {
            "p50": 36,
            "p75": 30.25,
            "p90": 27,
            "p95": 24.85,
            "p99": 22.71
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
          "cacheHitRate": 0.7855165086220314,
          "streamCancellation": true,
          "throughput": {
            "p50": 108,
            "p75": 76,
            "p90": 51,
            "p95": 37,
            "p99": 23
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
          "cacheHitRate": 0.8852403412613138,
          "streamCancellation": true,
          "throughput": {
            "p50": 57,
            "p75": 44,
            "p90": 35,
            "p95": 27,
            "p99": 14.1
          }
        }
      ]
    },
    {
      "id": "google/gemma-4-26b-a4b-it",
      "name": "Gemma 4 26B A4B",
      "rank": 27,
      "volume": "469B",
      "endpoints": [
        {
          "provider": "Darkbloom",
          "tag": "darkbloom/int4",
          "tier": null,
          "rates": [
            0.04455,
            0.0125,
            0.16335
          ],
          "status": 0,
          "quantization": "int4",
          "privacy": "logs",
          "endpointId": "0e9b72a2-e1eb-45bd-adc5-81f0f31e185f",
          "cacheHitRate": 0.03621089058334251,
          "streamCancellation": false,
          "throughput": {
            "p50": 70,
            "p75": 54,
            "p90": 36,
            "p95": 26,
            "p99": 16
          }
        },
        {
          "provider": "Chutes",
          "tag": "chutes/fp4",
          "tier": null,
          "rates": [
            0.0498,
            0.013446,
            0.159
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "logs",
          "endpointId": "e8770fd7-efc7-4854-828b-19d94bfb45d9",
          "cacheHitRate": 0.3126684053807557,
          "streamCancellation": true,
          "throughput": {
            "p50": 47,
            "p75": 38,
            "p90": 32,
            "p95": 28,
            "p99": 18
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
          "cacheHitRate": 0.11080541719277873,
          "streamCancellation": false,
          "throughput": {
            "p50": 25,
            "p75": 16,
            "p90": 11,
            "p95": 8.55,
            "p99": 5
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
          "cacheHitRate": 0.11726921968377998,
          "streamCancellation": true,
          "throughput": {
            "p50": 79,
            "p75": 52,
            "p90": 22,
            "p95": 13,
            "p99": 9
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
          "privacy": "logs",
          "endpointId": "3dd0f39c-eedd-4d04-8757-19e832b42f6f",
          "cacheHitRate": 0.21579773039704575,
          "streamCancellation": true,
          "throughput": {
            "p50": 81,
            "p75": 67,
            "p90": 55,
            "p95": 49,
            "p99": 35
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
            "p50": 90,
            "p75": 74,
            "p90": 57,
            "p95": 39,
            "p99": 24
          }
        },
        {
          "provider": "NextBit",
          "tag": "nextbit/fp4",
          "tier": null,
          "rates": [
            0.0765,
            0.03825,
            0.2295
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "e22ce918-7adb-4e4f-b2e2-c6c5b3066b69",
          "cacheHitRate": 0.36870414773729554,
          "streamCancellation": false,
          "throughput": {
            "p50": 138,
            "p75": 108,
            "p90": 85,
            "p95": 72,
            "p99": 43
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
          "cacheHitRate": 0.3308045913914591,
          "streamCancellation": true,
          "throughput": {
            "p50": 191,
            "p75": 142,
            "p90": 98,
            "p95": 83,
            "p99": 56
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
          "cacheHitRate": 0.3511910116215615,
          "streamCancellation": true,
          "throughput": {
            "p50": 120,
            "p75": 82,
            "p90": 46,
            "p95": 34,
            "p99": 22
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
          "cacheHitRate": 0.0361551694750384,
          "streamCancellation": true,
          "throughput": {
            "p50": 44,
            "p75": 38,
            "p90": 33,
            "p95": 31,
            "p99": 25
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
          "endpointId": "484aa713-3b4b-456a-8586-e666d97114aa",
          "cacheHitRate": 0.1103759547038832,
          "streamCancellation": false,
          "throughput": {
            "p50": 40,
            "p75": 15,
            "p90": 8,
            "p95": 7,
            "p99": 4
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
          "cacheHitRate": 0.21423077722151268,
          "streamCancellation": true,
          "throughput": {
            "p50": 82,
            "p75": 52,
            "p90": 40,
            "p95": 35,
            "p99": 28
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
          "cacheHitRate": 0.26194022066420125,
          "streamCancellation": false,
          "throughput": {
            "p50": 85,
            "p75": 67,
            "p90": 41.1,
            "p95": 31.05,
            "p99": 26.01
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
          "cacheHitRate": 0.5153406012521805,
          "streamCancellation": false,
          "throughput": {
            "p50": 30,
            "p75": 23,
            "p90": 16,
            "p95": 12,
            "p99": 8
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
          "cacheHitRate": 0.5559513978955761,
          "streamCancellation": false,
          "throughput": {
            "p50": 84,
            "p75": 54,
            "p90": 27,
            "p95": 18,
            "p99": 8
          }
        }
      ]
    },
    {
      "id": "openai/gpt-oss-120b",
      "name": "gpt-oss-120b",
      "rank": 28,
      "volume": "427B",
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
          "cacheHitRate": 0.6900463369495737,
          "streamCancellation": true,
          "throughput": {
            "p50": 50,
            "p75": 36,
            "p90": 20,
            "p95": 16,
            "p99": 10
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
          "cacheHitRate": 0.4683304029330628,
          "streamCancellation": true,
          "throughput": {
            "p50": 96,
            "p75": 78,
            "p90": 61,
            "p95": 54,
            "p99": 38.91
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
          "privacy": "logs",
          "endpointId": "08a6dab7-09b5-4875-8f9b-f498f8f4173a",
          "cacheHitRate": 0.2931530885969883,
          "streamCancellation": true,
          "throughput": {
            "p50": 108,
            "p75": 78,
            "p90": 54,
            "p95": 39,
            "p99": 19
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
          "cacheHitRate": 0.4311849594500244,
          "streamCancellation": true,
          "throughput": {
            "p50": 23,
            "p75": 13,
            "p90": 5,
            "p95": 4,
            "p99": 3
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
          "cacheHitRate": 0.5815239743930137,
          "streamCancellation": true,
          "throughput": {
            "p50": 201,
            "p75": 162,
            "p90": 134,
            "p95": 119,
            "p99": 92.91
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
          "cacheHitRate": 0.38336546405948774,
          "streamCancellation": true,
          "throughput": {
            "p50": 39,
            "p75": 36,
            "p90": 34,
            "p95": 32.7,
            "p99": 28.74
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
          "cacheHitRate": 0.4466807973706719,
          "streamCancellation": false,
          "throughput": {
            "p50": 247,
            "p75": 194.75,
            "p90": 152.1,
            "p95": 134,
            "p99": 97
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
          "cacheHitRate": 0.47557674895427604,
          "streamCancellation": true,
          "throughput": {
            "p50": 189,
            "p75": 169,
            "p90": 150,
            "p95": 137,
            "p99": 100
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
          "cacheHitRate": 0.4282029798523392,
          "streamCancellation": true,
          "throughput": {
            "p50": 188,
            "p75": 169,
            "p90": 153,
            "p95": 141,
            "p99": 106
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
          "cacheHitRate": 0.565471916720279,
          "streamCancellation": true,
          "throughput": {
            "p50": 170,
            "p75": 134,
            "p90": 101,
            "p95": 86,
            "p99": 59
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
          "cacheHitRate": 0.46119945709420496,
          "streamCancellation": false,
          "throughput": {
            "p50": 154,
            "p75": 123,
            "p90": 94,
            "p95": 74,
            "p99": 40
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
          "status": -2,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "f487438c-e29a-408a-b38b-14045101a90d",
          "cacheHitRate": 0,
          "streamCancellation": false,
          "throughput": {
            "p50": 118,
            "p75": 15,
            "p90": 4,
            "p95": 3.45,
            "p99": 2.49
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
          "cacheHitRate": 0.5799546300373917,
          "streamCancellation": false,
          "throughput": {
            "p50": 214,
            "p75": 154,
            "p90": 122,
            "p95": 103.8,
            "p99": 81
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
            "p50": 343,
            "p75": 267,
            "p90": 201,
            "p95": 167,
            "p99": 117.48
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
            "p50": 104.5,
            "p75": 92,
            "p90": 69,
            "p95": 60,
            "p99": 55.25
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
          "cacheHitRate": 0,
          "streamCancellation": true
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
          "cacheHitRate": 0.3539117033813797,
          "streamCancellation": true,
          "throughput": {
            "p50": 208,
            "p75": 159,
            "p90": 111,
            "p95": 102,
            "p99": 81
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
            "p50": 232,
            "p75": 186.25,
            "p90": 137,
            "p95": 112,
            "p99": 79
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
          "cacheHitRate": 0.07486374079048708,
          "streamCancellation": false,
          "throughput": {
            "p50": 318,
            "p75": 241,
            "p90": 167,
            "p95": 124,
            "p99": 66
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
          "cacheHitRate": 0.4386934270652137,
          "streamCancellation": true,
          "throughput": {
            "p50": 991,
            "p75": 517.75,
            "p90": 299.1,
            "p95": 232,
            "p99": 153.91
          }
        }
      ]
    },
    {
      "id": "nvidia/nemotron-3.5-lightning:free",
      "name": "Nemotron 3.5 Lightning (free)",
      "rank": 29,
      "volume": "425B",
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
          "cacheHitRate": 0.7920597102454415,
          "streamCancellation": true,
          "throughput": {
            "p50": 92,
            "p75": 69,
            "p90": 45.1,
            "p95": 32,
            "p99": 15
          }
        }
      ]
    },
    {
      "id": "mistralai/mistral-nemo",
      "name": "Mistral Nemo",
      "rank": 30,
      "volume": "366B",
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
          "cacheHitRate": 0.32258181965762817,
          "streamCancellation": true,
          "throughput": {
            "p50": 67,
            "p75": 57,
            "p90": 47,
            "p95": 38,
            "p99": 14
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
            "p50": 38,
            "p75": 32,
            "p90": 28,
            "p95": 26,
            "p99": 21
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
            "p50": 34,
            "p75": 30,
            "p90": 26,
            "p95": 24,
            "p99": 20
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
          "cacheHitRate": 0.6432797539389872,
          "streamCancellation": false,
          "throughput": {
            "p50": 64,
            "p75": 55,
            "p90": 43,
            "p95": 37,
            "p99": 21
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
          "cacheHitRate": 0.716198217768835,
          "streamCancellation": true,
          "throughput": {
            "p50": 31.5,
            "p75": 23,
            "p90": 17,
            "p95": 13,
            "p99": 9
          }
        }
      ]
    },
    {
      "id": "thinkingmachines/inkling-2-mini",
      "name": "Inkling 2 Mini",
      "rank": 31,
      "volume": "347B",
      "endpoints": [
        {
          "provider": "Chutes",
          "tag": "chutes/fp4",
          "tier": null,
          "rates": [
            0.0241,
            0.006989,
            0.0965
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "logs",
          "endpointId": "9d9783fc-310e-43aa-a882-4c4455214ca7",
          "cacheHitRate": 0.675482895999636,
          "streamCancellation": true,
          "throughput": {
            "p50": 74,
            "p75": 46,
            "p90": 33,
            "p95": 26,
            "p99": 21.98
          }
        },
        {
          "provider": "Darkbloom",
          "tag": "darkbloom/nvfp4",
          "tier": null,
          "rates": [
            0.02475,
            0.01176,
            0.099
          ],
          "status": 0,
          "quantization": "nvfp4",
          "privacy": "logs",
          "endpointId": "38496bf2-cd9b-44a3-a49d-fdc850780cef",
          "cacheHitRate": 0.42902499567049585,
          "streamCancellation": false,
          "throughput": {
            "p50": 45,
            "p75": 32.5,
            "p90": 21,
            "p95": 15.1,
            "p99": 7.54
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
          "cacheHitRate": 0.17613766403476375,
          "streamCancellation": false,
          "throughput": {
            "p50": 292,
            "p75": 234.75,
            "p90": 182,
            "p95": 160,
            "p99": 125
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
          "cacheHitRate": 0.8708948775170373,
          "streamCancellation": false,
          "throughput": {
            "p50": 108,
            "p75": 69,
            "p90": 43,
            "p95": 31,
            "p99": 18
          }
        },
        {
          "provider": "NextBit",
          "tag": "nextbit/fp4",
          "tier": null,
          "rates": [
            0.075,
            0.015,
            0.3
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "8fd4a9c9-b25f-489f-b62f-e5df4b274b5f",
          "cacheHitRate": 0.8569112950896879,
          "streamCancellation": false,
          "throughput": {
            "p50": 121,
            "p75": 85,
            "p90": 60,
            "p95": 44.7,
            "p99": 15.28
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
          "cacheHitRate": 0.9069556133447922,
          "streamCancellation": true,
          "throughput": {
            "p50": 295,
            "p75": 241,
            "p90": 191.8,
            "p95": 156.15,
            "p99": 92.23
          }
        },
        {
          "provider": "Io Net",
          "tag": "io-net/nvfp4",
          "tier": null,
          "rates": [
            0.114,
            0.01805,
            0.4275
          ],
          "status": 0,
          "quantization": "nvfp4",
          "privacy": "private",
          "endpointId": "79706ebb-13e8-4c8e-9a54-8c0d406c0f70",
          "cacheHitRate": 0.7588696380385942,
          "streamCancellation": true,
          "throughput": {
            "p50": 45,
            "p75": 39,
            "p90": 33.8,
            "p95": 31,
            "p99": 27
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
          "cacheHitRate": 0.7967764698856216,
          "streamCancellation": false,
          "throughput": {
            "p50": 267.5,
            "p75": 165.25,
            "p90": 78.5,
            "p95": 53.5,
            "p99": 43
          }
        }
      ]
    },
    {
      "id": "minimax/minimax-m3",
      "name": "MiniMax M3",
      "rank": 32,
      "volume": "331B",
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
          "cacheHitRate": 0.672172946968967,
          "streamCancellation": true,
          "throughput": {
            "p50": 38,
            "p75": 31,
            "p90": 26,
            "p95": 22.4,
            "p99": 19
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
          "cacheHitRate": 0.6845769994462891,
          "streamCancellation": true,
          "throughput": {
            "p50": 199,
            "p75": 133,
            "p90": 96,
            "p95": 78,
            "p99": 48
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
          "cacheHitRate": 0.867281317179244,
          "streamCancellation": true,
          "throughput": {
            "p50": 39,
            "p75": 32,
            "p90": 24,
            "p95": 21,
            "p99": 17.48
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
          "cacheHitRate": 0.8463959571074058,
          "streamCancellation": true,
          "throughput": {
            "p50": 97,
            "p75": 75,
            "p90": 51,
            "p95": 40,
            "p99": 23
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
          "cacheHitRate": 0.9846331573907615,
          "streamCancellation": false,
          "throughput": {
            "p50": 19,
            "p75": 14,
            "p90": 11,
            "p95": 9,
            "p99": 7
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
          "cacheHitRate": 0.6518543429946133,
          "streamCancellation": true,
          "throughput": {
            "p50": 148.5,
            "p75": 90,
            "p90": 55.6,
            "p95": 48.9,
            "p99": 25.19
          }
        }
      ]
    },
    {
      "id": "qwen/qwen3.6-35b-a3b",
      "name": "Qwen3.6 35B A3B",
      "rank": 33,
      "volume": "314B",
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
          "cacheHitRate": 0.061735010709598255,
          "streamCancellation": false,
          "throughput": {
            "p50": 47,
            "p75": 40,
            "p90": 33,
            "p95": 27,
            "p99": 16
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
          "endpointId": "3c1cf9fa-ff00-42ec-8ee8-01b7d47f1b91",
          "cacheHitRate": 0.2980408233361679,
          "streamCancellation": false,
          "throughput": {
            "p50": 277,
            "p75": 215,
            "p90": 152.4,
            "p95": 130.8,
            "p99": 53.16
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
          "streamCancellation": true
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
          "cacheHitRate": 0.545919577947122,
          "streamCancellation": false,
          "throughput": {
            "p50": 121,
            "p75": 95.5,
            "p90": 74,
            "p95": 63,
            "p99": 37.12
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
          "endpointId": "13884dd2-337d-4b36-a853-606e5eb1049a",
          "cacheHitRate": 0.08266980178487252,
          "streamCancellation": true,
          "throughput": {
            "p50": 143,
            "p75": 101,
            "p90": 74,
            "p95": 62.15,
            "p99": 40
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
          "privacy": "logs",
          "endpointId": "4b2c2cec-2b41-42d0-adf6-131c28558141",
          "cacheHitRate": 0.06403245939862023,
          "streamCancellation": true,
          "throughput": {
            "p50": 131.5,
            "p75": 98,
            "p90": 69,
            "p95": 59,
            "p99": 46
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
          "cacheHitRate": 0.10678314459263855,
          "streamCancellation": true,
          "throughput": {
            "p50": 95,
            "p75": 38,
            "p90": 32,
            "p95": 28,
            "p99": 24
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
          "endpointId": "1c5860b5-80d6-41c5-aea6-70a8bdb7b694",
          "cacheHitRate": 0.9455822518032095,
          "streamCancellation": false,
          "throughput": {
            "p50": 169,
            "p75": 88,
            "p90": 59,
            "p95": 48,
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
          "status": -2,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "e7e13863-80ed-4593-8244-13d22d5983b9",
          "cacheHitRate": 0.4108574829519041,
          "streamCancellation": true,
          "throughput": {
            "p50": 36,
            "p75": 27,
            "p90": 20,
            "p95": 15,
            "p99": 8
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
          "cacheHitRate": 0,
          "streamCancellation": false,
          "throughput": {
            "p50": 91,
            "p75": 56,
            "p90": 39,
            "p95": 28,
            "p99": 11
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
            "p50": 57,
            "p75": 46,
            "p90": 34,
            "p95": 30,
            "p99": 13
          }
        }
      ]
    },
    {
      "id": "deepseek/deepseek-v3.2",
      "name": "DeepSeek V3.2",
      "rank": 34,
      "volume": "310B",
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
          "cacheHitRate": 0.5626252502858919,
          "streamCancellation": false,
          "throughput": {
            "p50": 16,
            "p75": 13,
            "p90": 10,
            "p95": 9,
            "p99": 6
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
          "cacheHitRate": 0.7153032325023727,
          "streamCancellation": true,
          "throughput": {
            "p50": 28,
            "p75": 24,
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
          "endpointId": "75e0b00b-8cf7-407a-aa0a-6564f158b431",
          "cacheHitRate": 0.5805157662263396,
          "streamCancellation": true,
          "throughput": {
            "p50": 31,
            "p75": 27,
            "p90": 23,
            "p95": 20,
            "p99": 16
          }
        },
        {
          "provider": "Featherless",
          "tag": "featherless/fp8",
          "tier": null,
          "rates": [
            0.54,
            0.06,
            0.96
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "79268b39-fdd2-49ae-bdfc-ef3af90f0c3c",
          "cacheHitRate": 0.5541138282392903,
          "streamCancellation": true,
          "throughput": {
            "p50": 29,
            "p75": 21,
            "p90": 15,
            "p95": 12,
            "p99": 8
          }
        }
      ]
    },
    {
      "id": "recursive/flint-v1.1:free",
      "name": "Flint 1.1 (free)",
      "rank": 35,
      "volume": "266B",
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
          "cacheHitRate": 0.6225598341781743,
          "streamCancellation": false,
          "throughput": {
            "p50": 26,
            "p75": 22,
            "p90": 17,
            "p95": 14,
            "p99": 8
          }
        }
      ]
    },
    {
      "id": "nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free",
      "name": "Nemotron 3 Nano Omni (free)",
      "rank": 36,
      "volume": "204B",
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
          "cacheHitRate": 0.6892848736459876,
          "streamCancellation": true,
          "throughput": {
            "p50": 91,
            "p75": 72,
            "p90": 54,
            "p95": 42,
            "p99": 24
          }
        }
      ]
    },
    {
      "id": "moonshotai/kimi-k2.6",
      "name": "Kimi K2.6",
      "rank": 37,
      "volume": "155B",
      "endpoints": [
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
          "cacheHitRate": 0.4942594255389986,
          "streamCancellation": true,
          "throughput": {
            "p50": 17,
            "p75": 16,
            "p90": 15,
            "p95": 14,
            "p99": 12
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
          "cacheHitRate": 0.33503043766153323,
          "streamCancellation": true,
          "throughput": {
            "p50": 17,
            "p75": 14,
            "p90": 12,
            "p95": 10,
            "p99": 8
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
          "cacheHitRate": 0.6910690764258642,
          "streamCancellation": true,
          "throughput": {
            "p50": 111,
            "p75": 78,
            "p90": 59,
            "p95": 49,
            "p99": 35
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
          "cacheHitRate": 0.5026636383199699,
          "streamCancellation": true,
          "throughput": {
            "p50": 70,
            "p75": 58,
            "p90": 47,
            "p95": 41,
            "p99": 30.64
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
          "cacheHitRate": 0.7517610209319545,
          "streamCancellation": true,
          "throughput": {
            "p50": 15,
            "p75": 13,
            "p90": 8,
            "p95": 6,
            "p99": 3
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
          "cacheHitRate": 0.587267481151091,
          "streamCancellation": true,
          "throughput": {
            "p50": 166.5,
            "p75": 111,
            "p90": 93,
            "p95": 89.3,
            "p99": 79.42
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
          "cacheHitRate": 0.5580556251566023,
          "streamCancellation": false,
          "throughput": {
            "p50": 21,
            "p75": 18,
            "p90": 15,
            "p95": 13,
            "p99": 7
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
          "cacheHitRate": 0.6784758499853621,
          "streamCancellation": true,
          "throughput": {
            "p50": 28,
            "p75": 25,
            "p90": 22,
            "p95": 19.45,
            "p99": 11
          }
        },
        {
          "provider": "Inceptron",
          "tag": "inceptron/int4",
          "tier": null,
          "rates": [
            1.083,
            0.16,
            4.8
          ],
          "status": 0,
          "quantization": "int4",
          "privacy": "private",
          "endpointId": "9bdd7d54-5cfa-4fa8-988b-345ef4b9fd68",
          "cacheHitRate": 0.7373945159264124,
          "streamCancellation": false,
          "throughput": {
            "p50": 102,
            "p75": 80,
            "p90": 66,
            "p95": 59,
            "p99": 37.06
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
          "cacheHitRate": 0.6493655112208736,
          "streamCancellation": true,
          "throughput": {
            "p50": 14,
            "p75": 12,
            "p90": 8.9,
            "p95": 4.45,
            "p99": 3
          }
        }
      ]
    },
    {
      "id": "stepfun/step-5",
      "name": "Step 5",
      "rank": 38,
      "volume": "146B",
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
          "cacheHitRate": 0.9424611334303789,
          "streamCancellation": true,
          "throughput": {
            "p50": 160,
            "p75": 120,
            "p90": 75.8,
            "p95": 48.4,
            "p99": 29.88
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
          "cacheHitRate": 0.9851230951000006,
          "streamCancellation": true,
          "throughput": {
            "p50": 49,
            "p75": 42,
            "p90": 23.8,
            "p95": 9.9,
            "p99": 7.98
          }
        }
      ]
    },
    {
      "id": "openai/gpt-oss-20b",
      "name": "gpt-oss-20b",
      "rank": 39,
      "volume": "143B",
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
          "cacheHitRate": 0.18708433786808848,
          "streamCancellation": false,
          "throughput": {
            "p50": 95,
            "p75": 72,
            "p90": 54,
            "p95": 43,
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
          "privacy": "logs",
          "endpointId": "b61e45c4-cd4f-49c1-945f-fbfc22213878",
          "cacheHitRate": 0.24675097813773453,
          "streamCancellation": true,
          "throughput": {
            "p50": 39,
            "p75": 30,
            "p90": 24,
            "p95": 21,
            "p99": 15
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
          "cacheHitRate": 0.26772961469947626,
          "streamCancellation": true,
          "throughput": {
            "p50": 101.5,
            "p75": 76,
            "p90": 55,
            "p95": 45,
            "p99": 34.7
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
          "cacheHitRate": 0.09104678039723307,
          "streamCancellation": true,
          "throughput": {
            "p50": 199,
            "p75": 172,
            "p90": 147,
            "p95": 130,
            "p99": 102.91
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
          "cacheHitRate": 0.38276291227015896,
          "streamCancellation": true,
          "throughput": {
            "p50": 125,
            "p75": 103,
            "p90": 84,
            "p95": 69,
            "p99": 39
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
          "cacheHitRate": 0.40147962226677353,
          "streamCancellation": true,
          "throughput": {
            "p50": 189,
            "p75": 158,
            "p90": 142,
            "p95": 135,
            "p99": 116.49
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
            "p50": 61,
            "p75": 42,
            "p90": 28,
            "p95": 23,
            "p99": 17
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
            "p50": 370,
            "p75": 290,
            "p90": 219,
            "p95": 182,
            "p99": 128.8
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
            "p50": 185,
            "p75": 150,
            "p90": 126.4,
            "p95": 111.7,
            "p99": 83.36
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
          "cacheHitRate": 0.41965414089371406,
          "streamCancellation": false,
          "throughput": {
            "p50": 586,
            "p75": 398,
            "p90": 253,
            "p95": 179,
            "p99": 113.91
          }
        },
        {
          "provider": "PrimeIntellect",
          "tag": "primeintellect/fp4",
          "tier": null,
          "rates": [
            0.2,
            0.18,
            0.3
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "e51a0e22-c86d-4fce-8344-5989e5d68461",
          "cacheHitRate": 0.39646734544636325,
          "streamCancellation": false,
          "throughput": {
            "p50": 206,
            "p75": 170,
            "p90": 142.1,
            "p95": 130,
            "p99": 97.23
          }
        }
      ]
    },
    {
      "id": "nvidia/nemotron-3.5-super-vl",
      "name": "Nemotron 3.5 Super VL",
      "rank": 40,
      "volume": "139B",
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
          "cacheHitRate": 0.005792685226389905,
          "streamCancellation": false,
          "throughput": {
            "p50": 29,
            "p75": 17,
            "p90": 14,
            "p95": 11,
            "p99": 7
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
          "cacheHitRate": 0.33812981983191304,
          "streamCancellation": true,
          "throughput": {
            "p50": 166,
            "p75": 139.25,
            "p90": 117.1,
            "p95": 104,
            "p99": 75.61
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
          "cacheHitRate": 0.8341587746619721,
          "streamCancellation": false,
          "throughput": {
            "p50": 160,
            "p75": 138,
            "p90": 110.4,
            "p95": 90.7,
            "p99": 76.48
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
          "cacheHitRate": 0.9204072331229101,
          "streamCancellation": true,
          "throughput": {
            "p50": 367,
            "p75": 249.75,
            "p90": 182,
            "p95": 143.75,
            "p99": 103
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
          "cacheHitRate": 0.7464535456878737,
          "streamCancellation": false,
          "throughput": {
            "p50": 225.5,
            "p75": 186,
            "p90": 154,
            "p95": 128,
            "p99": 104.09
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
          "cacheHitRate": 0.5549085760858105,
          "streamCancellation": true,
          "throughput": {
            "p50": 305,
            "p75": 226.75,
            "p90": 126.9,
            "p95": 104,
            "p99": 68.38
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
          "cacheHitRate": 0.6273344737285823,
          "streamCancellation": true,
          "throughput": {
            "p50": 335,
            "p75": 293,
            "p90": 239.1,
            "p95": 192,
            "p99": 125.06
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
          "cacheHitRate": 0.6912704783189053,
          "streamCancellation": true,
          "throughput": {
            "p50": 382,
            "p75": 295,
            "p90": 227.2,
            "p95": 180.3,
            "p99": 95.84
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
          "cacheHitRate": 0,
          "streamCancellation": false,
          "throughput": {
            "p50": 279,
            "p75": 150,
            "p90": 72,
            "p95": 51,
            "p99": 30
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
          "cacheHitRate": 0.815284621029458,
          "streamCancellation": true,
          "throughput": {
            "p50": 205.5,
            "p75": 147,
            "p90": 108.2,
            "p95": 84.7,
            "p99": 0
          }
        }
      ]
    },
    {
      "id": "reflection/beam-1.0-501b-a23b",
      "name": "Beam 1.0 501B A23B",
      "rank": 41,
      "volume": "126B",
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
          "cacheHitRate": 0.9124452030394505,
          "streamCancellation": false,
          "throughput": {
            "p50": 170,
            "p75": 132,
            "p90": 99,
            "p95": 86,
            "p99": 61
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
          "cacheHitRate": 0.8808449304496839,
          "streamCancellation": true,
          "throughput": {
            "p50": 311.5,
            "p75": 224.25,
            "p90": 182,
            "p95": 161,
            "p99": 101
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
          "cacheHitRate": 0.8950885596719073,
          "streamCancellation": true,
          "throughput": {
            "p50": 151,
            "p75": 121,
            "p90": 95.6,
            "p95": 81.2,
            "p99": 59.76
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
          "cacheHitRate": 0.7047851315988343,
          "streamCancellation": true,
          "throughput": {
            "p50": 366,
            "p75": 304,
            "p90": 230,
            "p95": 182,
            "p99": 128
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
          "cacheHitRate": 0.9104750838493144,
          "streamCancellation": true,
          "throughput": {
            "p50": 258,
            "p75": 210,
            "p90": 179,
            "p95": 154.2,
            "p99": 115.72
          }
        }
      ]
    },
    {
      "id": "inclusionai/ling-3.0-flash",
      "name": "Ling 3.0 Flash",
      "rank": 42,
      "volume": "123B",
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
          "cacheHitRate": 0.3659960913749677,
          "streamCancellation": false,
          "throughput": {
            "p50": 78,
            "p75": 66,
            "p90": 55,
            "p95": 46,
            "p99": 28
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
          "cacheHitRate": 0.3234083969884818,
          "streamCancellation": true,
          "throughput": {
            "p50": 69,
            "p75": 50,
            "p90": 36,
            "p95": 28,
            "p99": 15.2
          }
        }
      ]
    },
    {
      "id": "inclusionai/ling-3.1-flash",
      "name": "Ling 3.1 Flash",
      "rank": 43,
      "volume": "121B",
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
          "cacheHitRate": 0.9410856636397977,
          "streamCancellation": false,
          "throughput": {
            "p50": 69,
            "p75": 59,
            "p90": 44,
            "p95": 37,
            "p99": 18.87
          }
        }
      ]
    },
    {
      "id": "mistralai/mistral-large-4-0",
      "name": "Mistral Large 4",
      "rank": 44,
      "volume": "116B",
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
          "cacheHitRate": 0.8949068392686131,
          "streamCancellation": false,
          "throughput": {
            "p50": 57,
            "p75": 32,
            "p90": 14,
            "p95": 7,
            "p99": 2
          }
        }
      ]
    },
    {
      "id": "liquid/lfm-3-1.7b:free",
      "name": "LFM3-1.7B (free)",
      "rank": 45,
      "volume": "69.8B",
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
          "cacheHitRate": 0.3766670394004222,
          "streamCancellation": true,
          "throughput": {
            "p50": 191,
            "p75": 139,
            "p90": 86,
            "p95": 60,
            "p99": 26
          }
        }
      ]
    },
    {
      "id": "qwen/qwen3.5-9b",
      "name": "Qwen3.5-9B",
      "rank": 46,
      "volume": "64.2B",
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
          "endpointId": "ce2f31de-296c-48f7-bb11-cd4cf51abc12",
          "cacheHitRate": 0.03407847078770946,
          "streamCancellation": false,
          "throughput": {
            "p50": 194,
            "p75": 144,
            "p90": 100,
            "p95": 69,
            "p99": 11.16
          }
        },
        {
          "provider": "Darkbloom",
          "tag": "darkbloom/fp4",
          "tier": null,
          "rates": [
            0.07644,
            0.04,
            0.11172
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "logs",
          "endpointId": "a805a3bd-3eec-4311-b47c-d3d75bbff5c3",
          "cacheHitRate": 0.46265845504899783,
          "streamCancellation": false,
          "throughput": {
            "p50": 67,
            "p75": 49,
            "p90": 31,
            "p95": 20.05,
            "p99": 6
          }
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
          "status": -5,
          "quantization": "bf16",
          "privacy": "private",
          "endpointId": "a764e0ee-804a-42cf-960e-5b0bb0b43edc",
          "cacheHitRate": 0,
          "streamCancellation": true,
          "throughput": {
            "p50": 35,
            "p75": 30,
            "p90": 19,
            "p95": 17,
            "p99": 11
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
          "endpointId": "8c3fbe50-de8a-43eb-a1f0-3621a4202f03",
          "cacheHitRate": 0.3005382447831103,
          "streamCancellation": false,
          "throughput": {
            "p50": 95.5,
            "p75": 67,
            "p90": 46.1,
            "p95": 36,
            "p99": 18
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
          "endpointId": "9de3d9d3-be5f-402f-8bb0-fb5de1bf0f91",
          "cacheHitRate": 0,
          "streamCancellation": false,
          "throughput": {
            "p50": 29,
            "p75": 25,
            "p90": 21,
            "p95": 17,
            "p99": 12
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
          "endpointId": "073a2dde-9ebc-4ae0-840f-c84fc8f72247",
          "cacheHitRate": 0,
          "streamCancellation": true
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
          "endpointId": "02b618a1-b3fa-4b5c-8626-45c0e7c157d0",
          "cacheHitRate": 0.431421593481895,
          "streamCancellation": true,
          "throughput": {
            "p50": 100,
            "p75": 83,
            "p90": 59.3,
            "p95": 44,
            "p99": 28.93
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
          "endpointId": "4edb0a74-fdb0-4420-8ff3-880cba266faa",
          "cacheHitRate": 0,
          "streamCancellation": true,
          "throughput": {
            "p50": 31,
            "p75": 26,
            "p90": 20.2,
            "p95": 15.1,
            "p99": 11.62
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
          "endpointId": "29f2862a-3445-48c8-97e1-745f14358d93",
          "cacheHitRate": 0.8034460679972555,
          "streamCancellation": false,
          "throughput": {
            "p50": 213,
            "p75": 130,
            "p90": 95.6,
            "p95": 78.8,
            "p99": 32.28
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
          "endpointId": "00d506d9-a5e9-4382-a2b9-d54732365594",
          "cacheHitRate": 0.35855591385508917,
          "streamCancellation": true,
          "throughput": {
            "p50": 152,
            "p75": 133,
            "p90": 100.9,
            "p95": 81.45,
            "p99": 60
          }
        }
      ]
    },
    {
      "id": "moonshotai/kimi-k2.7-code",
      "name": "Kimi K2.7 Code",
      "rank": 47,
      "volume": "55.2B",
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
          "cacheHitRate": 0.8026599665213962,
          "streamCancellation": true,
          "throughput": {
            "p50": 109,
            "p75": 81.75,
            "p90": 63,
            "p95": 55,
            "p99": 36.78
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
          "cacheHitRate": 0.7323277950326604,
          "streamCancellation": false,
          "throughput": {
            "p50": 46.5,
            "p75": 33,
            "p90": 21,
            "p95": 16,
            "p99": 8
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
          "cacheHitRate": 0.7468219652408618,
          "streamCancellation": false,
          "throughput": {
            "p50": 24,
            "p75": 22,
            "p90": 19,
            "p95": 18,
            "p99": 12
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
          "cacheHitRate": 0.9108424537377706,
          "streamCancellation": false,
          "throughput": {
            "p50": 83,
            "p75": 74,
            "p90": 49,
            "p95": 34,
            "p99": 20.18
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
          "cacheHitRate": 0.8026452052555252,
          "streamCancellation": true,
          "throughput": {
            "p50": 88,
            "p75": 79,
            "p90": 34,
            "p95": 21.95,
            "p99": 14.92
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
          "cacheHitRate": 0.8875736213732155,
          "streamCancellation": true,
          "throughput": {
            "p50": 89.5,
            "p75": 70.75,
            "p90": 44,
            "p95": 33.55,
            "p99": 21
          }
        }
      ]
    },
    {
      "id": "meta/muse-spark-open",
      "name": "Muse Spark Open",
      "rank": 48,
      "volume": "49.1B",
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
          "cacheHitRate": 0.8640978590864776,
          "streamCancellation": true,
          "throughput": {
            "p50": 238,
            "p75": 190,
            "p90": 137,
            "p95": 122,
            "p99": 107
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
          "cacheHitRate": 0.4397221339152143,
          "streamCancellation": true,
          "throughput": {
            "p50": 135,
            "p75": 110,
            "p90": 92,
            "p95": 81,
            "p99": 46.08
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
          "cacheHitRate": 0.6505752523571499,
          "streamCancellation": false,
          "throughput": {
            "p50": 109,
            "p75": 93,
            "p90": 63,
            "p95": 53,
            "p99": 41.44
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
          "cacheHitRate": 0.8174539502679563,
          "streamCancellation": true,
          "throughput": {
            "p50": 135,
            "p75": 115,
            "p90": 96,
            "p95": 80,
            "p99": 45.4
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
          "cacheHitRate": 0.47405281513796366,
          "streamCancellation": true,
          "throughput": {
            "p50": 186,
            "p75": 165,
            "p90": 151,
            "p95": 144.05,
            "p99": 130
          }
        }
      ]
    },
    {
      "id": "qwen/qwen3.8-2.4t-a95b",
      "name": "Qwen3.8 2.4T A95B",
      "rank": 49,
      "volume": "46.1B",
      "endpoints": [
        {
          "provider": "Fireworks",
          "tag": "fireworks",
          "tier": null,
          "rates": [
            2,
            0.25,
            6
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "05a479b8-b5d7-46af-8932-3c9a543c6f54",
          "cacheHitRate": 0.9445706591158235,
          "streamCancellation": true,
          "throughput": {
            "p50": 80,
            "p75": 65,
            "p90": 53,
            "p95": 46,
            "p99": 32
          }
        },
        {
          "provider": "Alibaba",
          "tag": "alibaba",
          "tier": null,
          "rates": [
            2,
            0.25,
            6
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "logs",
          "endpointId": "b7eadc37-5099-4808-b89d-161c27763c17",
          "cacheHitRate": 0.7576622894385259,
          "streamCancellation": false,
          "throughput": {
            "p50": 48,
            "p75": 43,
            "p90": 37.4,
            "p95": 34.7,
            "p99": 20.42
          },
          "write": 2.5
        }
      ]
    },
    {
      "id": "deepseek/deepseek-chat-v3.1",
      "name": "DeepSeek V3.1",
      "rank": 50,
      "volume": "44.7B",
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
          "endpointId": "012f7d1f-23d4-4d03-9aa3-432d8ad82757",
          "cacheHitRate": 0.5679992231832013,
          "streamCancellation": true,
          "throughput": {
            "p50": 31,
            "p75": 25,
            "p90": 21,
            "p95": 18,
            "p99": 14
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
          "endpointId": "5d5c9c1d-af0d-4e4a-8aee-c5cd2b3883f3",
          "cacheHitRate": 0.6127727298201426,
          "streamCancellation": false,
          "throughput": {
            "p50": 22,
            "p75": 20,
            "p90": 18,
            "p95": 16,
            "p99": 10.04
          }
        }
      ]
    }
  ],
  "refreshedAt": "2026-12-10T02:01:09.788Z"
};
