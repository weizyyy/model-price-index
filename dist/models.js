window.OPEN_MODEL_DATA = {
  "weekThrough": "2026-12-01",
  "pricingDate": "2026-12-02",
  "models": [
    {
      "id": "deepseek/deepseek-v4.1-flash-1017",
      "name": "DeepSeek V4.1 Flash 1017",
      "rank": 1,
      "volume": "111T",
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
          "cacheHitRate": 0.9487018337274762,
          "streamCancellation": true,
          "throughput": {
            "p50": 31,
            "p75": 12,
            "p90": 5,
            "p95": 3,
            "p99": 1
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
          "cacheHitRate": 0.9316328372532479,
          "streamCancellation": true,
          "throughput": {
            "p50": 32,
            "p75": 13,
            "p90": 5,
            "p95": 3,
            "p99": 2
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
          "cacheHitRate": 0.91850384016834,
          "streamCancellation": true,
          "throughput": {
            "p50": 129,
            "p75": 96,
            "p90": 71,
            "p95": 58,
            "p99": 32.91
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
          "status": -5,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "47b37868-a457-4ad1-ad10-fe9caa270ae4",
          "cacheHitRate": 0.614870456933202,
          "streamCancellation": true,
          "throughput": {
            "p50": 25,
            "p75": 19,
            "p90": 13,
            "p95": 8,
            "p99": 4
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
          "cacheHitRate": 0.7060100307441378,
          "streamCancellation": false,
          "throughput": {
            "p50": 62,
            "p75": 45,
            "p90": 30,
            "p95": 22,
            "p99": 10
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
          "cacheHitRate": 0.9331569936096991,
          "streamCancellation": true,
          "throughput": {
            "p50": 204,
            "p75": 140,
            "p90": 90,
            "p95": 60,
            "p99": 24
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
          "endpointId": "5e82002e-2a82-4c83-accd-d39ace4d0d87",
          "cacheHitRate": 0.8244152504110921,
          "streamCancellation": false,
          "throughput": {
            "p50": 66,
            "p75": 45,
            "p90": 25.1,
            "p95": 16,
            "p99": 6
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
          "cacheHitRate": 0.8615615900194038,
          "streamCancellation": true,
          "throughput": {
            "p50": 145,
            "p75": 112,
            "p90": 85,
            "p95": 69,
            "p99": 43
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
          "cacheHitRate": 0.9349008239880573,
          "streamCancellation": false,
          "throughput": {
            "p50": 141,
            "p75": 94,
            "p90": 60,
            "p95": 46,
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
          "cacheHitRate": 0.9397057000142247,
          "streamCancellation": true,
          "throughput": {
            "p50": 177,
            "p75": 138,
            "p90": 104,
            "p95": 83,
            "p99": 43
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
          "cacheHitRate": 0.9310217916187047,
          "streamCancellation": true,
          "throughput": {
            "p50": 86,
            "p75": 52,
            "p90": 28,
            "p95": 19,
            "p99": 8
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
          "cacheHitRate": 0.8274934239128833,
          "streamCancellation": true,
          "throughput": {
            "p50": 47,
            "p75": 25,
            "p90": 12,
            "p95": 9,
            "p99": 6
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
          "cacheHitRate": 0.8973818524905357,
          "streamCancellation": true,
          "throughput": {
            "p50": 147,
            "p75": 119,
            "p90": 88,
            "p95": 70.55,
            "p99": 41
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
          "cacheHitRate": 0.735089266770218,
          "streamCancellation": true,
          "throughput": {
            "p50": 133,
            "p75": 92,
            "p90": 68,
            "p95": 57,
            "p99": 43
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
          "cacheHitRate": 0.9422411820981947,
          "streamCancellation": true,
          "throughput": {
            "p50": 105,
            "p75": 83,
            "p90": 58,
            "p95": 40,
            "p99": 12.91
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
          "endpointId": "8151dfde-838e-419d-95a3-f71683de8579",
          "cacheHitRate": 0.9017465889937972,
          "streamCancellation": true,
          "throughput": {
            "p50": 102,
            "p75": 77,
            "p90": 55,
            "p95": 44,
            "p99": 23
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
          "cacheHitRate": 0.8930616836969696,
          "streamCancellation": true,
          "throughput": {
            "p50": 62,
            "p75": 47,
            "p90": 37,
            "p95": 30,
            "p99": 19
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
          "endpointId": "448020c2-5922-46c6-b994-849a58da32d8",
          "cacheHitRate": 0.8963017648167614,
          "streamCancellation": true,
          "throughput": {
            "p50": 119,
            "p75": 87,
            "p90": 63,
            "p95": 48,
            "p99": 24.91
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
          "cacheHitRate": 0.9363360902342857,
          "streamCancellation": false,
          "throughput": {
            "p50": 136,
            "p75": 106,
            "p90": 78,
            "p95": 62,
            "p99": 32
          }
        },
        {
          "provider": "StreamLake",
          "tag": "streamlake/fp8",
          "tier": null,
          "rates": [
            0.12,
            0.0024,
            0.48
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "c26e4e2a-a739-4930-b69e-c454c9d4ae21",
          "cacheHitRate": 0.9624137262682364,
          "streamCancellation": true,
          "throughput": {
            "p50": 85,
            "p75": 61,
            "p90": 41,
            "p95": 32,
            "p99": 19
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
          "endpointId": "485d24f3-be58-4b01-b08e-62f7b9f1f6ac",
          "cacheHitRate": 0.9296562796548119,
          "streamCancellation": true,
          "throughput": {
            "p50": 81,
            "p75": 52,
            "p90": 32,
            "p95": 23,
            "p99": 11
          }
        },
        {
          "provider": "Inceptron",
          "tag": "inceptron/fp4",
          "tier": null,
          "rates": [
            0.12,
            0.006,
            0.8
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "5aeb824f-5c97-4fc2-8a13-d1ccb8efefa1",
          "cacheHitRate": 0.9368585033560864,
          "streamCancellation": false,
          "throughput": {
            "p50": 112,
            "p75": 85,
            "p90": 63,
            "p95": 52.25,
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
          "cacheHitRate": 0.9352215595171127,
          "streamCancellation": true,
          "throughput": {
            "p50": 109,
            "p75": 72,
            "p90": 41,
            "p95": 29,
            "p99": 16.3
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
          "privacy": "logs",
          "endpointId": "04b524a4-a552-4160-9294-5f0b6afac29c",
          "cacheHitRate": 0.9519089364211546,
          "streamCancellation": false,
          "throughput": {
            "p50": 123,
            "p75": 93,
            "p90": 66,
            "p95": 49,
            "p99": 25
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
          "cacheHitRate": 0.892725405608105,
          "streamCancellation": false,
          "throughput": {
            "p50": 126,
            "p75": 100,
            "p90": 83,
            "p95": 73,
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
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "9f90ca83-58b7-4ccb-8489-f15175902d5c",
          "cacheHitRate": 0.8910240740387403,
          "streamCancellation": true,
          "throughput": {
            "p50": 160,
            "p75": 119,
            "p90": 85,
            "p95": 68,
            "p99": 39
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
          "cacheHitRate": 0.932552337179227,
          "streamCancellation": false,
          "throughput": {
            "p50": 37,
            "p75": 31,
            "p90": 25,
            "p95": 20,
            "p99": 16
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
          "cacheHitRate": 0.921899632062116,
          "streamCancellation": true,
          "throughput": {
            "p50": 106.5,
            "p75": 72,
            "p90": 48,
            "p95": 36,
            "p99": 20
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
          "endpointId": "b1e02962-78f4-44c5-b010-e43a1633a0a6",
          "cacheHitRate": 0.9351125454344006,
          "streamCancellation": true,
          "throughput": {
            "p50": 162,
            "p75": 111,
            "p90": 78,
            "p95": 63,
            "p99": 38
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
          "cacheHitRate": 0.9569285430273837,
          "streamCancellation": false,
          "throughput": {
            "p50": 98,
            "p75": 67,
            "p90": 51,
            "p95": 41,
            "p99": 25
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
          "cacheHitRate": 0.9202438516076089,
          "streamCancellation": false,
          "throughput": {
            "p50": 194,
            "p75": 147,
            "p90": 107.1,
            "p95": 84,
            "p99": 44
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
          "cacheHitRate": 0.9414390071004924,
          "streamCancellation": true,
          "throughput": {
            "p50": 183,
            "p75": 132,
            "p90": 94,
            "p95": 74.55,
            "p99": 43.91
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
          "cacheHitRate": 0.9262955589906948,
          "streamCancellation": true,
          "throughput": {
            "p50": 176.5,
            "p75": 130,
            "p90": 89,
            "p95": 68,
            "p99": 36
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
          "cacheHitRate": 0.9051396796538781,
          "streamCancellation": true,
          "throughput": {
            "p50": 174,
            "p75": 133,
            "p90": 94,
            "p95": 75,
            "p99": 35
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
          "cacheHitRate": 0.5331779588513302,
          "streamCancellation": true,
          "throughput": {
            "p50": 89,
            "p75": 65.5,
            "p90": 36.2,
            "p95": 32.2,
            "p99": 17.06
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
          "cacheHitRate": 0.4861155819124236,
          "streamCancellation": false,
          "throughput": {
            "p50": 162,
            "p75": 126,
            "p90": 87,
            "p95": 62.05,
            "p99": 30.41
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
          "cacheHitRate": 0.9180330962617043,
          "streamCancellation": true,
          "throughput": {
            "p50": 133,
            "p75": 99,
            "p90": 72,
            "p95": 57.55,
            "p99": 33
          }
        },
        {
          "provider": "Baidu",
          "tag": "baidu/fp8",
          "tier": null,
          "rates": [
            0.28,
            0.006,
            1.13
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "6b6dd19c-9bdc-4d62-b0ef-5d663bdb3efb",
          "cacheHitRate": 0.21286337868691096,
          "streamCancellation": true,
          "throughput": {
            "p50": 111,
            "p75": 50,
            "p90": 27,
            "p95": 21,
            "p99": 12.22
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
          "cacheHitRate": 0.9336779982905165,
          "streamCancellation": false,
          "throughput": {
            "p50": 200,
            "p75": 140,
            "p90": 87,
            "p95": 64,
            "p99": 37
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
          "cacheHitRate": 0.94273607330171,
          "streamCancellation": false,
          "throughput": {
            "p50": 105,
            "p75": 79,
            "p90": 63,
            "p95": 55,
            "p99": 32.91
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
          "cacheHitRate": 0.75291594823907,
          "streamCancellation": true,
          "throughput": {
            "p50": 223,
            "p75": 170,
            "p90": 107,
            "p95": 82,
            "p99": 51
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
          "cacheHitRate": 0.7396544058043131,
          "streamCancellation": true,
          "throughput": {
            "p50": 49,
            "p75": 34,
            "p90": 21,
            "p95": 16,
            "p99": 9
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
          "cacheHitRate": 0.9651137959739992,
          "streamCancellation": true,
          "throughput": {
            "p50": 118,
            "p75": 78.75,
            "p90": 56.9,
            "p95": 42.95,
            "p99": 32.58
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
          "cacheHitRate": 0.9521515204596006,
          "streamCancellation": false,
          "throughput": {
            "p50": 128,
            "p75": 66,
            "p90": 29,
            "p95": 16,
            "p99": 4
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
          "endpointId": "e755d94b-77e3-4fa2-ae3d-df466b233540",
          "cacheHitRate": 0.8763370883776027,
          "streamCancellation": false,
          "throughput": {
            "p50": 73,
            "p75": 58,
            "p90": 46,
            "p95": 40,
            "p99": 27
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
          "cacheHitRate": 0.9492335584748994,
          "streamCancellation": true,
          "throughput": {
            "p50": 191,
            "p75": 145,
            "p90": 99,
            "p95": 70,
            "p99": 29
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
          "cacheHitRate": 0.9218528594888665,
          "streamCancellation": true,
          "throughput": {
            "p50": 164,
            "p75": 122,
            "p90": 83,
            "p95": 64.55,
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
          "endpointId": "b7371050-21e6-47a4-b538-ff56d9aa2eb6",
          "cacheHitRate": 0.9292907054790169,
          "streamCancellation": true,
          "throughput": {
            "p50": 190,
            "p75": 152,
            "p90": 116,
            "p95": 95,
            "p99": 63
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
          "cacheHitRate": 0.8720318837096275,
          "streamCancellation": true,
          "throughput": {
            "p50": 92,
            "p75": 66,
            "p90": 46,
            "p95": 34,
            "p99": 20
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
          "cacheHitRate": 0.9815361248177537,
          "streamCancellation": true,
          "throughput": {
            "p50": 129,
            "p75": 95,
            "p90": 67,
            "p95": 54,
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
          "cacheHitRate": 0.9138145534662806,
          "streamCancellation": true,
          "throughput": {
            "p50": 209,
            "p75": 169,
            "p90": 119,
            "p95": 85,
            "p99": 36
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
          "cacheHitRate": 0.9409021548008494,
          "streamCancellation": true,
          "throughput": {
            "p50": 165,
            "p75": 120,
            "p90": 82,
            "p95": 65.55,
            "p99": 40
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
          "cacheHitRate": 0.7003633991729316,
          "streamCancellation": true,
          "throughput": {
            "p50": 293,
            "p75": 167.75,
            "p90": 97,
            "p95": 71,
            "p99": 31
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
          "cacheHitRate": 0.8227889091260907,
          "streamCancellation": true,
          "throughput": {
            "p50": 267,
            "p75": 182.75,
            "p90": 107,
            "p95": 72,
            "p99": 38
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
          "cacheHitRate": 0.8277255316354976,
          "streamCancellation": true,
          "throughput": {
            "p50": 620,
            "p75": 350,
            "p90": 199,
            "p95": 137,
            "p99": 66.52
          }
        }
      ]
    },
    {
      "id": "tencent/hy4-flash",
      "name": "Hy4 flash",
      "rank": 2,
      "volume": "20.7T",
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
          "cacheHitRate": 0.9287650939938781,
          "streamCancellation": false,
          "throughput": {
            "p50": 34,
            "p75": 21,
            "p90": 13,
            "p95": 9,
            "p99": 4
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
          "status": -2,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "1a4770db-a3a3-4d0e-813c-b5629907b015",
          "cacheHitRate": 0.7571469854030014,
          "streamCancellation": true,
          "throughput": {
            "p50": 110,
            "p75": 98,
            "p90": 57,
            "p95": 34,
            "p99": 14.91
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
          "endpointId": "8dee4320-32c8-4df8-93ba-34bcd2918058",
          "cacheHitRate": 0.8405433305125636,
          "streamCancellation": true,
          "throughput": {
            "p50": 53,
            "p75": 43,
            "p90": 34,
            "p95": 28,
            "p99": 17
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
          "cacheHitRate": 0.9455158725876673,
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
      "id": "deepseek/deepseek-v4.1-flash",
      "name": "DeepSeek V4.1 Flash",
      "rank": 3,
      "volume": "13.2T",
      "endpoints": [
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
          "endpointId": "e60ec254-043a-4595-845a-8ffaa1de3d9a",
          "cacheHitRate": 0.9009332655854719,
          "streamCancellation": true,
          "throughput": {
            "p50": 184,
            "p75": 138,
            "p90": 104,
            "p95": 85,
            "p99": 46.91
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
          "cacheHitRate": 0.9114118147164576,
          "streamCancellation": true,
          "throughput": {
            "p50": 142,
            "p75": 109,
            "p90": 87,
            "p95": 75,
            "p99": 56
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
          "cacheHitRate": 0.8667842445890699,
          "streamCancellation": true,
          "throughput": {
            "p50": 107,
            "p75": 91,
            "p90": 77,
            "p95": 68,
            "p99": 54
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
          "cacheHitRate": 0.9445394714801766,
          "streamCancellation": true,
          "throughput": {
            "p50": 54,
            "p75": 45,
            "p90": 34,
            "p95": 27,
            "p99": 15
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
          "cacheHitRate": 0.8781033383962075,
          "streamCancellation": false,
          "throughput": {
            "p50": 219,
            "p75": 166.75,
            "p90": 113,
            "p95": 93,
            "p99": 57.23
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
          "cacheHitRate": 0.8830694621672825,
          "streamCancellation": true,
          "throughput": {
            "p50": 185,
            "p75": 128,
            "p90": 84,
            "p95": 66,
            "p99": 41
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
          "cacheHitRate": 0.8630820857122526,
          "streamCancellation": true,
          "throughput": {
            "p50": 106,
            "p75": 86,
            "p90": 66,
            "p95": 56,
            "p99": 35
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
          "cacheHitRate": 0.8617320974662784,
          "streamCancellation": true,
          "throughput": {
            "p50": 218,
            "p75": 156,
            "p90": 114,
            "p95": 95,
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
          "endpointId": "519706ce-5bef-4de6-a755-71cc3c3ac632",
          "cacheHitRate": 0.8860038828445271,
          "streamCancellation": true,
          "throughput": {
            "p50": 73,
            "p75": 47,
            "p90": 34,
            "p95": 28,
            "p99": 20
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
          "cacheHitRate": 0.894678967200163,
          "streamCancellation": true,
          "throughput": {
            "p50": 187,
            "p75": 148,
            "p90": 107,
            "p95": 86,
            "p99": 49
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
          "endpointId": "dac120e6-b2d2-44d4-8698-07844c6b84da",
          "cacheHitRate": 0.8216561667186875,
          "streamCancellation": true,
          "throughput": {
            "p50": 71,
            "p75": 56,
            "p90": 38,
            "p95": 22.8,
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
          "endpointId": "d1f43d02-0a4e-4ada-8b10-402652b8628f",
          "cacheHitRate": 0.9114534887202275,
          "streamCancellation": false,
          "throughput": {
            "p50": 109,
            "p75": 77,
            "p90": 54,
            "p95": 45,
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
          "cacheHitRate": 0.9318660651822946,
          "streamCancellation": true,
          "throughput": {
            "p50": 180,
            "p75": 141,
            "p90": 107,
            "p95": 88,
            "p99": 55.91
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
          "cacheHitRate": 0.931150621781647,
          "streamCancellation": true,
          "throughput": {
            "p50": 152,
            "p75": 118,
            "p90": 87,
            "p95": 72,
            "p99": 47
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
          "endpointId": "a7390b74-5de0-4826-90c2-511f1da016e1",
          "cacheHitRate": 0.9009701449337562,
          "streamCancellation": true,
          "throughput": {
            "p50": 150,
            "p75": 113,
            "p90": 85,
            "p95": 71,
            "p99": 47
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
          "cacheHitRate": 0.5369515385556727,
          "streamCancellation": true,
          "throughput": {
            "p50": 103,
            "p75": 60,
            "p90": 41,
            "p95": 35,
            "p99": 26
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
          "cacheHitRate": 0.768272314287899,
          "streamCancellation": true,
          "throughput": {
            "p50": 125,
            "p75": 95,
            "p90": 74,
            "p95": 58,
            "p99": 15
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
          "endpointId": "1fa7d47c-b547-4f22-87c0-d9aab3e13aea",
          "cacheHitRate": 0.8133750190505951,
          "streamCancellation": true,
          "throughput": {
            "p50": 54,
            "p75": 32,
            "p90": 26.2,
            "p95": 22,
            "p99": 13.62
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
          "cacheHitRate": 0.9366057497514394,
          "streamCancellation": true,
          "throughput": {
            "p50": 177,
            "p75": 130,
            "p90": 91,
            "p95": 70,
            "p99": 41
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
          "cacheHitRate": 0.9114568820709008,
          "streamCancellation": true,
          "throughput": {
            "p50": 150,
            "p75": 112,
            "p90": 77,
            "p95": 61,
            "p99": 30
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
          "status": -2,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "a9b0a3f0-5033-42b4-8a2c-465d7655ad88",
          "cacheHitRate": 0.8073430002397689,
          "streamCancellation": true,
          "throughput": {
            "p50": 155,
            "p75": 85.25,
            "p90": 51.3,
            "p95": 36,
            "p99": 16.61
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
          "cacheHitRate": 0.8100893808846019,
          "streamCancellation": false,
          "throughput": {
            "p50": 92,
            "p75": 74,
            "p90": 56,
            "p95": 46,
            "p99": 27.57
          }
        },
        {
          "provider": "Baidu",
          "tag": "baidu/fp8",
          "tier": null,
          "rates": [
            0.3,
            0.006,
            1.2
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "6cadd6c2-cfae-47ac-8997-c79825bd9047",
          "cacheHitRate": 0.5958790894576376,
          "streamCancellation": true,
          "throughput": {
            "p50": 69,
            "p75": 47,
            "p90": 34,
            "p95": 28.25,
            "p99": 21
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
          "cacheHitRate": 0.8840118421714703,
          "streamCancellation": true,
          "throughput": {
            "p50": 206,
            "p75": 152,
            "p90": 107,
            "p95": 82,
            "p99": 43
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
          "cacheHitRate": 0.9000398545733834,
          "streamCancellation": true,
          "throughput": {
            "p50": 293,
            "p75": 220,
            "p90": 159,
            "p95": 121,
            "p99": 54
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
          "cacheHitRate": 0.6279073483302234,
          "streamCancellation": false,
          "throughput": {
            "p50": 37,
            "p75": 30.5,
            "p90": 23,
            "p95": 19,
            "p99": 16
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
          "cacheHitRate": 0.6387954210349748,
          "streamCancellation": true,
          "throughput": {
            "p50": 178,
            "p75": 117,
            "p90": 82.4,
            "p95": 66.2,
            "p99": 47.52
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
          "cacheHitRate": 0.8879907377666415,
          "streamCancellation": true,
          "throughput": {
            "p50": 203,
            "p75": 148,
            "p90": 103,
            "p95": 79,
            "p99": 45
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
          "cacheHitRate": 0.9217545861967245,
          "streamCancellation": true,
          "throughput": {
            "p50": 211,
            "p75": 155,
            "p90": 108,
            "p95": 81,
            "p99": 34.91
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
          "cacheHitRate": 0.9173059337259223,
          "streamCancellation": true,
          "throughput": {
            "p50": 176,
            "p75": 144,
            "p90": 110,
            "p95": 84.55,
            "p99": 36.91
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
          "cacheHitRate": 0.9243942546941402,
          "streamCancellation": true,
          "throughput": {
            "p50": 175,
            "p75": 122,
            "p90": 83,
            "p95": 66,
            "p99": 39.26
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
          "cacheHitRate": 0.8890453778145536,
          "streamCancellation": true,
          "throughput": {
            "p50": 275,
            "p75": 197,
            "p90": 151,
            "p95": 122,
            "p99": 63.91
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
          "cacheHitRate": 0.9184614233170411,
          "streamCancellation": true,
          "throughput": {
            "p50": 229,
            "p75": 155,
            "p90": 113,
            "p95": 84.45,
            "p99": 43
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
          "cacheHitRate": 0.9207029832296573,
          "streamCancellation": true,
          "throughput": {
            "p50": 224,
            "p75": 152,
            "p90": 117,
            "p95": 94,
            "p99": 52.26
          }
        }
      ]
    },
    {
      "id": "z-ai/glm-5.3-flash",
      "name": "GLM 5.3 Flash",
      "rank": 4,
      "volume": "11.1T",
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
          "cacheHitRate": 0.8162710816134737,
          "streamCancellation": true,
          "throughput": {
            "p50": 88,
            "p75": 64,
            "p90": 42,
            "p95": 31,
            "p99": 17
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
          "endpointId": "0924c011-4abd-42ef-a8fe-92e66918796a",
          "cacheHitRate": 0.8879793591222878,
          "streamCancellation": false,
          "throughput": {
            "p50": 71,
            "p75": 58,
            "p90": 44,
            "p95": 35,
            "p99": 20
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
          "cacheHitRate": 0.8611233126242704,
          "streamCancellation": true,
          "throughput": {
            "p50": 147,
            "p75": 106,
            "p90": 63,
            "p95": 40,
            "p99": 17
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
          "cacheHitRate": 0.4159335496455793,
          "streamCancellation": false,
          "throughput": {
            "p50": 26,
            "p75": 16,
            "p90": 11.4,
            "p95": 10.1,
            "p99": 5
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
          "cacheHitRate": 0.7826608525123927,
          "streamCancellation": true,
          "throughput": {
            "p50": 140,
            "p75": 101,
            "p90": 66,
            "p95": 45,
            "p99": 18
          }
        },
        {
          "provider": "Cohere",
          "tag": "cohere/nvfp4",
          "tier": null,
          "rates": [
            0.075,
            0.02,
            0.2
          ],
          "status": 0,
          "quantization": "nvfp4",
          "privacy": "private",
          "endpointId": "d3f43587-c8e3-4a3d-897a-5a74ec4cae25",
          "cacheHitRate": 0.8877244923369576,
          "streamCancellation": true,
          "throughput": {
            "p50": 159,
            "p75": 102,
            "p90": 69,
            "p95": 52,
            "p99": 33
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
          "cacheHitRate": 0.914593485670556,
          "streamCancellation": true,
          "throughput": {
            "p50": 142,
            "p75": 110,
            "p90": 81,
            "p95": 66,
            "p99": 46.78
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
          "cacheHitRate": 0.7721314329825529,
          "streamCancellation": true,
          "throughput": {
            "p50": 46,
            "p75": 29,
            "p90": 19,
            "p95": 15,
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
          "endpointId": "7e1222fc-b9ab-4299-b75a-dd80e1ccd206",
          "cacheHitRate": 0.5754627805258095,
          "streamCancellation": true,
          "throughput": {
            "p50": 74,
            "p75": 56,
            "p90": 45,
            "p95": 33,
            "p99": 15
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
          "endpointId": "49ac1aa8-9ae7-4212-b505-ef0e91dfc9d7",
          "cacheHitRate": 0.8367340108848708,
          "streamCancellation": true,
          "throughput": {
            "p50": 64,
            "p75": 45,
            "p90": 35,
            "p95": 30,
            "p99": 22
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
          "endpointId": "132d6a0f-aa11-4dfb-8b08-15783ea353c1",
          "cacheHitRate": 0.8833252240987963,
          "streamCancellation": true,
          "throughput": {
            "p50": 108,
            "p75": 74,
            "p90": 47,
            "p95": 34,
            "p99": 15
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
          "cacheHitRate": 0.4449655651587859,
          "streamCancellation": false,
          "throughput": {
            "p50": 54,
            "p75": 39,
            "p90": 36,
            "p95": 34,
            "p99": 26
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
          "cacheHitRate": 0.9053146201944352,
          "streamCancellation": true,
          "throughput": {
            "p50": 108,
            "p75": 83,
            "p90": 63,
            "p95": 52,
            "p99": 33.91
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
          "cacheHitRate": 0.9206724661082988,
          "streamCancellation": true,
          "throughput": {
            "p50": 101,
            "p75": 71,
            "p90": 50,
            "p95": 40.75,
            "p99": 27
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
          "cacheHitRate": 0.8915907237486824,
          "streamCancellation": true,
          "throughput": {
            "p50": 105,
            "p75": 74,
            "p90": 45,
            "p95": 32,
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
          "endpointId": "8e427c3a-c460-4db7-a40f-227b6d2ed05a",
          "cacheHitRate": 0.8249852308753602,
          "streamCancellation": true,
          "throughput": {
            "p50": 140,
            "p75": 97,
            "p90": 60,
            "p95": 40,
            "p99": 9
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
          "status": -5,
          "quantization": "nvfp4",
          "privacy": "private",
          "endpointId": "107375f6-fb9f-4dd5-bbdf-fa7957caabab",
          "cacheHitRate": 0.8065670793856636,
          "streamCancellation": true,
          "throughput": {
            "p50": 2,
            "p75": 1.75,
            "p90": 1,
            "p95": 1,
            "p99": 1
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
          "cacheHitRate": 0.8895619403843014,
          "streamCancellation": false,
          "throughput": {
            "p50": 156,
            "p75": 110,
            "p90": 76,
            "p95": 60,
            "p99": 32.91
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
          "cacheHitRate": 0.9390496263137911,
          "streamCancellation": true,
          "throughput": {
            "p50": 146.5,
            "p75": 107,
            "p90": 79,
            "p95": 62,
            "p99": 23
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
          "cacheHitRate": 0.799584311002797,
          "streamCancellation": true,
          "throughput": {
            "p50": 89,
            "p75": 69,
            "p90": 50,
            "p95": 35,
            "p99": 18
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
          "cacheHitRate": 0.8619754995923459,
          "streamCancellation": true,
          "throughput": {
            "p50": 138,
            "p75": 99,
            "p90": 72,
            "p95": 58,
            "p99": 33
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
          "cacheHitRate": 0.3516919012215035,
          "streamCancellation": true,
          "throughput": {
            "p50": 41,
            "p75": 33,
            "p90": 21.8,
            "p95": 15.6,
            "p99": 6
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
          "status": -2,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "9ef14aca-3683-430e-8a01-ad33cccc7a72",
          "cacheHitRate": 0.9271492231697166,
          "streamCancellation": false,
          "throughput": {
            "p50": 135,
            "p75": 61.5,
            "p90": 22,
            "p95": 14,
            "p99": 4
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
          "endpointId": "fbae3257-3d0f-42a6-a0f2-421e45ec856d",
          "cacheHitRate": 0.6427737253971489,
          "streamCancellation": false,
          "throughput": {
            "p50": 141.5,
            "p75": 90,
            "p90": 58.3,
            "p95": 47.2,
            "p99": 23.87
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
          "cacheHitRate": 0.9592077821714808,
          "streamCancellation": false,
          "throughput": {
            "p50": 188,
            "p75": 156,
            "p90": 87,
            "p95": 55.7,
            "p99": 22.34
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
          "cacheHitRate": 0.8804123674071238,
          "streamCancellation": true,
          "throughput": {
            "p50": 107,
            "p75": 75,
            "p90": 53,
            "p95": 41,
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
          "endpointId": "a2e983c1-2f37-48eb-b931-1d0e6e8d89c5",
          "cacheHitRate": 0.8914167588492856,
          "streamCancellation": true,
          "throughput": {
            "p50": 91,
            "p75": 60,
            "p90": 42,
            "p95": 34,
            "p99": 22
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
          "endpointId": "516713c5-3500-49b4-88c6-6b342b2c800c",
          "cacheHitRate": 0.7468444790847283,
          "streamCancellation": true,
          "throughput": {
            "p50": 175,
            "p75": 127,
            "p90": 85,
            "p95": 66,
            "p99": 32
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
          "cacheHitRate": 0.8880102393677042,
          "streamCancellation": true,
          "throughput": {
            "p50": 136,
            "p75": 108,
            "p90": 80,
            "p95": 65,
            "p99": 42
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
          "cacheHitRate": 0.7392088804394503,
          "streamCancellation": true,
          "throughput": {
            "p50": 120,
            "p75": 82,
            "p90": 56,
            "p95": 42,
            "p99": 20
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
          "cacheHitRate": 0.6145336464313803,
          "streamCancellation": true,
          "throughput": {
            "p50": 134,
            "p75": 101,
            "p90": 74,
            "p95": 60,
            "p99": 34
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
          "cacheHitRate": 0.8434950522760033,
          "streamCancellation": true,
          "throughput": {
            "p50": 131,
            "p75": 83,
            "p90": 53,
            "p95": 39,
            "p99": 21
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
          "cacheHitRate": 0.8466557828411184,
          "streamCancellation": true,
          "throughput": {
            "p50": 39,
            "p75": 33,
            "p90": 25,
            "p95": 19,
            "p99": 10
          }
        },
        {
          "provider": "Inceptron",
          "tag": "inceptron/fp8",
          "tier": null,
          "rates": [
            0.16,
            0.05,
            0.45
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "ab94d8f1-6d0e-4f86-9951-c8bbf2b5a562",
          "cacheHitRate": 0.7461928887814695,
          "streamCancellation": false,
          "throughput": {
            "p50": 104,
            "p75": 55,
            "p90": 27,
            "p95": 16,
            "p99": 8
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
          "status": -2,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "4557c192-2c06-426e-ba9f-acfcee110c42",
          "cacheHitRate": 0.955784314271885,
          "streamCancellation": true,
          "throughput": {
            "p50": 8,
            "p75": 5,
            "p90": 3,
            "p95": 2,
            "p99": 1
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
          "status": -2,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "4ac6be6b-0e23-4957-a4c4-b556defbecfb",
          "cacheHitRate": 0.905804766705264,
          "streamCancellation": true,
          "throughput": {
            "p50": 8,
            "p75": 5,
            "p90": 3,
            "p95": 2,
            "p99": 1.02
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
          "cacheHitRate": 0.8561141294613267,
          "streamCancellation": true,
          "throughput": {
            "p50": 220,
            "p75": 165,
            "p90": 107,
            "p95": 80,
            "p99": 45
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
          "cacheHitRate": 0.5334705728130503,
          "streamCancellation": true,
          "throughput": {
            "p50": 217,
            "p75": 150,
            "p90": 100.2,
            "p95": 74.1,
            "p99": 27.82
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
          "cacheHitRate": 0.5431607317609647,
          "streamCancellation": true,
          "throughput": {
            "p50": 166,
            "p75": 123,
            "p90": 85,
            "p95": 63,
            "p99": 25
          }
        }
      ]
    },
    {
      "id": "minimax/minimax-m3.1-flash",
      "name": "MiniMax M3.1 Flash",
      "rank": 5,
      "volume": "4.95T",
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
          "endpointId": "1673eb0e-30e5-47ba-9924-00bf8131f9b0",
          "cacheHitRate": 0.9141627899402393,
          "streamCancellation": false,
          "throughput": {
            "p50": 213,
            "p75": 140,
            "p90": 102,
            "p95": 84,
            "p99": 47.91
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
          "endpointId": "a7806784-eb1e-4d92-a139-1a31ce0034b8",
          "cacheHitRate": 0.9069490687002106,
          "streamCancellation": true,
          "throughput": {
            "p50": 211,
            "p75": 162,
            "p90": 118,
            "p95": 88,
            "p99": 36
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
          "cacheHitRate": 0.8426184752300679,
          "streamCancellation": true,
          "throughput": {
            "p50": 99,
            "p75": 82,
            "p90": 71,
            "p95": 64,
            "p99": 37.27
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
          "cacheHitRate": 0.8533504370869524,
          "streamCancellation": true,
          "throughput": {
            "p50": 33,
            "p75": 14,
            "p90": 7,
            "p95": 5,
            "p99": 3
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
          "cacheHitRate": 0.8782412401341245,
          "streamCancellation": true,
          "throughput": {
            "p50": 172,
            "p75": 122.5,
            "p90": 89,
            "p95": 73.7,
            "p99": 54.94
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
          "cacheHitRate": 0.9273226639144472,
          "streamCancellation": false,
          "throughput": {
            "p50": 154,
            "p75": 91,
            "p90": 51.2,
            "p95": 36,
            "p99": 22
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
          "cacheHitRate": 0.7124517129978825,
          "streamCancellation": false,
          "throughput": {
            "p50": 65,
            "p75": 32,
            "p90": 17,
            "p95": 12,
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
          "endpointId": "c23050de-e072-4c61-81a5-df71513dd477",
          "cacheHitRate": 0.8600213124724503,
          "streamCancellation": true,
          "throughput": {
            "p50": 186,
            "p75": 127.25,
            "p90": 83,
            "p95": 70.45,
            "p99": 59.18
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
          "cacheHitRate": 0.912676987986122,
          "streamCancellation": true,
          "throughput": {
            "p50": 182,
            "p75": 144,
            "p90": 99,
            "p95": 75.8,
            "p99": 49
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
          "cacheHitRate": 0.8484583731889243,
          "streamCancellation": true,
          "throughput": {
            "p50": 34,
            "p75": 13,
            "p90": 7,
            "p95": 5,
            "p99": 2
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
          "cacheHitRate": 0.9230515223822704,
          "streamCancellation": true,
          "throughput": {
            "p50": 152,
            "p75": 122,
            "p90": 84,
            "p95": 59,
            "p99": 22
          }
        }
      ]
    },
    {
      "id": "z-ai/glm-5.3",
      "name": "GLM 5.3",
      "rank": 6,
      "volume": "4.48T",
      "endpoints": [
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
          "cacheHitRate": 0.8255195810533662,
          "streamCancellation": true,
          "throughput": {
            "p50": 72,
            "p75": 55,
            "p90": 45,
            "p95": 39,
            "p99": 29
          }
        },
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
          "endpointId": "a809e106-5f12-4333-ab6b-64d1e4f1d76a",
          "cacheHitRate": 0.9061510651059647,
          "streamCancellation": true,
          "throughput": {
            "p50": 94,
            "p75": 75,
            "p90": 58,
            "p95": 44,
            "p99": 19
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
          "endpointId": "1061ce74-29d3-48aa-9023-6cd65a1f4fef",
          "cacheHitRate": 0.9336316780946381,
          "streamCancellation": true,
          "throughput": {
            "p50": 83,
            "p75": 64,
            "p90": 46,
            "p95": 32,
            "p99": 12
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
          "endpointId": "11786268-f727-4553-928a-5b0d8033b513",
          "cacheHitRate": 0.9511853375139926,
          "streamCancellation": true,
          "throughput": {
            "p50": 93,
            "p75": 69,
            "p90": 50,
            "p95": 37,
            "p99": 15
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
          "cacheHitRate": 0.915376941444112,
          "streamCancellation": true,
          "throughput": {
            "p50": 94,
            "p75": 75,
            "p90": 60.1,
            "p95": 48,
            "p99": 18.91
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
          "cacheHitRate": 0.7860246403660288,
          "streamCancellation": true,
          "throughput": {
            "p50": 92,
            "p75": 65.75,
            "p90": 44,
            "p95": 35,
            "p99": 17.95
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
          "cacheHitRate": 0.9568423985518226,
          "streamCancellation": true,
          "throughput": {
            "p50": 66,
            "p75": 38,
            "p90": 25,
            "p95": 14,
            "p99": 3.8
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
          "cacheHitRate": 0.9038193962000977,
          "streamCancellation": false,
          "throughput": {
            "p50": 69,
            "p75": 48,
            "p90": 37,
            "p95": 31,
            "p99": 16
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
          "cacheHitRate": 0.8705002509448917,
          "streamCancellation": true,
          "throughput": {
            "p50": 83,
            "p75": 64,
            "p90": 50,
            "p95": 42,
            "p99": 23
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
          "cacheHitRate": 0.9373715831770398,
          "streamCancellation": true,
          "throughput": {
            "p50": 75,
            "p75": 42,
            "p90": 29,
            "p95": 24,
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
            1.82
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "4d67d501-6f88-4519-b572-320d1e451f9d",
          "cacheHitRate": 0.901678462627156,
          "streamCancellation": false,
          "throughput": {
            "p50": 68,
            "p75": 29,
            "p90": 14,
            "p95": 10,
            "p99": 5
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
          "cacheHitRate": 0.9106283062937985,
          "streamCancellation": true,
          "throughput": {
            "p50": 80,
            "p75": 60,
            "p90": 41,
            "p95": 31,
            "p99": 10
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
          "cacheHitRate": 0.8734202787778537,
          "streamCancellation": false,
          "throughput": {
            "p50": 77,
            "p75": 54,
            "p90": 45,
            "p95": 41,
            "p99": 33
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
          "cacheHitRate": 0.9180409495774321,
          "streamCancellation": false,
          "throughput": {
            "p50": 140,
            "p75": 116,
            "p90": 81,
            "p95": 59,
            "p99": 27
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
          "cacheHitRate": 0.6490918044219016,
          "streamCancellation": false,
          "throughput": {
            "p50": 38,
            "p75": 28,
            "p90": 21,
            "p95": 16,
            "p99": 11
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
          "cacheHitRate": 0.97555037646044,
          "streamCancellation": true,
          "throughput": {
            "p50": 109.5,
            "p75": 90.5,
            "p90": 58,
            "p95": 56.05,
            "p99": 33.54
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
          "cacheHitRate": 0.879785976964121,
          "streamCancellation": true,
          "throughput": {
            "p50": 71,
            "p75": 52,
            "p90": 41,
            "p95": 34,
            "p99": 18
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
          "cacheHitRate": 0.8742715727093299,
          "streamCancellation": true,
          "throughput": {
            "p50": 116,
            "p75": 78,
            "p90": 60,
            "p95": 52.55,
            "p99": 32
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
          "endpointId": "dfbc5aac-4913-4e88-94c1-94af625aadf9",
          "cacheHitRate": 0.9225519843214837,
          "streamCancellation": true,
          "throughput": {
            "p50": 69,
            "p75": 52,
            "p90": 42,
            "p95": 34,
            "p99": 15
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
          "cacheHitRate": 0.1969345046618627,
          "streamCancellation": false,
          "throughput": {
            "p50": 164,
            "p75": 78.25,
            "p90": 60.1,
            "p95": 58,
            "p99": 47.37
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
          "cacheHitRate": 0.8898930973820314,
          "streamCancellation": true,
          "throughput": {
            "p50": 177,
            "p75": 108,
            "p90": 66.4,
            "p95": 53,
            "p99": 35.04
          }
        },
        {
          "provider": "Inceptron",
          "tag": "inceptron/fp4",
          "tier": null,
          "rates": [
            1,
            0.0903,
            2.82
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "fcd269ed-cf26-4492-a7de-57bb66d6b3ea",
          "cacheHitRate": 0.9179427559394779,
          "streamCancellation": false,
          "throughput": {
            "p50": 98,
            "p75": 68,
            "p90": 33,
            "p95": 10,
            "p99": 6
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
          "provider": "River",
          "tag": "river",
          "tier": null,
          "rates": [
            1.12,
            0.13,
            3.52
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "508f732f-12b5-4398-a704-9fcd1b855fd5",
          "cacheHitRate": 0.720698977641272,
          "streamCancellation": false,
          "throughput": {
            "p50": 101,
            "p75": 76,
            "p90": 60,
            "p95": 52,
            "p99": 38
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
          "cacheHitRate": 0.6248422522957685,
          "streamCancellation": false,
          "throughput": {
            "p50": 62.5,
            "p75": 36.75,
            "p90": 24.1,
            "p95": 18.1,
            "p99": 5.44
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
          "cacheHitRate": 0.8588845257112263,
          "streamCancellation": true,
          "throughput": {
            "p50": 85,
            "p75": 57,
            "p90": 47,
            "p95": 42,
            "p99": 25.98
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
          "endpointId": "235a0f49-0546-4324-a5f1-e4f21d824302",
          "cacheHitRate": 0.8576625413869129,
          "streamCancellation": true,
          "throughput": {
            "p50": 83,
            "p75": 71,
            "p90": 58,
            "p95": 48,
            "p99": 31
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
          "cacheHitRate": 0.07719729872216503,
          "streamCancellation": true,
          "throughput": {
            "p50": 53,
            "p75": 31,
            "p90": 24,
            "p95": 19,
            "p99": 7.07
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
          "cacheHitRate": 0.5144871688711011,
          "streamCancellation": false,
          "throughput": {
            "p50": 23.5,
            "p75": 12,
            "p90": 6,
            "p95": 4,
            "p99": 2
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
          "cacheHitRate": 0.6492742072732858,
          "streamCancellation": false,
          "throughput": {
            "p50": 54,
            "p75": 31,
            "p90": 18.8,
            "p95": 14.1,
            "p99": 7.74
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
          "cacheHitRate": 0.9284982146709612,
          "streamCancellation": true,
          "throughput": {
            "p50": 109.5,
            "p75": 75,
            "p90": 51,
            "p95": 41,
            "p99": 24.51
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
          "cacheHitRate": 0.8845083590714403,
          "streamCancellation": false,
          "throughput": {
            "p50": 126,
            "p75": 92.5,
            "p90": 62,
            "p95": 40,
            "p99": 11.82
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
          "cacheHitRate": 0.7751342555126328,
          "streamCancellation": true,
          "throughput": {
            "p50": 96,
            "p75": 70.5,
            "p90": 48,
            "p95": 44,
            "p99": 29.72
          }
        },
        {
          "provider": "Reka",
          "tag": "reka",
          "tier": null,
          "rates": [
            1.4,
            0.26,
            4.4
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "d99be598-65f7-4ff0-9c18-92be7290f06e",
          "cacheHitRate": 0.49422206310234257,
          "streamCancellation": true,
          "throughput": {
            "p50": 68,
            "p75": 57,
            "p90": 43.1,
            "p95": 37.55,
            "p99": 26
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
          "cacheHitRate": 0.9471148631243611,
          "streamCancellation": true,
          "throughput": {
            "p50": 117,
            "p75": 86,
            "p90": 71,
            "p95": 62,
            "p99": 41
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
          "cacheHitRate": 0.8946599552378551,
          "streamCancellation": true,
          "throughput": {
            "p50": 119,
            "p75": 92,
            "p90": 73,
            "p95": 60.2,
            "p99": 19.24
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
          "cacheHitRate": 0.9284702063983252,
          "streamCancellation": true,
          "throughput": {
            "p50": 108,
            "p75": 79,
            "p90": 61,
            "p95": 53,
            "p99": 33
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
          "cacheHitRate": 0.86987733149153,
          "streamCancellation": true,
          "throughput": {
            "p50": 103,
            "p75": 70,
            "p90": 57,
            "p95": 48,
            "p99": 32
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
          "cacheHitRate": 0.9857348961496513,
          "streamCancellation": true,
          "throughput": {
            "p50": 79,
            "p75": 57,
            "p90": 40,
            "p95": 29,
            "p99": 15.92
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
          "cacheHitRate": 0.8544289619848434,
          "streamCancellation": true,
          "throughput": {
            "p50": 75,
            "p75": 54,
            "p90": 37,
            "p95": 29,
            "p99": 17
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
          "cacheHitRate": 0.9723398158195997,
          "streamCancellation": true,
          "throughput": {
            "p50": 106,
            "p75": 82,
            "p90": 50,
            "p95": 20.15,
            "p99": 9.43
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
          "status": -2,
          "quantization": "nvfp4",
          "privacy": "private",
          "endpointId": "8d1d52b9-bf8e-4537-965e-46eba83fd1de",
          "cacheHitRate": 0.7514204343813936,
          "streamCancellation": false,
          "throughput": {
            "p50": 93,
            "p75": 41,
            "p90": 9,
            "p95": 5,
            "p99": 2.16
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
          "cacheHitRate": 0.9881286268238427,
          "streamCancellation": false,
          "throughput": {
            "p50": 73,
            "p75": 36,
            "p90": 18,
            "p95": 12.6,
            "p99": 6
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
          "cacheHitRate": 0.9081472926725916,
          "streamCancellation": false,
          "throughput": {
            "p50": 75,
            "p75": 41.25,
            "p90": 31,
            "p95": 29,
            "p99": 27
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
          "cacheHitRate": 0.936290019549005,
          "streamCancellation": true,
          "throughput": {
            "p50": 130,
            "p75": 99,
            "p90": 75,
            "p95": 66,
            "p99": 48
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
          "cacheHitRate": 0.7301726560887785,
          "streamCancellation": true,
          "throughput": {
            "p50": 129,
            "p75": 100,
            "p90": 73.4,
            "p95": 52.2,
            "p99": 31.92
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
          "endpointId": "ad891376-6279-4fcd-8ffe-e1407c9fdadc",
          "cacheHitRate": 0.3752457340567744,
          "streamCancellation": true,
          "throughput": {
            "p50": 126,
            "p75": 93,
            "p90": 67,
            "p95": 46,
            "p99": 16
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
          "cacheHitRate": 0.9835349398078115,
          "streamCancellation": true,
          "throughput": {
            "p50": 113,
            "p75": 79,
            "p90": 59.8,
            "p95": 42.2,
            "p99": 8.84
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
          "cacheHitRate": 0.8611248811819193,
          "streamCancellation": true,
          "throughput": {
            "p50": 249.5,
            "p75": 112.75,
            "p90": 74,
            "p95": 57.95,
            "p99": 37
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
          "cacheHitRate": 0.8242186764399877,
          "streamCancellation": true,
          "throughput": {
            "p50": 232,
            "p75": 119,
            "p90": 73,
            "p95": 53.95,
            "p99": 34.96
          }
        }
      ]
    },
    {
      "id": "moonshotai/kimi-k3.1-pro",
      "name": "Kimi K3.1 Pro",
      "rank": 7,
      "volume": "4.37T",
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
          "cacheHitRate": 0.6823470269339541,
          "streamCancellation": true,
          "throughput": {
            "p50": 63,
            "p75": 36,
            "p90": 18,
            "p95": 12,
            "p99": 6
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
          "endpointId": "9dc2f681-3df0-4f3c-b8f4-5fb564629c5b",
          "cacheHitRate": 0.9195513111270114,
          "streamCancellation": true,
          "throughput": {
            "p50": 98,
            "p75": 77,
            "p90": 52,
            "p95": 37,
            "p99": 14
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
          "cacheHitRate": 0.7726989377461616,
          "streamCancellation": true,
          "throughput": {
            "p50": 61,
            "p75": 38,
            "p90": 19,
            "p95": 7,
            "p99": 1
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
          "cacheHitRate": 0.8680112731045944,
          "streamCancellation": true,
          "throughput": {
            "p50": 62,
            "p75": 37,
            "p90": 18,
            "p95": 13,
            "p99": 2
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
          "endpointId": "40360a75-4e6f-4d46-ba10-9540881c35a4",
          "cacheHitRate": 0.7948738154161897,
          "streamCancellation": false,
          "throughput": {
            "p50": 64,
            "p75": 41,
            "p90": 20,
            "p95": 11,
            "p99": 3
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
          "cacheHitRate": 0.843793295538612,
          "streamCancellation": false,
          "throughput": {
            "p50": 64,
            "p75": 49,
            "p90": 38,
            "p95": 31,
            "p99": 18.25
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
          "cacheHitRate": 0.9164139454295241,
          "streamCancellation": true,
          "throughput": {
            "p50": 53,
            "p75": 41,
            "p90": 31,
            "p95": 26,
            "p99": 16.22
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
          "endpointId": "2cb99d93-8f72-47e1-8d8e-6fc3e43ff529",
          "cacheHitRate": 0.8265736021491877,
          "streamCancellation": false,
          "throughput": {
            "p50": 60,
            "p75": 50,
            "p90": 35,
            "p95": 23,
            "p99": 12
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
          "cacheHitRate": 0.7706135779858803,
          "streamCancellation": true,
          "throughput": {
            "p50": 69,
            "p75": 47.75,
            "p90": 37.1,
            "p95": 33,
            "p99": 23.91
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
          "cacheHitRate": 0.9110410071084302,
          "streamCancellation": true,
          "throughput": {
            "p50": 108,
            "p75": 79,
            "p90": 49,
            "p95": 31,
            "p99": 13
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
          "cacheHitRate": 0.8972024936097619,
          "streamCancellation": true,
          "throughput": {
            "p50": 83,
            "p75": 63,
            "p90": 40,
            "p95": 25,
            "p99": 8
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
          "cacheHitRate": 0.9043508601781016,
          "streamCancellation": true,
          "throughput": {
            "p50": 79,
            "p75": 56,
            "p90": 31,
            "p95": 18,
            "p99": 6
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
          "cacheHitRate": 0.8357638307588899,
          "streamCancellation": true,
          "throughput": {
            "p50": 53,
            "p75": 45,
            "p90": 37,
            "p95": 33,
            "p99": 23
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
          "cacheHitRate": 0.9077851805189571,
          "streamCancellation": true,
          "throughput": {
            "p50": 93,
            "p75": 56,
            "p90": 34,
            "p95": 26,
            "p99": 14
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
          "cacheHitRate": 0.6171547777623556,
          "streamCancellation": true,
          "throughput": {
            "p50": 55,
            "p75": 49,
            "p90": 42,
            "p95": 34,
            "p99": 25.56
          }
        },
        {
          "provider": "Nex AGI",
          "tag": "nex-agi/mxfp4",
          "tier": null,
          "rates": [
            2,
            0.2,
            10
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "logs",
          "endpointId": "22a5f649-fc8e-4e41-87cb-9fb43c637eef",
          "cacheHitRate": 0.9437450890826893,
          "streamCancellation": false,
          "throughput": {
            "p50": 82,
            "p75": 55,
            "p90": 33,
            "p95": 26,
            "p99": 14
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
          "cacheHitRate": 0.6655313505867372,
          "streamCancellation": true,
          "throughput": {
            "p50": 110,
            "p75": 91,
            "p90": 67,
            "p95": 54,
            "p99": 33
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
          "cacheHitRate": 0.9518398912821177,
          "streamCancellation": false,
          "throughput": {
            "p50": 120.5,
            "p75": 97,
            "p90": 70,
            "p95": 56.25,
            "p99": 30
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
          "cacheHitRate": 0.9363379815768215,
          "streamCancellation": true,
          "throughput": {
            "p50": 53,
            "p75": 41,
            "p90": 26,
            "p95": 21,
            "p99": 13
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
          "cacheHitRate": 0.7509077437723783,
          "streamCancellation": false,
          "throughput": {
            "p50": 115,
            "p75": 86.25,
            "p90": 64,
            "p95": 52,
            "p99": 32.45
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
          "cacheHitRate": 0.8634622080122838,
          "streamCancellation": true,
          "throughput": {
            "p50": 89,
            "p75": 60,
            "p90": 40,
            "p95": 30,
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
          "cacheHitRate": 0.8553828298254355,
          "streamCancellation": true,
          "throughput": {
            "p50": 104,
            "p75": 84,
            "p90": 61,
            "p95": 45,
            "p99": 21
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
          "endpointId": "94e78ceb-ded1-4cce-b159-890b6b71c7d1",
          "cacheHitRate": 0.8892255994534608,
          "streamCancellation": false,
          "throughput": {
            "p50": 84,
            "p75": 56,
            "p90": 42,
            "p95": 32,
            "p99": 13.32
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
          "cacheHitRate": 0.8733492736795324,
          "streamCancellation": true,
          "throughput": {
            "p50": 42,
            "p75": 39,
            "p90": 36,
            "p95": 34,
            "p99": 25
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
          "cacheHitRate": 0.8372768707126806,
          "streamCancellation": true,
          "throughput": {
            "p50": 27,
            "p75": 23,
            "p90": 18,
            "p95": 15,
            "p99": 10
          }
        },
        {
          "provider": "Io Net",
          "tag": "io-net/fp4",
          "tier": null,
          "rates": [
            2.064,
            0.2236,
            10.32
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "712e92eb-deda-4b89-9124-128af11f1f9b",
          "cacheHitRate": 0.8568382685938064,
          "streamCancellation": true,
          "throughput": {
            "p50": 65,
            "p75": 53,
            "p90": 42.6,
            "p95": 34,
            "p99": 20.96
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
          "cacheHitRate": 0.857069978331914,
          "streamCancellation": false,
          "throughput": {
            "p50": 38,
            "p75": 32,
            "p90": 19.4,
            "p95": 14.2,
            "p99": 7.24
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
          "cacheHitRate": 0.9106344170827332,
          "streamCancellation": true,
          "throughput": {
            "p50": 87,
            "p75": 71,
            "p90": 49.6,
            "p95": 34.6,
            "p99": 16.38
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
          "cacheHitRate": 0.9451585835656183,
          "streamCancellation": true,
          "throughput": {
            "p50": 76,
            "p75": 54,
            "p90": 31,
            "p95": 18,
            "p99": 6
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
          "cacheHitRate": 0.9136974072252056,
          "streamCancellation": true,
          "throughput": {
            "p50": 82,
            "p75": 58,
            "p90": 31,
            "p95": 17,
            "p99": 6
          }
        },
        {
          "provider": "Nex AGI",
          "tag": "nex-agi/fast",
          "tier": "priority",
          "rates": [
            4,
            0.2,
            20
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "logs",
          "endpointId": "0a4c9122-f88c-4d39-bb02-4a6f8e90e4e5",
          "cacheHitRate": 0.5857221222052494,
          "streamCancellation": false,
          "throughput": {
            "p50": 88,
            "p75": 81.5,
            "p90": 70.4,
            "p95": 45,
            "p99": 21.42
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
          "cacheHitRate": 0.934552428558159,
          "streamCancellation": false,
          "throughput": {
            "p50": 67,
            "p75": 32.5,
            "p90": 22.9,
            "p95": 18.95,
            "p99": 15.74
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
          "cacheHitRate": 0.5966256084079172,
          "streamCancellation": true,
          "throughput": {
            "p50": 53,
            "p75": 35,
            "p90": 23,
            "p95": 18,
            "p99": 12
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
          "cacheHitRate": 0.9246368190876633,
          "streamCancellation": false,
          "throughput": {
            "p50": 108,
            "p75": 83,
            "p90": 59,
            "p95": 47,
            "p99": 27.45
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
          "cacheHitRate": 0.8870579379660405,
          "streamCancellation": false,
          "throughput": {
            "p50": 70.5,
            "p75": 51,
            "p90": 26.2,
            "p95": 18.55,
            "p99": 8.31
          }
        }
      ]
    },
    {
      "id": "nvidia/nemotron-3-ultra-550b-a55b:free",
      "name": "Nemotron 3 Ultra (free)",
      "rank": 8,
      "volume": "4.33T",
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
          "cacheHitRate": 0.8259048469695798,
          "streamCancellation": true,
          "throughput": {
            "p50": 38,
            "p75": 26,
            "p90": 16,
            "p95": 9,
            "p99": 2
          }
        }
      ]
    },
    {
      "id": "baidu/ernie-5.5-flash-preview:free",
      "name": "ERNIE-5.5-Flash-Preview (free)",
      "rank": 9,
      "volume": "2.91T",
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
          "cacheHitRate": 0.9018639455781631,
          "streamCancellation": true,
          "throughput": {
            "p50": 111,
            "p75": 57,
            "p90": 32,
            "p95": 23,
            "p99": 12
          }
        }
      ]
    },
    {
      "id": "deepseek/deepseek-v4-flash-0731",
      "name": "DeepSeek V4 Flash 0731",
      "rank": 10,
      "volume": "2.78T",
      "endpoints": [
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
          "endpointId": "7ff39bf4-2128-455b-b2b5-42e48371865e",
          "cacheHitRate": 0.5911760859240068,
          "streamCancellation": true,
          "throughput": {
            "p50": 80,
            "p75": 60,
            "p90": 50,
            "p95": 44,
            "p99": 34
          }
        },
        {
          "provider": "Cohere",
          "tag": "cohere/fp8",
          "tier": null,
          "rates": [
            0.0456,
            0.035,
            0.27
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "8c159387-cf23-4595-970c-589478abda17",
          "cacheHitRate": 0.6761697186288316,
          "streamCancellation": true,
          "throughput": {
            "p50": 155,
            "p75": 118,
            "p90": 85,
            "p95": 69,
            "p99": 32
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
          "status": -2,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "b8dd64fa-0427-4e72-9a66-3c348e4acc75",
          "cacheHitRate": 0.6493165882986777,
          "streamCancellation": true,
          "throughput": {
            "p50": 26,
            "p75": 8,
            "p90": 3.3,
            "p95": 1.15,
            "p99": 1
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
          "cacheHitRate": 0.5448490341525288,
          "streamCancellation": true,
          "throughput": {
            "p50": 68,
            "p75": 46,
            "p90": 28,
            "p95": 19,
            "p99": 11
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
          "cacheHitRate": 0.6446071154736849,
          "streamCancellation": true,
          "throughput": {
            "p50": 161,
            "p75": 122,
            "p90": 91,
            "p95": 73,
            "p99": 43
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
          "cacheHitRate": 0.5076573823134753,
          "streamCancellation": true,
          "throughput": {
            "p50": 75,
            "p75": 48,
            "p90": 29,
            "p95": 21,
            "p99": 12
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
          "cacheHitRate": 0.748099783040845,
          "streamCancellation": true,
          "throughput": {
            "p50": 178,
            "p75": 134,
            "p90": 109,
            "p95": 92,
            "p99": 55.91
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
          "cacheHitRate": 0.8018302130674881,
          "streamCancellation": true,
          "throughput": {
            "p50": 120.5,
            "p75": 95,
            "p90": 78,
            "p95": 68,
            "p99": 52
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
          "cacheHitRate": 0.46325784398429315,
          "streamCancellation": true,
          "throughput": {
            "p50": 120,
            "p75": 78,
            "p90": 51,
            "p95": 39,
            "p99": 23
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
          "cacheHitRate": 0.5054881955341081,
          "streamCancellation": true,
          "throughput": {
            "p50": 118,
            "p75": 67,
            "p90": 43,
            "p95": 35,
            "p99": 22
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
          "cacheHitRate": 0.7746018087828322,
          "streamCancellation": true,
          "throughput": {
            "p50": 143,
            "p75": 100,
            "p90": 71,
            "p95": 57,
            "p99": 33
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
          "cacheHitRate": 0.45209942162364797,
          "streamCancellation": true,
          "throughput": {
            "p50": 90,
            "p75": 69,
            "p90": 58,
            "p95": 52,
            "p99": 39.91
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
          "cacheHitRate": 0.5246509973553279,
          "streamCancellation": false,
          "throughput": {
            "p50": 11,
            "p75": 7,
            "p90": 6,
            "p95": 5,
            "p99": 4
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
          "cacheHitRate": 0.8374782714567279,
          "streamCancellation": true,
          "throughput": {
            "p50": 53,
            "p75": 43,
            "p90": 32,
            "p95": 25,
            "p99": 14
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
          "cacheHitRate": 0.7062164385961511,
          "streamCancellation": false,
          "throughput": {
            "p50": 99,
            "p75": 57,
            "p90": 35,
            "p95": 24,
            "p99": 11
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
          "cacheHitRate": 0.4700208256992735,
          "streamCancellation": true,
          "throughput": {
            "p50": 100,
            "p75": 79,
            "p90": 57,
            "p95": 42,
            "p99": 17.91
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
          "cacheHitRate": 0.7184783253405238,
          "streamCancellation": true,
          "throughput": {
            "p50": 37,
            "p75": 31,
            "p90": 27,
            "p95": 25,
            "p99": 21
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
          "cacheHitRate": 0.6579085719735561,
          "streamCancellation": true,
          "throughput": {
            "p50": 31,
            "p75": 27,
            "p90": 24,
            "p95": 22,
            "p99": 17.95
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
          "endpointId": "9c83b6fb-0614-4d50-b30b-123a09ba354a",
          "cacheHitRate": 0.5777414748390574,
          "streamCancellation": true,
          "throughput": {
            "p50": 77,
            "p75": 54,
            "p90": 34,
            "p95": 26.5,
            "p99": 14.6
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
          "cacheHitRate": 0.5915205000241106,
          "streamCancellation": false,
          "throughput": {
            "p50": 25,
            "p75": 20.5,
            "p90": 17,
            "p95": 14,
            "p99": 10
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
          "cacheHitRate": 0.8913142549887881,
          "streamCancellation": false,
          "throughput": {
            "p50": 96,
            "p75": 65,
            "p90": 49,
            "p95": 42.5,
            "p99": 27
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
          "cacheHitRate": 0.9057540989690649,
          "streamCancellation": false,
          "throughput": {
            "p50": 53,
            "p75": 44,
            "p90": 39,
            "p95": 36.75,
            "p99": 30.5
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
          "endpointId": "a50c19c5-10cf-488f-b9cc-10e88e429de1",
          "cacheHitRate": 0.381778532227752,
          "streamCancellation": true,
          "throughput": {
            "p50": 56,
            "p75": 46,
            "p90": 38.4,
            "p95": 34,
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
          "endpointId": "0e109a51-3bc0-4d63-bb6f-5ef2583dad5a",
          "cacheHitRate": 0.2999738776728738,
          "streamCancellation": true,
          "throughput": {
            "p50": 44,
            "p75": 34,
            "p90": 25,
            "p95": 19,
            "p99": 5.57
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
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "223c54e7-4db1-4098-980f-47741e7637ab",
          "cacheHitRate": 0.6949716093862846,
          "streamCancellation": true,
          "throughput": {
            "p50": 66,
            "p75": 52,
            "p90": 42,
            "p95": 36,
            "p99": 27
          }
        }
      ]
    },
    {
      "id": "nvidia/nemotron-3.5-super-vl:free",
      "name": "Nemotron 3.5 Super VL (free)",
      "rank": 11,
      "volume": "2.5T",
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
          "cacheHitRate": 0.8609827344446679,
          "streamCancellation": true,
          "throughput": {
            "p50": 99,
            "p75": 69,
            "p90": 43,
            "p95": 31.55,
            "p99": 13
          }
        }
      ]
    },
    {
      "id": "deepseek/deepseek-v4-flash",
      "name": "DeepSeek V4 Flash 0423",
      "rank": 12,
      "volume": "1.82T",
      "endpoints": [
        {
          "provider": "Relace",
          "tag": "relace/fp4",
          "tier": null,
          "rates": [
            0.05,
            0.05,
            0.45
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "f967eede-84b1-45f9-8c98-50f4feb2d8a8",
          "cacheHitRate": 0.7504424370689536,
          "streamCancellation": true,
          "throughput": {
            "p50": 184,
            "p75": 121,
            "p90": 73,
            "p95": 56,
            "p99": 33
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
          "cacheHitRate": 0.6215275909053766,
          "streamCancellation": true,
          "throughput": {
            "p50": 64,
            "p75": 51,
            "p90": 43,
            "p95": 38,
            "p99": 29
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
          "cacheHitRate": 0.6826207131655692,
          "streamCancellation": true,
          "throughput": {
            "p50": 70,
            "p75": 39,
            "p90": 28,
            "p95": 24,
            "p99": 19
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
          "cacheHitRate": 0.5105298106323547,
          "streamCancellation": true,
          "throughput": {
            "p50": 83,
            "p75": 58,
            "p90": 42,
            "p95": 35,
            "p99": 22.91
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
          "endpointId": "0e1551d3-81dd-4460-8d20-2377c799e90a",
          "cacheHitRate": 0.7519328480771307,
          "streamCancellation": true,
          "throughput": {
            "p50": 135,
            "p75": 105,
            "p90": 84,
            "p95": 72,
            "p99": 50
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
          "cacheHitRate": 0.6279476265531256,
          "streamCancellation": false,
          "throughput": {
            "p50": 112,
            "p75": 71.75,
            "p90": 55,
            "p95": 49,
            "p99": 36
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
          "cacheHitRate": 0.39103495526675697,
          "streamCancellation": true,
          "throughput": {
            "p50": 86,
            "p75": 62,
            "p90": 44,
            "p95": 35,
            "p99": 23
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
          "cacheHitRate": 0.26708799051501375,
          "streamCancellation": true,
          "throughput": {
            "p50": 78,
            "p75": 54,
            "p90": 38,
            "p95": 32,
            "p99": 22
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
          "status": -2,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "5609cd31-6dfa-4256-a82a-c6595f8b3526",
          "cacheHitRate": 0.30169572765875335,
          "streamCancellation": true,
          "throughput": {
            "p50": 13,
            "p75": 10,
            "p90": 9,
            "p95": 8,
            "p99": 5
          }
        },
        {
          "provider": "Baidu",
          "tag": "baidu/fp8",
          "tier": null,
          "rates": [
            0.14,
            0.028,
            0.28
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "fa22fe84-7ea9-49b0-a8eb-4d87ede9de31",
          "cacheHitRate": 0.45278865417750425,
          "streamCancellation": true,
          "throughput": {
            "p50": 118,
            "p75": 99,
            "p90": 75,
            "p95": 60,
            "p99": 44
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
          "cacheHitRate": 0.3499892437237384,
          "streamCancellation": true,
          "throughput": {
            "p50": 37,
            "p75": 22,
            "p90": 16,
            "p95": 13,
            "p99": 9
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
          "endpointId": "98376df9-af44-4693-8fb9-bb83b6f33118",
          "cacheHitRate": 0.21663084643578778,
          "streamCancellation": true,
          "throughput": {
            "p50": 72,
            "p75": 49,
            "p90": 36,
            "p95": 30,
            "p99": 20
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
          "cacheHitRate": 0.769264320113856,
          "streamCancellation": true,
          "throughput": {
            "p50": 95,
            "p75": 68,
            "p90": 47,
            "p95": 33,
            "p99": 21.08
          }
        }
      ]
    },
    {
      "id": "xiaomi/mimo-v2.6-flash",
      "name": "MiMo-V2.6-Flash",
      "rank": 13,
      "volume": "1.52T",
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
          "cacheHitRate": 0.09320988885468151,
          "streamCancellation": false,
          "throughput": {
            "p50": 18,
            "p75": 12,
            "p90": 9,
            "p95": 7,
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
          "endpointId": "11acf9dd-150f-425d-a435-0a977e7c212a",
          "cacheHitRate": 0.8751225054914782,
          "streamCancellation": true,
          "throughput": {
            "p50": 175,
            "p75": 122,
            "p90": 85,
            "p95": 65,
            "p99": 34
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
          "endpointId": "784c9d91-dce7-4a89-adc1-98960547e58e",
          "cacheHitRate": 0.7173079969678346,
          "streamCancellation": true,
          "throughput": {
            "p50": 174,
            "p75": 121,
            "p90": 80,
            "p95": 56.8,
            "p99": 18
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
          "cacheHitRate": 0.930577396876099,
          "streamCancellation": true,
          "throughput": {
            "p50": 59,
            "p75": 40,
            "p90": 26,
            "p95": 21,
            "p99": 13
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
          "cacheHitRate": 0.8356730742182165,
          "streamCancellation": true,
          "throughput": {
            "p50": 68,
            "p75": 45,
            "p90": 29,
            "p95": 22,
            "p99": 13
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
          "cacheHitRate": 0.9339935012119064,
          "streamCancellation": false,
          "throughput": {
            "p50": 28,
            "p75": 20,
            "p90": 12,
            "p95": 8,
            "p99": 3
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
          "endpointId": "db2974fc-c652-453b-a8b2-35e2d63de966",
          "cacheHitRate": 0.4529293759070763,
          "streamCancellation": true,
          "throughput": {
            "p50": 123,
            "p75": 68,
            "p90": 38,
            "p95": 27,
            "p99": 11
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
          "cacheHitRate": 0.45505271609517683,
          "streamCancellation": false,
          "throughput": {
            "p50": 36,
            "p75": 28,
            "p90": 23,
            "p95": 20,
            "p99": 16
          }
        }
      ]
    },
    {
      "id": "z-ai/glm-5.2",
      "name": "GLM 5.2",
      "rank": 14,
      "volume": "986B",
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
          "cacheHitRate": 0.8456143829461374,
          "streamCancellation": true,
          "throughput": {
            "p50": 113,
            "p75": 85,
            "p90": 63,
            "p95": 54,
            "p99": 34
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
          "cacheHitRate": 0.8942617984639842,
          "streamCancellation": true,
          "throughput": {
            "p50": 133,
            "p75": 97,
            "p90": 62,
            "p95": 42,
            "p99": 19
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
          "cacheHitRate": 0.9258254506148033,
          "streamCancellation": true,
          "throughput": {
            "p50": 123,
            "p75": 91,
            "p90": 57,
            "p95": 40,
            "p99": 20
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
          "cacheHitRate": 0.4756558703399304,
          "streamCancellation": true,
          "throughput": {
            "p50": 37,
            "p75": 24,
            "p90": 14,
            "p95": 10,
            "p99": 4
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
          "cacheHitRate": 0.8923858345962483,
          "streamCancellation": true,
          "throughput": {
            "p50": 39,
            "p75": 31,
            "p90": 25,
            "p95": 22,
            "p99": 15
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
          "status": -2,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "6260c35a-6fd4-44be-98c0-3c3d4edbb56f",
          "cacheHitRate": 0.6294388514185598,
          "streamCancellation": true,
          "throughput": {
            "p50": 31,
            "p75": 21,
            "p90": 12,
            "p95": 9,
            "p99": 4.08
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
          "cacheHitRate": 0.7613518363507198,
          "streamCancellation": true,
          "throughput": {
            "p50": 198,
            "p75": 136.75,
            "p90": 76,
            "p95": 57,
            "p99": 26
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
          "cacheHitRate": 0.8697915909873254,
          "streamCancellation": false,
          "throughput": {
            "p50": 4,
            "p75": 4,
            "p90": 3,
            "p95": 3,
            "p99": 3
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
          "cacheHitRate": 0.8075372674317123,
          "streamCancellation": true,
          "throughput": {
            "p50": 64,
            "p75": 41.75,
            "p90": 27.1,
            "p95": 20.55,
            "p99": 8.33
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
          "endpointId": "3aeb6605-8a07-4494-a5d7-e89fee4fa47e",
          "cacheHitRate": 0.7847817972033864,
          "streamCancellation": true,
          "throughput": {
            "p50": 68,
            "p75": 53,
            "p90": 35,
            "p95": 24,
            "p99": 17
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
          "cacheHitRate": 0.5579834335278899,
          "streamCancellation": true,
          "throughput": {
            "p50": 39,
            "p75": 26,
            "p90": 17,
            "p95": 13,
            "p99": 7.23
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
          "status": -2,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "05df9019-c427-4841-84e6-b20a20abccbb",
          "cacheHitRate": 0.3271340310507712,
          "streamCancellation": true,
          "throughput": {
            "p50": 31,
            "p75": 20,
            "p90": 15,
            "p95": 12,
            "p99": 4.59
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
          "cacheHitRate": 0.7498449758899054,
          "streamCancellation": false,
          "throughput": {
            "p50": 63,
            "p75": 44,
            "p90": 38,
            "p95": 32,
            "p99": 27.24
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
          "cacheHitRate": 0.8925174279131901,
          "streamCancellation": false,
          "throughput": {
            "p50": 58,
            "p75": 42,
            "p90": 31,
            "p95": 24,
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
          "cacheHitRate": 0.7746789849215536,
          "streamCancellation": false,
          "throughput": {
            "p50": 154,
            "p75": 119,
            "p90": 58,
            "p95": 50.8,
            "p99": 38.16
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
          "cacheHitRate": 0.7830617900949735,
          "streamCancellation": true,
          "throughput": {
            "p50": 69,
            "p75": 48,
            "p90": 33,
            "p95": 26,
            "p99": 18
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
          "cacheHitRate": 0.8309247715158443,
          "streamCancellation": true,
          "throughput": {
            "p50": 167,
            "p75": 120,
            "p90": 90,
            "p95": 69,
            "p99": 30.68
          }
        },
        {
          "provider": "Baidu",
          "tag": "baidu/fp8",
          "tier": null,
          "rates": [
            1.4,
            0.26,
            4.4
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "515ff417-d0f5-4455-9f58-b5a82be6d842",
          "streamCancellation": true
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
          "cacheHitRate": 0.6764566711810047,
          "streamCancellation": true,
          "throughput": {
            "p50": 91,
            "p75": 75,
            "p90": 61,
            "p95": 47,
            "p99": 29.97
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
          "cacheHitRate": 0.44432232252066245,
          "streamCancellation": true,
          "throughput": {
            "p50": 62,
            "p75": 48.5,
            "p90": 34.6,
            "p95": 22.3,
            "p99": 11.84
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
          "cacheHitRate": 0.5351709252475788,
          "streamCancellation": true,
          "throughput": {
            "p50": 228,
            "p75": 172,
            "p90": 103.4,
            "p95": 70,
            "p99": 60.36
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
          "endpointId": "e7113236-8b75-417a-add3-b5a5579bcf38",
          "cacheHitRate": 0.8917786075440458,
          "streamCancellation": true,
          "throughput": {
            "p50": 86,
            "p75": 65,
            "p90": 51,
            "p95": 44,
            "p99": 33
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
          "cacheHitRate": 0.9012739823430994,
          "streamCancellation": true,
          "throughput": {
            "p50": 67,
            "p75": 52,
            "p90": 40.3,
            "p95": 32.15,
            "p99": 18.83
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
          "cacheHitRate": 0.614674168104873,
          "streamCancellation": true,
          "throughput": {
            "p50": 415,
            "p75": 265,
            "p90": 153.2,
            "p95": 126.6,
            "p99": 75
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
          "cacheHitRate": 0.7352939072501267,
          "streamCancellation": true,
          "throughput": {
            "p50": 346,
            "p75": 243,
            "p90": 151,
            "p95": 121.3,
            "p99": 46.15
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
          "cacheHitRate": 0.6105750154814219,
          "streamCancellation": false,
          "throughput": {
            "p50": 84.5,
            "p75": 63.5,
            "p90": 35.3,
            "p95": 30.15,
            "p99": 24.83
          }
        }
      ]
    },
    {
      "id": "tencent/hy4",
      "name": "Hy4",
      "rank": 15,
      "volume": "886B",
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
          "cacheHitRate": 0.9532766061015943,
          "streamCancellation": false,
          "throughput": {
            "p50": 59,
            "p75": 40,
            "p90": 24,
            "p95": 17,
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
          "endpointId": "5a80a95d-eac2-4bd6-bc5d-8c7ea5447905",
          "cacheHitRate": 0.9648619190396412,
          "streamCancellation": true,
          "throughput": {
            "p50": 60,
            "p75": 50,
            "p90": 39,
            "p95": 29,
            "p99": 14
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
          "cacheHitRate": 0.9589223799472794,
          "streamCancellation": true,
          "throughput": {
            "p50": 119,
            "p75": 101,
            "p90": 79,
            "p95": 60,
            "p99": 29
          }
        }
      ]
    },
    {
      "id": "qwen/qwen3.8-flash",
      "name": "Qwen3.8 Flash",
      "rank": 16,
      "volume": "860B",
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
          "cacheHitRate": 0.7914584906014197,
          "streamCancellation": false,
          "throughput": {
            "p50": 73,
            "p75": 51,
            "p90": 36,
            "p95": 29,
            "p99": 16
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
          "cacheHitRate": 0.865499339708533,
          "streamCancellation": false,
          "throughput": {
            "p50": 67,
            "p75": 50,
            "p90": 38,
            "p95": 29,
            "p99": 17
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
          "status": -5,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "8662cb53-8652-42d5-bb80-e47e590163b8",
          "cacheHitRate": 0.9814962345422409,
          "streamCancellation": true,
          "throughput": {
            "p50": 26,
            "p75": 22,
            "p90": 16.4,
            "p95": 14,
            "p99": 7.74
          }
        }
      ]
    },
    {
      "id": "xiaomi/mimo-v2.6-pro",
      "name": "MiMo-V2.6-Pro",
      "rank": 17,
      "volume": "789B",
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
          "cacheHitRate": 0.43903225569110305,
          "streamCancellation": true,
          "throughput": {
            "p50": 25,
            "p75": 19,
            "p90": 15,
            "p95": 13,
            "p99": 8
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
          "cacheHitRate": 0.9035367117478789,
          "streamCancellation": false,
          "throughput": {
            "p50": 38,
            "p75": 25,
            "p90": 17,
            "p95": 12,
            "p99": 7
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
          "cacheHitRate": 0.9342322468175348,
          "streamCancellation": false,
          "throughput": {
            "p50": 167,
            "p75": 118,
            "p90": 79,
            "p95": 60,
            "p99": 28.8
          }
        }
      ]
    },
    {
      "id": "moonshotai/kimi-k3",
      "name": "Kimi K3",
      "rank": 18,
      "volume": "776B",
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
          "cacheHitRate": 0.7230778251509846,
          "streamCancellation": true,
          "throughput": {
            "p50": 105,
            "p75": 76.75,
            "p90": 54,
            "p95": 45.7,
            "p99": 31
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
          "cacheHitRate": 0.9010776004262303,
          "streamCancellation": true,
          "throughput": {
            "p50": 90,
            "p75": 67,
            "p90": 50,
            "p95": 39,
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
          "endpointId": "7ca93c5c-e560-4e12-b256-d362cbaf2bca",
          "cacheHitRate": 0.8703681478937648,
          "streamCancellation": true,
          "throughput": {
            "p50": 90,
            "p75": 68,
            "p90": 48,
            "p95": 37.85,
            "p99": 15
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
          "cacheHitRate": 0.8770047397093389,
          "streamCancellation": true,
          "throughput": {
            "p50": 69,
            "p75": 41.25,
            "p90": 24,
            "p95": 14,
            "p99": 2.49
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
          "cacheHitRate": 0.6969781089009117,
          "streamCancellation": true,
          "throughput": {
            "p50": 76,
            "p75": 48,
            "p90": 25.7,
            "p95": 15.85,
            "p99": 3.77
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
          "endpointId": "44015f85-120c-4d9f-84f8-b1d2e996e01e",
          "cacheHitRate": 0.7672038986689831,
          "streamCancellation": false,
          "throughput": {
            "p50": 41,
            "p75": 28,
            "p90": 20,
            "p95": 15,
            "p99": 9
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
          "cacheHitRate": 0.8983918347100265,
          "streamCancellation": true,
          "throughput": {
            "p50": 91,
            "p75": 66,
            "p90": 46,
            "p95": 35,
            "p99": 19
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
          "endpointId": "5af115c5-b442-4e76-abae-92b15e3e0f9a",
          "cacheHitRate": 0.8738530845497761,
          "streamCancellation": true,
          "throughput": {
            "p50": 111.5,
            "p75": 80,
            "p90": 56,
            "p95": 42,
            "p99": 18.62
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
          "cacheHitRate": 0.9020066500027677,
          "streamCancellation": true,
          "throughput": {
            "p50": 90,
            "p75": 63,
            "p90": 48,
            "p95": 40,
            "p99": 24.8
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
          "endpointId": "ef3af8e5-7a36-4eaa-af96-b68ca1dcdb68",
          "cacheHitRate": 0.4320006626674989,
          "streamCancellation": true,
          "throughput": {
            "p50": 24,
            "p75": 22,
            "p90": 19,
            "p95": 18,
            "p99": 14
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
          "endpointId": "eef7b4ee-55f8-466d-b0e9-4f991823345a",
          "cacheHitRate": 0.3126530388388411,
          "streamCancellation": true,
          "throughput": {
            "p50": 25,
            "p75": 21,
            "p90": 16,
            "p95": 14,
            "p99": 6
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
          "cacheHitRate": 0.7450351057590675,
          "streamCancellation": true,
          "throughput": {
            "p50": 34,
            "p75": 30,
            "p90": 25.9,
            "p95": 21.95,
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
          "endpointId": "2f9124ef-703c-48bb-aaca-5b200abc76df",
          "cacheHitRate": 0.8738902112930083,
          "streamCancellation": true,
          "throughput": {
            "p50": 69,
            "p75": 49,
            "p90": 37,
            "p95": 31,
            "p99": 20.88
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
          "cacheHitRate": 0.7165857065914625,
          "streamCancellation": false,
          "throughput": {
            "p50": 155,
            "p75": 118,
            "p90": 93.9,
            "p95": 79,
            "p99": 53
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
          "cacheHitRate": 0.5066274181976353,
          "streamCancellation": false,
          "throughput": {
            "p50": 42,
            "p75": 28.25,
            "p90": 17.5,
            "p95": 14,
            "p99": 11.1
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
          "cacheHitRate": 0.8630442773564819,
          "streamCancellation": false,
          "throughput": {
            "p50": 73,
            "p75": 48,
            "p90": 32,
            "p95": 23.1,
            "p99": 12.82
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
          "cacheHitRate": 0.4165031451657789,
          "streamCancellation": true,
          "throughput": {
            "p50": 27,
            "p75": 23,
            "p90": 19,
            "p95": 16,
            "p99": 9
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
          "cacheHitRate": 0.7420738078783234,
          "streamCancellation": true,
          "throughput": {
            "p50": 76,
            "p75": 61.5,
            "p90": 47.6,
            "p95": 42.3,
            "p99": 29.66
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
          "cacheHitRate": 0.9316001035074855,
          "streamCancellation": true,
          "throughput": {
            "p50": 59,
            "p75": 49,
            "p90": 40,
            "p95": 37,
            "p99": 30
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
          "cacheHitRate": 0.8827884994094902,
          "streamCancellation": true,
          "throughput": {
            "p50": 44,
            "p75": 39,
            "p90": 30,
            "p95": 25,
            "p99": 14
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
          "cacheHitRate": 0.528428793106899,
          "streamCancellation": true,
          "throughput": {
            "p50": 197,
            "p75": 155,
            "p90": 119,
            "p95": 98,
            "p99": 67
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
          "cacheHitRate": 0.7995909259135189,
          "streamCancellation": true,
          "throughput": {
            "p50": 26,
            "p75": 19,
            "p90": 14,
            "p95": 11,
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
          "cacheHitRate": 0.9037631296120698,
          "streamCancellation": false,
          "throughput": {
            "p50": 73,
            "p75": 48,
            "p90": 34,
            "p95": 27,
            "p99": 18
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
          "cacheHitRate": 0.6591192246152203,
          "streamCancellation": false,
          "throughput": {
            "p50": 36,
            "p75": 29,
            "p90": 22,
            "p95": 17,
            "p99": 8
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
          "cacheHitRate": 0.19531912548120484,
          "streamCancellation": true,
          "throughput": {
            "p50": 76,
            "p75": 66,
            "p90": 56.3,
            "p95": 49.1,
            "p99": 40.93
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
          "cacheHitRate": 0.4001520028341564,
          "streamCancellation": true,
          "throughput": {
            "p50": 46,
            "p75": 33,
            "p90": 18,
            "p95": 11,
            "p99": 3.38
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
          "cacheHitRate": 0.8603294808816306,
          "streamCancellation": true,
          "throughput": {
            "p50": 88,
            "p75": 46,
            "p90": 19,
            "p95": 13,
            "p99": 9
          }
        }
      ]
    },
    {
      "id": "deepseek/deepseek-v4-pro-0813",
      "name": "DeepSeek V4 Pro 0813",
      "rank": 19,
      "volume": "772B",
      "endpoints": [
        {
          "provider": "Relace",
          "tag": "relace/fp4",
          "tier": null,
          "rates": [
            0.0999,
            0.0999,
            4.4
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "7c95abfd-8b25-4b0e-9593-133c65327763",
          "cacheHitRate": 0.7734612006572241,
          "streamCancellation": true,
          "throughput": {
            "p50": 80,
            "p75": 62,
            "p90": 46,
            "p95": 35,
            "p99": 19
          }
        },
        {
          "provider": "Wafer",
          "tag": "wafer/us",
          "tier": null,
          "rates": [
            0.111,
            0.097,
            4.3
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "ad29d296-177b-42da-8d62-dd507d9ec1be",
          "cacheHitRate": 0.8611822092125985,
          "streamCancellation": true,
          "throughput": {
            "p50": 53,
            "p75": 36,
            "p90": 25,
            "p95": 19,
            "p99": 10
          }
        },
        {
          "provider": "Wafer",
          "tag": "wafer/mxfp4",
          "tier": null,
          "rates": [
            0.275,
            0.274,
            4.3
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "9469918e-687e-4536-ad5e-cff40023919c",
          "cacheHitRate": 0.8623770414990866,
          "streamCancellation": true,
          "throughput": {
            "p50": 103,
            "p75": 66,
            "p90": 51,
            "p95": 44,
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
          "cacheHitRate": 0.9345692591210963,
          "streamCancellation": true,
          "throughput": {
            "p50": 46,
            "p75": 39,
            "p90": 33,
            "p95": 27,
            "p99": 24.94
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
          "status": -2,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "8c1a21b1-037c-4f76-a5b4-63929a2c1af5",
          "cacheHitRate": 0.929982612681933,
          "streamCancellation": false,
          "throughput": {
            "p50": 61,
            "p75": 39,
            "p90": 24,
            "p95": 16,
            "p99": 7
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
          "cacheHitRate": 0.8310210902761662,
          "streamCancellation": false,
          "throughput": {
            "p50": 35,
            "p75": 28,
            "p90": 22,
            "p95": 19,
            "p99": 13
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
          "endpointId": "46f2098d-3994-4c59-b3f9-cbbbf44a2f45",
          "cacheHitRate": 0.8651782720480479,
          "streamCancellation": true,
          "throughput": {
            "p50": 43,
            "p75": 35,
            "p90": 30,
            "p95": 27,
            "p99": 22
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
          "endpointId": "a69687f5-7209-4d1d-b4d6-50a9939aa5ce",
          "cacheHitRate": 0.6877094175783353,
          "streamCancellation": true,
          "throughput": {
            "p50": 39,
            "p75": 27,
            "p90": 20,
            "p95": 16,
            "p99": 10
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
          "status": -2,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "15560c07-2edc-40a6-b5ee-30819e66728a",
          "cacheHitRate": 0.8018610131032251,
          "streamCancellation": true,
          "throughput": {
            "p50": 46,
            "p75": 29,
            "p90": 17,
            "p95": 12,
            "p99": 7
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
          "cacheHitRate": 0.2099550296695359,
          "streamCancellation": true,
          "throughput": {
            "p50": 70,
            "p75": 58,
            "p90": 47,
            "p95": 40,
            "p99": 31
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
          "cacheHitRate": 0.9248848746828712,
          "streamCancellation": false,
          "throughput": {
            "p50": 36,
            "p75": 30,
            "p90": 23,
            "p95": 19.15,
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
          "cacheHitRate": 0.8421812045734166,
          "streamCancellation": false,
          "throughput": {
            "p50": 46,
            "p75": 32.75,
            "p90": 22,
            "p95": 15,
            "p99": 6
          }
        },
        {
          "provider": "Baidu",
          "tag": "baidu/fp8",
          "tier": null,
          "rates": [
            1.32,
            0.042,
            3.96
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "a040a5d7-5f1a-416e-bc79-f4b86d692ba5",
          "cacheHitRate": 0.35988225581672884,
          "streamCancellation": true,
          "throughput": {
            "p50": 45,
            "p75": 40.25,
            "p90": 36,
            "p95": 31.95,
            "p99": 17.85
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
          "cacheHitRate": 0.8409640130464723,
          "streamCancellation": true,
          "throughput": {
            "p50": 72,
            "p75": 65,
            "p90": 56.7,
            "p95": 50.35,
            "p99": 40.61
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
          "cacheHitRate": 0.5012089721171165,
          "streamCancellation": true,
          "throughput": {
            "p50": 76,
            "p75": 60,
            "p90": 43,
            "p95": 34.6,
            "p99": 22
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
          "cacheHitRate": 0.8056928877959045,
          "streamCancellation": true,
          "throughput": {
            "p50": 78,
            "p75": 59,
            "p90": 40,
            "p95": 32,
            "p99": 20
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
          "cacheHitRate": 0.4790243318339613,
          "streamCancellation": false,
          "throughput": {
            "p50": 24,
            "p75": 21,
            "p90": 20,
            "p95": 17.5,
            "p99": 8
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
          "cacheHitRate": 0.8805946021821257,
          "streamCancellation": true,
          "throughput": {
            "p50": 69,
            "p75": 46,
            "p90": 37,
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
          "cacheHitRate": 0.8671408088948254,
          "streamCancellation": true,
          "throughput": {
            "p50": 45,
            "p75": 33,
            "p90": 24,
            "p95": 19,
            "p99": 10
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
          "cacheHitRate": 0.8505718346903075,
          "streamCancellation": true,
          "throughput": {
            "p50": 43,
            "p75": 33,
            "p90": 24,
            "p95": 19,
            "p99": 13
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
          "cacheHitRate": 0.9257372076922432,
          "streamCancellation": true,
          "throughput": {
            "p50": 73,
            "p75": 52.5,
            "p90": 31,
            "p95": 28,
            "p99": 15.88
          }
        }
      ]
    },
    {
      "id": "thinkingmachines/inkling-2-small",
      "name": "Inkling 2 Small",
      "rank": 20,
      "volume": "733B",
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
          "cacheHitRate": 0.12223289724045781,
          "streamCancellation": false,
          "throughput": {
            "p50": 42,
            "p75": 35,
            "p90": 29,
            "p95": 26,
            "p99": 19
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
          "cacheHitRate": 0.9386371577309562,
          "streamCancellation": false,
          "throughput": {
            "p50": 52,
            "p75": 30,
            "p90": 17,
            "p95": 12,
            "p99": 6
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
          "cacheHitRate": 0.9465137960400264,
          "streamCancellation": true,
          "throughput": {
            "p50": 134.5,
            "p75": 84,
            "p90": 48,
            "p95": 34,
            "p99": 19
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
          "cacheHitRate": 0.9188453208149506,
          "streamCancellation": true,
          "throughput": {
            "p50": 79,
            "p75": 55,
            "p90": 36,
            "p95": 26,
            "p99": 10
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
          "cacheHitRate": 0.8280094772052782,
          "streamCancellation": true,
          "throughput": {
            "p50": 30,
            "p75": 26,
            "p90": 23,
            "p95": 21,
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
          "endpointId": "20d97dcb-e388-4982-898f-6093d42edc1b",
          "cacheHitRate": 0.9228048348767535,
          "streamCancellation": false,
          "throughput": {
            "p50": 52,
            "p75": 28,
            "p90": 16,
            "p95": 12,
            "p99": 7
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
          "cacheHitRate": 0.8695937891804757,
          "streamCancellation": true,
          "throughput": {
            "p50": 126,
            "p75": 103,
            "p90": 76.6,
            "p95": 62,
            "p99": 17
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
          "cacheHitRate": 0.09496662945019373,
          "streamCancellation": false,
          "throughput": {
            "p50": 4,
            "p75": 2,
            "p90": 2,
            "p95": 1,
            "p99": 1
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
          "cacheHitRate": 0.9331616615265248,
          "streamCancellation": true,
          "throughput": {
            "p50": 228,
            "p75": 166,
            "p90": 105,
            "p95": 69,
            "p99": 29
          }
        }
      ]
    },
    {
      "id": "google/gemma-4-31b-it",
      "name": "Gemma 4 31B",
      "rank": 21,
      "volume": "669B",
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
          "status": -2,
          "quantization": "bf16",
          "privacy": "private",
          "endpointId": "affb6c5e-a6d0-4e46-ba38-bbd6483335bf",
          "cacheHitRate": 0.000012156082401387903,
          "streamCancellation": true,
          "throughput": {
            "p50": 78,
            "p75": 67,
            "p90": 47,
            "p95": 34,
            "p99": 9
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
          "cacheHitRate": 0.21740811075459487,
          "streamCancellation": false,
          "throughput": {
            "p50": 100,
            "p75": 50,
            "p90": 24,
            "p95": 15,
            "p99": 5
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
          "cacheHitRate": 0.49247016333977245,
          "streamCancellation": true,
          "throughput": {
            "p50": 84,
            "p75": 59,
            "p90": 40,
            "p95": 30,
            "p99": 15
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
          "endpointId": "29b94af5-d8f8-419a-9cf1-ae1f2831142b",
          "cacheHitRate": 0.4517185465302469,
          "streamCancellation": true,
          "throughput": {
            "p50": 48,
            "p75": 38,
            "p90": 30.1,
            "p95": 26,
            "p99": 17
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
          "endpointId": "5a7d69c8-0cb3-4b4b-995d-c711e42bd42e",
          "cacheHitRate": 0.5731226057313298,
          "streamCancellation": true,
          "throughput": {
            "p50": 23,
            "p75": 19,
            "p90": 16,
            "p95": 13,
            "p99": 8.81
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
          "cacheHitRate": 0.31678470094708566,
          "streamCancellation": false,
          "throughput": {
            "p50": 93,
            "p75": 57,
            "p90": 37,
            "p95": 30,
            "p99": 15.91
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
          "cacheHitRate": 0.4492788376037837,
          "streamCancellation": true,
          "throughput": {
            "p50": 55,
            "p75": 44,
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
          "cacheHitRate": 0.30665256019487513,
          "streamCancellation": true,
          "throughput": {
            "p50": 48,
            "p75": 38,
            "p90": 26.9,
            "p95": 20,
            "p99": 11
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
          "endpointId": "5f39227d-1f41-4e5f-858f-5798bfb80e5e",
          "cacheHitRate": 0.17782378815457514,
          "streamCancellation": true,
          "throughput": {
            "p50": 87,
            "p75": 59,
            "p90": 38,
            "p95": 28,
            "p99": 13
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
          "cacheHitRate": 0.2578554713956884,
          "streamCancellation": true,
          "throughput": {
            "p50": 44,
            "p75": 30,
            "p90": 21,
            "p95": 16,
            "p99": 9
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
            "p75": 19.5,
            "p90": 17,
            "p95": 14,
            "p99": 9.62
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
          "cacheHitRate": 0.27933862442394086,
          "streamCancellation": false,
          "throughput": {
            "p50": 30,
            "p75": 16,
            "p90": 11,
            "p95": 7,
            "p99": 3.74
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
            "p50": 26,
            "p75": 20,
            "p90": 15,
            "p95": 12,
            "p99": 9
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
            "p50": 27,
            "p75": 20,
            "p90": 16,
            "p95": 13,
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
          "cacheHitRate": 0.39929711698285936,
          "streamCancellation": true,
          "throughput": {
            "p50": 202,
            "p75": 123,
            "p90": 88,
            "p95": 71,
            "p99": 52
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
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "ad20736d-3f92-4cff-8034-294555a8f6a6",
          "cacheHitRate": 0,
          "streamCancellation": false,
          "throughput": {
            "p50": 127.5,
            "p75": 70,
            "p90": 33,
            "p95": 25,
            "p99": 15.53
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
          "endpointId": "bb363372-c31e-44ce-b876-9f32cb4b169f",
          "cacheHitRate": 0.43116756099372244,
          "streamCancellation": true,
          "throughput": {
            "p50": 298.5,
            "p75": 196.25,
            "p90": 142,
            "p95": 113.05,
            "p99": 62.22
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
          "cacheHitRate": 0.2948419775037601,
          "streamCancellation": false,
          "throughput": {
            "p50": 46,
            "p75": 32,
            "p90": 20,
            "p95": 14,
            "p99": 7
          }
        }
      ]
    },
    {
      "id": "google/gemma-4-26b-a4b-it",
      "name": "Gemma 4 26B A4B",
      "rank": 22,
      "volume": "665B",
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
          "cacheHitRate": 0.040253494554306074,
          "streamCancellation": false,
          "throughput": {
            "p50": 67,
            "p75": 52,
            "p90": 37,
            "p95": 27,
            "p99": 16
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
          "cacheHitRate": 0.48641125242391225,
          "streamCancellation": false,
          "throughput": {
            "p50": 142,
            "p75": 105.25,
            "p90": 80.7,
            "p95": 68.55,
            "p99": 49.97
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
          "cacheHitRate": 0.12996514711684481,
          "streamCancellation": true,
          "throughput": {
            "p50": 96,
            "p75": 75,
            "p90": 60.1,
            "p95": 52,
            "p99": 38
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
          "cacheHitRate": 0.10309544366788881,
          "streamCancellation": true,
          "throughput": {
            "p50": 118,
            "p75": 103,
            "p90": 85,
            "p95": 67.2,
            "p99": 40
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
            "p50": 32,
            "p75": 30,
            "p90": 28,
            "p95": 26,
            "p99": 21
          }
        },
        {
          "provider": "NextBit",
          "tag": "nextbit/fp4",
          "tier": null,
          "rates": [
            0.0765,
            0.0425,
            0.255
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "e22ce918-7adb-4e4f-b2e2-c6c5b3066b69",
          "cacheHitRate": 0.3274509412703344,
          "streamCancellation": false,
          "throughput": {
            "p50": 138,
            "p75": 104,
            "p90": 82,
            "p95": 71,
            "p99": 52
          }
        },
        {
          "provider": "PrimeIntellect",
          "tag": "primeintellect/bf16",
          "tier": null,
          "rates": [
            0.085,
            0.042,
            0.305
          ],
          "status": 0,
          "quantization": "bf16",
          "privacy": "private",
          "endpointId": "484aa713-3b4b-456a-8586-e666d97114aa",
          "cacheHitRate": 0.2436003115127587,
          "streamCancellation": false,
          "throughput": {
            "p50": 98,
            "p75": 65.75,
            "p90": 36,
            "p95": 19.35,
            "p99": 6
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
          "cacheHitRate": 0.268539235620375,
          "streamCancellation": true,
          "throughput": {
            "p50": 175,
            "p75": 115,
            "p90": 85,
            "p95": 71,
            "p99": 47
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
          "cacheHitRate": 0.4465723576989484,
          "streamCancellation": true,
          "throughput": {
            "p50": 135,
            "p75": 112,
            "p90": 90,
            "p95": 69.55,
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
          "endpointId": "e2a16fa6-1f65-413e-9ecb-93901089ddb1",
          "cacheHitRate": 0.06866424162488097,
          "streamCancellation": true,
          "throughput": {
            "p50": 49,
            "p75": 46,
            "p90": 42,
            "p95": 39,
            "p99": 32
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
          "cacheHitRate": 0.029043923198688322,
          "streamCancellation": true,
          "throughput": {
            "p50": 56.5,
            "p75": 32,
            "p90": 28,
            "p95": 26.35,
            "p99": 22.22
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
          "cacheHitRate": 0.20667526015929338,
          "streamCancellation": true,
          "throughput": {
            "p50": 101,
            "p75": 77,
            "p90": 55,
            "p95": 45,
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
          "cacheHitRate": 0.4168626689606526,
          "streamCancellation": false,
          "throughput": {
            "p50": 75,
            "p75": 57,
            "p90": 40,
            "p95": 34,
            "p99": 23.28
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
          "cacheHitRate": 0.5300551373151569,
          "streamCancellation": false,
          "throughput": {
            "p50": 24,
            "p75": 18,
            "p90": 14,
            "p95": 12,
            "p99": 7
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
          "cacheHitRate": 0.07225235159905864,
          "streamCancellation": false,
          "throughput": {
            "p50": 134,
            "p75": 100,
            "p90": 88.6,
            "p95": 75.9,
            "p99": 53.98
          }
        }
      ]
    },
    {
      "id": "qwen/qwen3.8-27b",
      "name": "Qwen3.8 27B",
      "rank": 23,
      "volume": "599B",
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
          "endpointId": "c02dc976-15cf-47bb-9d26-bd5250f94b8d",
          "cacheHitRate": 0.5568806424040463,
          "streamCancellation": false,
          "throughput": {
            "p50": 49,
            "p75": 31,
            "p90": 20,
            "p95": 16,
            "p99": 9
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
          "endpointId": "864c5d5b-af7f-4dda-a797-eb7d1e566f2f",
          "cacheHitRate": 0.7900570468061955,
          "streamCancellation": true,
          "throughput": {
            "p50": 39,
            "p75": 32,
            "p90": 26,
            "p95": 22,
            "p99": 6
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
          "cacheHitRate": 0.5447348396250236,
          "streamCancellation": true,
          "throughput": {
            "p50": 73.5,
            "p75": 47,
            "p90": 28,
            "p95": 17.75,
            "p99": 6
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
          "cacheHitRate": 0.24794483648915414,
          "streamCancellation": true,
          "throughput": {
            "p50": 54,
            "p75": 45,
            "p90": 36,
            "p95": 29,
            "p99": 16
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
          "cacheHitRate": 0.9097981261867132,
          "streamCancellation": true,
          "throughput": {
            "p50": 133,
            "p75": 100,
            "p90": 72,
            "p95": 57,
            "p99": 33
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
          "cacheHitRate": 0.02906661001865664,
          "streamCancellation": false,
          "throughput": {
            "p50": 186,
            "p75": 166.25,
            "p90": 158,
            "p95": 151.45,
            "p99": 137.29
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
          "cacheHitRate": 0.8112182351851935,
          "streamCancellation": true,
          "throughput": {
            "p50": 300,
            "p75": 208,
            "p90": 132,
            "p95": 98.55,
            "p99": 61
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
          "cacheHitRate": 0.9338456422151639,
          "streamCancellation": false,
          "throughput": {
            "p50": 105,
            "p75": 74,
            "p90": 53,
            "p95": 45,
            "p99": 31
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
          "cacheHitRate": 0.8818104344373955,
          "streamCancellation": false,
          "throughput": {
            "p50": 109,
            "p75": 76.75,
            "p90": 54,
            "p95": 46,
            "p99": 26.71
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
          "endpointId": "7b8e2bf5-6bda-48ba-9561-51150e859c87",
          "cacheHitRate": 0,
          "streamCancellation": true,
          "throughput": {
            "p50": 65,
            "p75": 56,
            "p90": 44,
            "p95": 37,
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
          "endpointId": "214262f7-b9f8-44a9-860d-001c353a9fb7",
          "cacheHitRate": 0.870654883169888,
          "streamCancellation": false,
          "throughput": {
            "p50": 115,
            "p75": 89,
            "p90": 60,
            "p95": 45,
            "p99": 20.91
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
          "cacheHitRate": 0.8281961676449661,
          "streamCancellation": true,
          "throughput": {
            "p50": 37,
            "p75": 31,
            "p90": 26,
            "p95": 23,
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
          "endpointId": "7be5e9de-8a58-47e8-ae55-9aae2c3de86a",
          "cacheHitRate": 0.2115021357292096,
          "streamCancellation": true,
          "throughput": {
            "p50": 72,
            "p75": 60,
            "p90": 24.8,
            "p95": 8.8,
            "p99": 1.36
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
          "cacheHitRate": 0.756501340366142,
          "streamCancellation": true,
          "throughput": {
            "p50": 131,
            "p75": 89,
            "p90": 57,
            "p95": 43,
            "p99": 27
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
          "endpointId": "20f01041-8f57-482c-adc3-3f3e5feff1cd",
          "cacheHitRate": 0.943886569506379,
          "streamCancellation": true,
          "throughput": {
            "p50": 174,
            "p75": 142,
            "p90": 106,
            "p95": 72,
            "p99": 18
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
          "cacheHitRate": 0.4392447130737998,
          "streamCancellation": true,
          "throughput": {
            "p50": 57,
            "p75": 50,
            "p90": 45,
            "p95": 40,
            "p99": 23.95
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
          "cacheHitRate": 0.6720033278792557,
          "streamCancellation": false,
          "throughput": {
            "p50": 113,
            "p75": 69.75,
            "p90": 36.7,
            "p95": 21,
            "p99": 10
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
          "cacheHitRate": 0.7328017473776439,
          "streamCancellation": true,
          "throughput": {
            "p50": 96,
            "p75": 77,
            "p90": 58,
            "p95": 43,
            "p99": 10.94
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
          "cacheHitRate": 0.5606421103904008,
          "streamCancellation": true,
          "throughput": {
            "p50": 121,
            "p75": 91,
            "p90": 68,
            "p95": 59,
            "p99": 45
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
            "p50": 18,
            "p75": 13,
            "p90": 8,
            "p95": 6,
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
          "cacheHitRate": 0.8914771157000377,
          "streamCancellation": false,
          "throughput": {
            "p50": 46,
            "p75": 34,
            "p90": 25,
            "p95": 20.3,
            "p99": 13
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
          "cacheHitRate": 0.978411422702567,
          "streamCancellation": false,
          "throughput": {
            "p50": 191,
            "p75": 132,
            "p90": 79,
            "p95": 57,
            "p99": 35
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
          "cacheHitRate": 0.3929565053970045,
          "streamCancellation": false,
          "throughput": {
            "p50": 162,
            "p75": 95,
            "p90": 61.2,
            "p95": 35,
            "p99": 16.56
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
          "status": -2,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "e56a0de7-f040-4dee-a36a-824fb379d883",
          "cacheHitRate": 0,
          "streamCancellation": true,
          "throughput": {
            "p50": 35,
            "p75": 27,
            "p90": 17.6,
            "p95": 15.3,
            "p99": 7.58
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
          "cacheHitRate": 0.6222308429982674,
          "streamCancellation": true,
          "throughput": {
            "p50": 267,
            "p75": 165.5,
            "p90": 100.4,
            "p95": 75.7,
            "p99": 26
          }
        }
      ]
    },
    {
      "id": "deepseek/deepseek-v4-pro",
      "name": "DeepSeek V4 Pro 0423",
      "rank": 24,
      "volume": "562B",
      "endpoints": [
        {
          "provider": "Relace",
          "tag": "relace/fp4",
          "tier": null,
          "rates": [
            0.75386,
            0.21,
            1.5099
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "2ea81970-3427-4ca6-a707-824832e58904",
          "cacheHitRate": 0.8075902736270434,
          "streamCancellation": true,
          "throughput": {
            "p50": 106,
            "p75": 78,
            "p90": 51,
            "p95": 34,
            "p99": 11
          }
        },
        {
          "provider": "StreamLake",
          "tag": "streamlake/fp8",
          "tier": null,
          "rates": [
            0.76386,
            0.063655,
            1.52772
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "b3598fb1-4093-4373-93ec-4c671abaf943",
          "cacheHitRate": 0.862756733466206,
          "streamCancellation": true,
          "throughput": {
            "p50": 44,
            "p75": 37,
            "p90": 31,
            "p95": 28,
            "p99": 20.91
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
          "cacheHitRate": 0.814354375849937,
          "streamCancellation": false,
          "throughput": {
            "p50": 35,
            "p75": 29,
            "p90": 24,
            "p95": 20,
            "p99": 13.51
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
          "cacheHitRate": 0.890237119097474,
          "streamCancellation": true,
          "throughput": {
            "p50": 56,
            "p75": 45,
            "p90": 28.9,
            "p95": 23,
            "p99": 16.59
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
          "endpointId": "9b918aa8-bd4d-4489-b665-df3f6df60aec",
          "cacheHitRate": 0.8099086648257388,
          "streamCancellation": true,
          "throughput": {
            "p50": 57,
            "p75": 47,
            "p90": 37,
            "p95": 32,
            "p99": 22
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
          "cacheHitRate": 0.7868890532693776,
          "streamCancellation": true,
          "throughput": {
            "p50": 62,
            "p75": 46,
            "p90": 33,
            "p95": 27.25,
            "p99": 13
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
          "cacheHitRate": 0.8055869657122645,
          "streamCancellation": false,
          "throughput": {
            "p50": 33,
            "p75": 27,
            "p90": 21,
            "p95": 17,
            "p99": 12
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
          "cacheHitRate": 0.4172361602027911,
          "streamCancellation": false,
          "throughput": {
            "p50": 36,
            "p75": 33,
            "p90": 28,
            "p95": 23.2,
            "p99": 13.32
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
          "cacheHitRate": 0.7349469436050309,
          "streamCancellation": true,
          "throughput": {
            "p50": 50,
            "p75": 33.5,
            "p90": 26.4,
            "p95": 21.1,
            "p99": 10.92
          }
        },
        {
          "provider": "Baidu",
          "tag": "baidu/fp8",
          "tier": null,
          "rates": [
            1.69,
            0.14,
            3.38
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "48f7c1a9-3b0c-4f31-a55b-4650d37e35f3",
          "cacheHitRate": 0.7700358225291734,
          "streamCancellation": true,
          "throughput": {
            "p50": 49,
            "p75": 43.25,
            "p90": 36,
            "p95": 32,
            "p99": 23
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
          "cacheHitRate": 0.825634371381877,
          "streamCancellation": true,
          "throughput": {
            "p50": 75,
            "p75": 54,
            "p90": 38,
            "p95": 28,
            "p99": 10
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
          "cacheHitRate": 0.834106032794851,
          "streamCancellation": true,
          "throughput": {
            "p50": 67,
            "p75": 47,
            "p90": 32,
            "p95": 21,
            "p99": 10
          }
        }
      ]
    },
    {
      "id": "thinkingmachines/inkling-2-mini",
      "name": "Inkling 2 Mini",
      "rank": 25,
      "volume": "499B",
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
          "cacheHitRate": 0.3973235162120462,
          "streamCancellation": false,
          "throughput": {
            "p50": 45,
            "p75": 35,
            "p90": 25,
            "p95": 19,
            "p99": 5.01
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
          "cacheHitRate": 0.953487141362698,
          "streamCancellation": false,
          "throughput": {
            "p50": 220.5,
            "p75": 123.5,
            "p90": 82,
            "p95": 69.65,
            "p99": 58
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
          "cacheHitRate": 0.8463675833289669,
          "streamCancellation": false,
          "throughput": {
            "p50": 113,
            "p75": 68,
            "p90": 30,
            "p95": 13,
            "p99": 5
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
          "cacheHitRate": 0.7670242130867493,
          "streamCancellation": true,
          "throughput": {
            "p50": 183,
            "p75": 127,
            "p90": 103,
            "p95": 90,
            "p99": 62.66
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
          "cacheHitRate": 0.781225392259416,
          "streamCancellation": true,
          "throughput": {
            "p50": 129,
            "p75": 110,
            "p90": 66.2,
            "p95": 48.8,
            "p99": 32.72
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
          "cacheHitRate": 0.7927345641869322,
          "streamCancellation": false,
          "throughput": {
            "p50": 282,
            "p75": 143.75,
            "p90": 95.3,
            "p95": 82,
            "p99": 55
          }
        }
      ]
    },
    {
      "id": "mistralai/mistral-nemo",
      "name": "Mistral Nemo",
      "rank": 26,
      "volume": "427B",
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
          "cacheHitRate": 0.4396433269473794,
          "streamCancellation": true,
          "throughput": {
            "p50": 63,
            "p75": 52,
            "p90": 41,
            "p95": 32,
            "p99": 15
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
            "p50": 53.5,
            "p75": 32,
            "p90": 17.6,
            "p95": 14.15,
            "p99": 10.03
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
            "p50": 27,
            "p75": 18,
            "p90": 12,
            "p95": 11,
            "p99": 9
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
          "cacheHitRate": 0.421833136533972,
          "streamCancellation": false,
          "throughput": {
            "p50": 59,
            "p75": 50,
            "p90": 37,
            "p95": 24,
            "p99": 16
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
          "endpointId": "0e9c6d0e-d8d9-4bdb-a33c-e54a7d3dfb4e",
          "cacheHitRate": 0.09816056665871618,
          "streamCancellation": true,
          "throughput": {
            "p50": 21,
            "p75": 17,
            "p90": 14,
            "p95": 12,
            "p99": 6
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
          "endpointId": "7976d48d-5d84-4f0f-b54f-336663ad26d7",
          "cacheHitRate": 0.7584700359410705,
          "streamCancellation": false,
          "throughput": {
            "p50": 96,
            "p75": 71,
            "p90": 57,
            "p95": 50,
            "p99": 37
          }
        }
      ]
    },
    {
      "id": "nvidia/nemotron-3.5-lightning:free",
      "name": "Nemotron 3.5 Lightning (free)",
      "rank": 27,
      "volume": "405B",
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
          "cacheHitRate": 0.7823027343879,
          "streamCancellation": true,
          "throughput": {
            "p50": 104,
            "p75": 74,
            "p90": 45,
            "p95": 30,
            "p99": 12
          }
        }
      ]
    },
    {
      "id": "openai/gpt-oss-120b",
      "name": "gpt-oss-120b",
      "rank": 28,
      "volume": "401B",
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
          "cacheHitRate": 0.37104468929839757,
          "streamCancellation": true,
          "throughput": {
            "p50": 31,
            "p75": 27,
            "p90": 23.1,
            "p95": 21,
            "p99": 14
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
          "cacheHitRate": 0.725698213091146,
          "streamCancellation": true,
          "throughput": {
            "p50": 40,
            "p75": 31,
            "p90": 25,
            "p95": 22,
            "p99": 18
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
          "cacheHitRate": 0.44586430043700237,
          "streamCancellation": true,
          "throughput": {
            "p50": 91,
            "p75": 82,
            "p90": 74,
            "p95": 69,
            "p99": 55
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
          "cacheHitRate": 0.5386745881154164,
          "streamCancellation": true,
          "throughput": {
            "p50": 145,
            "p75": 118,
            "p90": 101,
            "p95": 91,
            "p99": 70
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
          "cacheHitRate": 0.4346256245717425,
          "streamCancellation": true,
          "throughput": {
            "p50": 31,
            "p75": 24,
            "p90": 18,
            "p95": 15,
            "p99": 11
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
          "cacheHitRate": 0.5302159950639137,
          "streamCancellation": true,
          "throughput": {
            "p50": 237,
            "p75": 195,
            "p90": 155,
            "p95": 133,
            "p99": 94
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
          "cacheHitRate": 0.774336843540861,
          "streamCancellation": true,
          "throughput": {
            "p50": 36,
            "p75": 28,
            "p90": 23,
            "p95": 22,
            "p99": 18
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
          "endpointId": "d4a6816a-826d-4988-a8ed-2caa3f7f398d",
          "cacheHitRate": 0.2630699790491588,
          "streamCancellation": true,
          "throughput": {
            "p50": 102.5,
            "p75": 72.25,
            "p90": 60,
            "p95": 56.4,
            "p99": 48.55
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
          "cacheHitRate": 0.42125177311018114,
          "streamCancellation": false,
          "throughput": {
            "p50": 240,
            "p75": 203,
            "p90": 166,
            "p95": 145,
            "p99": 103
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
          "cacheHitRate": 0.5298146065361514,
          "streamCancellation": true,
          "throughput": {
            "p50": 218,
            "p75": 188,
            "p90": 153,
            "p95": 133,
            "p99": 102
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
          "cacheHitRate": 0.40510198594734537,
          "streamCancellation": true,
          "throughput": {
            "p50": 207,
            "p75": 173,
            "p90": 136,
            "p95": 123,
            "p99": 104.58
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
          "cacheHitRate": 0.27560110407466315,
          "streamCancellation": true,
          "throughput": {
            "p50": 102,
            "p75": 84,
            "p90": 74,
            "p95": 68,
            "p99": 57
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
          "endpointId": "f487438c-e29a-408a-b38b-14045101a90d",
          "cacheHitRate": 0,
          "streamCancellation": false,
          "throughput": {
            "p50": 328,
            "p75": 201.5,
            "p90": 92,
            "p95": 48.3,
            "p99": 15
          }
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
          "endpointId": "eda49f69-50b8-4385-9ecd-8452c15a8253",
          "cacheHitRate": 0,
          "streamCancellation": false,
          "throughput": {
            "p50": 157,
            "p75": 142,
            "p90": 126,
            "p95": 108,
            "p99": 70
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
          "cacheHitRate": 0.8310758110222932,
          "streamCancellation": false,
          "throughput": {
            "p50": 161,
            "p75": 108.75,
            "p90": 82.5,
            "p95": 71,
            "p99": 53.4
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
            "p50": 357,
            "p75": 273,
            "p90": 198.1,
            "p95": 148.05,
            "p99": 105.81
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
            "p50": 73,
            "p75": 51,
            "p90": 37,
            "p95": 30,
            "p99": 18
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
          "cacheHitRate": 0.34716618934548654,
          "streamCancellation": true,
          "throughput": {
            "p50": 116,
            "p75": 103,
            "p90": 90,
            "p95": 82,
            "p99": 67.14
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
          "cacheHitRate": 0.6151405378777781,
          "streamCancellation": true,
          "throughput": {
            "p50": 113,
            "p75": 100,
            "p90": 97,
            "p95": 92.4,
            "p99": 80.28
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
          "cacheHitRate": 0.5691870770589175,
          "streamCancellation": false,
          "throughput": {
            "p50": 399,
            "p75": 340,
            "p90": 242,
            "p95": 180,
            "p99": 94.91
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
          "endpointId": "6a042b7a-82b2-425b-8d0f-4834f7be44dd",
          "cacheHitRate": 0.45471881338710096,
          "streamCancellation": false,
          "throughput": {
            "p50": 141,
            "p75": 115,
            "p90": 91,
            "p95": 70.25,
            "p99": 48.25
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
          "cacheHitRate": 0.6503743040046943,
          "streamCancellation": true,
          "throughput": {
            "p50": 1282,
            "p75": 934,
            "p90": 517.1,
            "p95": 339,
            "p99": 163.82
          }
        }
      ]
    },
    {
      "id": "minimax/minimax-m3",
      "name": "MiniMax M3",
      "rank": 29,
      "volume": "384B",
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
          "cacheHitRate": 0.9085896717851051,
          "streamCancellation": true,
          "throughput": {
            "p50": 31,
            "p75": 22,
            "p90": 16,
            "p95": 14,
            "p99": 8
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
          "cacheHitRate": 0.7945777336144555,
          "streamCancellation": true,
          "throughput": {
            "p50": 169,
            "p75": 116,
            "p90": 82,
            "p95": 66,
            "p99": 43.67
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
          "cacheHitRate": 0.6350937997640604,
          "streamCancellation": true,
          "throughput": {
            "p50": 20,
            "p75": 18,
            "p90": 15,
            "p95": 14,
            "p99": 11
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
          "cacheHitRate": 0.7440354106178784,
          "streamCancellation": true,
          "throughput": {
            "p50": 23,
            "p75": 19,
            "p90": 17,
            "p95": 14.6,
            "p99": 11.84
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
          "cacheHitRate": 0.7248805233437728,
          "streamCancellation": true,
          "throughput": {
            "p50": 114,
            "p75": 78,
            "p90": 55,
            "p95": 41,
            "p99": 24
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
          "cacheHitRate": 0.9910212377537198,
          "streamCancellation": true,
          "throughput": {
            "p50": 65.5,
            "p75": 32,
            "p90": 22,
            "p95": 20,
            "p99": 18
          }
        }
      ]
    },
    {
      "id": "qwen/qwen3.6-35b-a3b",
      "name": "Qwen3.6 35B A3B",
      "rank": 30,
      "volume": "370B",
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
          "cacheHitRate": 0.13949744121239344,
          "streamCancellation": false,
          "throughput": {
            "p50": 44,
            "p75": 36,
            "p90": 30,
            "p95": 26,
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
          "cacheHitRate": 0.1727330571619533,
          "streamCancellation": false,
          "throughput": {
            "p50": 155,
            "p75": 120.5,
            "p90": 97,
            "p95": 81,
            "p99": 59.5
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
            "p50": 60,
            "p75": 32,
            "p90": 19.4,
            "p95": 13.2,
            "p99": 7.24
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
          "cacheHitRate": 0.5536911875886904,
          "streamCancellation": false,
          "throughput": {
            "p50": 77,
            "p75": 58,
            "p90": 45,
            "p95": 38,
            "p99": 19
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
          "cacheHitRate": 0.23229913993019313,
          "streamCancellation": true,
          "throughput": {
            "p50": 159,
            "p75": 131,
            "p90": 104,
            "p95": 83,
            "p99": 53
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
          "cacheHitRate": 0.45493535189300693,
          "streamCancellation": true,
          "throughput": {
            "p50": 79,
            "p75": 61,
            "p90": 46,
            "p95": 35,
            "p99": 18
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
          "cacheHitRate": 0.5834326658463428,
          "streamCancellation": true,
          "throughput": {
            "p50": 45,
            "p75": 36,
            "p90": 27,
            "p95": 22,
            "p99": 14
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
          "cacheHitRate": 0.40085683692196133,
          "streamCancellation": true,
          "throughput": {
            "p50": 43,
            "p75": 32,
            "p90": 21.2,
            "p95": 17,
            "p99": 8.02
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
          "cacheHitRate": 0.8392357776289617,
          "streamCancellation": false,
          "throughput": {
            "p50": 99,
            "p75": 71,
            "p90": 53,
            "p95": 40,
            "p99": 23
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
          "cacheHitRate": 0.16316537940400708,
          "streamCancellation": true,
          "throughput": {
            "p50": 42,
            "p75": 38,
            "p90": 33.4,
            "p95": 27.8,
            "p99": 12.88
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
          "cacheHitRate": 0.7894582170403568,
          "streamCancellation": false,
          "throughput": {
            "p50": 59.5,
            "p75": 19.5,
            "p90": 7.3,
            "p95": 4.15,
            "p99": 1.03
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
            "p50": 33,
            "p75": 28,
            "p90": 23,
            "p95": 21,
            "p99": 19.6
          }
        }
      ]
    },
    {
      "id": "deepseek/deepseek-v3.2",
      "name": "DeepSeek V3.2",
      "rank": 31,
      "volume": "290B",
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
          "cacheHitRate": 0.6654262751826742,
          "streamCancellation": false,
          "throughput": {
            "p50": 16,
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
          "endpointId": "25415f3d-51aa-4d10-b465-dafe06e06d26",
          "cacheHitRate": 0.5206258017965197,
          "streamCancellation": true,
          "throughput": {
            "p50": 18,
            "p75": 15,
            "p90": 10,
            "p95": 8,
            "p99": 5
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
          "cacheHitRate": 0.5535753397918164,
          "streamCancellation": true,
          "throughput": {
            "p50": 17,
            "p75": 13,
            "p90": 9,
            "p95": 7,
            "p99": 5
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
          "streamCancellation": true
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
          "status": -2,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "79268b39-fdd2-49ae-bdfc-ef3af90f0c3c",
          "cacheHitRate": 0.3812229580519188,
          "streamCancellation": true,
          "throughput": {
            "p50": 25,
            "p75": 17,
            "p90": 12,
            "p95": 9,
            "p99": 5
          }
        }
      ]
    },
    {
      "id": "nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free",
      "name": "Nemotron 3 Nano Omni (free)",
      "rank": 32,
      "volume": "203B",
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
          "cacheHitRate": 0.7590918168122521,
          "streamCancellation": true,
          "throughput": {
            "p50": 95,
            "p75": 72,
            "p90": 50,
            "p95": 38,
            "p99": 18
          }
        }
      ]
    },
    {
      "id": "recursive/flint-v1.0:free",
      "name": "Flint (free)",
      "rank": 33,
      "volume": "192B",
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
          "endpointId": "f7fc4000-7bc0-4724-9f77-49f3b5a43926",
          "cacheHitRate": 0.5439286376658518,
          "streamCancellation": false,
          "throughput": {
            "p50": 26,
            "p75": 22,
            "p90": 18,
            "p95": 15,
            "p99": 9
          }
        }
      ]
    },
    {
      "id": "mistralai/mistral-large-4-0",
      "name": "Mistral Large 4",
      "rank": 34,
      "volume": "188B",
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
          "cacheHitRate": 0.9573050808762608,
          "streamCancellation": false,
          "throughput": {
            "p50": 70,
            "p75": 44,
            "p90": 23,
            "p95": 13,
            "p99": 5
          }
        }
      ]
    },
    {
      "id": "openai/gpt-oss-20b",
      "name": "gpt-oss-20b",
      "rank": 35,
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
          "cacheHitRate": 0.1989632254969971,
          "streamCancellation": false,
          "throughput": {
            "p50": 85,
            "p75": 65,
            "p90": 47,
            "p95": 36,
            "p99": 18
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
          "cacheHitRate": 0.44555153527600044,
          "streamCancellation": true,
          "throughput": {
            "p50": 79,
            "p75": 62,
            "p90": 50,
            "p95": 42,
            "p99": 29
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
          "cacheHitRate": 0.08120947650217415,
          "streamCancellation": true,
          "throughput": {
            "p50": 81,
            "p75": 60,
            "p90": 43,
            "p95": 35,
            "p99": 21.22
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
          "cacheHitRate": 0.15165161711738648,
          "streamCancellation": true,
          "throughput": {
            "p50": 173,
            "p75": 153,
            "p90": 131,
            "p95": 116,
            "p99": 84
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
          "cacheHitRate": 0.41584621403189354,
          "streamCancellation": true,
          "throughput": {
            "p50": 110,
            "p75": 91,
            "p90": 78,
            "p95": 68,
            "p99": 47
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
          "cacheHitRate": 0.35068706386289505,
          "streamCancellation": true,
          "throughput": {
            "p50": 127,
            "p75": 88.25,
            "p90": 66,
            "p95": 54.1,
            "p99": 43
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
            "p50": 39,
            "p75": 26,
            "p90": 18,
            "p95": 16,
            "p99": 15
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
          "endpointId": "9dd64d3e-4b3f-4cf0-b045-35a2c5e1c821",
          "cacheHitRate": 0,
          "streamCancellation": false,
          "throughput": {
            "p50": 236.5,
            "p75": 183,
            "p90": 144.3,
            "p95": 125.15,
            "p99": 91.26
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
          "endpointId": "3dab0c5c-47bb-4f84-aaf0-dcc5aec260bf",
          "cacheHitRate": 0,
          "streamCancellation": false,
          "throughput": {
            "p50": 263,
            "p75": 220,
            "p90": 141,
            "p95": 120,
            "p99": 100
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
          "cacheHitRate": 0.40873954447968536,
          "streamCancellation": false,
          "throughput": {
            "p50": 646,
            "p75": 449,
            "p90": 254,
            "p95": 177,
            "p99": 101.91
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
          "cacheHitRate": 0.6644436030048781,
          "streamCancellation": false,
          "throughput": {
            "p50": 140,
            "p75": 131,
            "p90": 117.9,
            "p95": 96.9,
            "p99": 52.57
          }
        }
      ]
    },
    {
      "id": "nvidia/nemotron-3.5-super-vl",
      "name": "Nemotron 3.5 Super VL",
      "rank": 36,
      "volume": "123B",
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
          "cacheHitRate": 0.012920124860894163,
          "streamCancellation": false,
          "throughput": {
            "p50": 31,
            "p75": 19,
            "p90": 11,
            "p95": 9,
            "p99": 5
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
          "cacheHitRate": 0.33609226772825934,
          "streamCancellation": true,
          "throughput": {
            "p50": 226,
            "p75": 172,
            "p90": 116,
            "p95": 93,
            "p99": 66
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
          "cacheHitRate": 0.2963924251507564,
          "streamCancellation": false,
          "throughput": {
            "p50": 85,
            "p75": 51,
            "p90": 31,
            "p95": 19,
            "p99": 6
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
          "cacheHitRate": 0.7690850117560848,
          "streamCancellation": false,
          "throughput": {
            "p50": 42,
            "p75": 34,
            "p90": 26,
            "p95": 20,
            "p99": 12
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
          "cacheHitRate": 0.9294768673525271,
          "streamCancellation": true,
          "throughput": {
            "p50": 347.5,
            "p75": 193.25,
            "p90": 108,
            "p95": 89,
            "p99": 58.65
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
          "cacheHitRate": 0.5253472771058166,
          "streamCancellation": true,
          "throughput": {
            "p50": 125,
            "p75": 102,
            "p90": 67,
            "p95": 48,
            "p99": 28.33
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
          "cacheHitRate": 0.7673542736570708,
          "streamCancellation": true,
          "throughput": {
            "p50": 193,
            "p75": 132,
            "p90": 97,
            "p95": 67.5,
            "p99": 31.5
          }
        },
        {
          "provider": "Io Net",
          "tag": "io-net/nvfp4",
          "tier": null,
          "rates": [
            0.18,
            0.07,
            0.49
          ],
          "status": -5,
          "quantization": "nvfp4",
          "privacy": "private",
          "endpointId": "e8814018-a4b1-47b7-b428-0ee09ed36de6",
          "cacheHitRate": 0.12172163842887658,
          "streamCancellation": true,
          "throughput": {
            "p50": 68,
            "p75": 23,
            "p90": 3,
            "p95": 2,
            "p99": 1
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
          "cacheHitRate": 0.27974547596226024,
          "streamCancellation": true,
          "throughput": {
            "p50": 203.5,
            "p75": 152.25,
            "p90": 105,
            "p95": 90,
            "p99": 62.14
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
          "cacheHitRate": 0.8322288759115892,
          "streamCancellation": true,
          "throughput": {
            "p50": 284.5,
            "p75": 177,
            "p90": 88,
            "p95": 53,
            "p99": 32.81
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
          "cacheHitRate": 0.2798293144439941,
          "streamCancellation": false,
          "throughput": {
            "p50": 260,
            "p75": 121.5,
            "p90": 108.2,
            "p95": 82.7,
            "p99": 29
          }
        }
      ]
    },
    {
      "id": "inclusionai/ling-3.0-flash",
      "name": "Ling 3.0 Flash",
      "rank": 37,
      "volume": "115B",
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
          "cacheHitRate": 0.49142832526582236,
          "streamCancellation": false,
          "throughput": {
            "p50": 92,
            "p75": 79,
            "p90": 65,
            "p95": 54,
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
          "cacheHitRate": 0.5744522954903077,
          "streamCancellation": true,
          "throughput": {
            "p50": 106,
            "p75": 66,
            "p90": 55,
            "p95": 49,
            "p99": 38.23
          }
        }
      ]
    },
    {
      "id": "moonshotai/kimi-k2.6",
      "name": "Kimi K2.6",
      "rank": 38,
      "volume": "74.6B",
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
          "endpointId": "b16f9c10-99ee-4a75-bd5f-7f9b8b2b2b06",
          "cacheHitRate": 0.5166479240277244,
          "streamCancellation": true,
          "throughput": {
            "p50": 38,
            "p75": 31,
            "p90": 24,
            "p95": 21,
            "p99": 11.6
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
          "cacheHitRate": 0.5960666329153501,
          "streamCancellation": true,
          "throughput": {
            "p50": 38,
            "p75": 35,
            "p90": 30.8,
            "p95": 29.4,
            "p99": 25.64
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
          "streamCancellation": true
        },
        {
          "provider": "Inceptron",
          "tag": "inceptron/int4",
          "tier": null,
          "rates": [
            0.6474,
            0.15,
            3.15
          ],
          "status": 0,
          "quantization": "int4",
          "privacy": "private",
          "endpointId": "9bdd7d54-5cfa-4fa8-988b-345ef4b9fd68",
          "cacheHitRate": 0.6775080209419377,
          "streamCancellation": false,
          "throughput": {
            "p50": 73,
            "p75": 58,
            "p90": 41,
            "p95": 33,
            "p99": 22.54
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
          "cacheHitRate": 0.5441484634013172,
          "streamCancellation": true,
          "throughput": {
            "p50": 126,
            "p75": 81,
            "p90": 52,
            "p95": 43,
            "p99": 28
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
          "cacheHitRate": 0.7411776986269526,
          "streamCancellation": true,
          "throughput": {
            "p50": 46,
            "p75": 38,
            "p90": 33,
            "p95": 30,
            "p99": 21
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
          "cacheHitRate": 0.7933751579842688,
          "streamCancellation": true,
          "throughput": {
            "p50": 15,
            "p75": 11,
            "p90": 6,
            "p95": 4,
            "p99": 2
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
          "cacheHitRate": 0.2728054482015597,
          "streamCancellation": true,
          "throughput": {
            "p50": 19,
            "p75": 14,
            "p90": 9,
            "p95": 6,
            "p99": 2.55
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
          "cacheHitRate": 0.4700066378104171,
          "streamCancellation": true,
          "throughput": {
            "p50": 39,
            "p75": 29,
            "p90": 22.6,
            "p95": 14.3,
            "p99": 10.58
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
          "cacheHitRate": 0.5727939468356951,
          "streamCancellation": false,
          "throughput": {
            "p50": 19,
            "p75": 16,
            "p90": 14,
            "p95": 12,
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
          "cacheHitRate": 0.6659454726985249,
          "streamCancellation": true,
          "throughput": {
            "p50": 24,
            "p75": 17,
            "p90": 14,
            "p95": 13.35,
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
          "endpointId": "b76c0aab-9b92-40d1-93cc-2e39523475e2",
          "cacheHitRate": 0.731116963929348,
          "streamCancellation": true,
          "throughput": {
            "p50": 12,
            "p75": 9,
            "p90": 6,
            "p95": 5,
            "p99": 4
          }
        }
      ]
    },
    {
      "id": "nvidia/nemotron-3-ultra-550b-a55b",
      "name": "Nemotron 3 Ultra",
      "rank": 39,
      "volume": "70.7B",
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
          "cacheHitRate": 0.49743151902763416,
          "streamCancellation": false,
          "throughput": {
            "p50": 147,
            "p75": 102,
            "p90": 26,
            "p95": 18,
            "p99": 10.4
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
          "cacheHitRate": 0.1692750231583053,
          "streamCancellation": true,
          "throughput": {
            "p50": 135,
            "p75": 101.25,
            "p90": 76.2,
            "p95": 64.65,
            "p99": 47.69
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
          "cacheHitRate": 0.9634484621992625,
          "streamCancellation": true,
          "throughput": {
            "p50": 193,
            "p75": 152,
            "p90": 119,
            "p95": 93,
            "p99": 64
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
          "cacheHitRate": 0.2864043760774224,
          "streamCancellation": true,
          "throughput": {
            "p50": 78,
            "p75": 51,
            "p90": 31,
            "p95": 23,
            "p99": 14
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
          "cacheHitRate": 0.3117510637003433,
          "streamCancellation": true,
          "throughput": {
            "p50": 170,
            "p75": 137,
            "p90": 116,
            "p95": 101,
            "p99": 84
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
          "cacheHitRate": 0.81140360807055,
          "streamCancellation": true,
          "throughput": {
            "p50": 156,
            "p75": 105,
            "p90": 65,
            "p95": 50,
            "p99": 32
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
          "cacheHitRate": 0.07004620794230541,
          "streamCancellation": true,
          "throughput": {
            "p50": 109,
            "p75": 97,
            "p90": 84,
            "p95": 73,
            "p99": 50.72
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
          "cacheHitRate": 0.5280287094605568,
          "streamCancellation": true,
          "throughput": {
            "p50": 164,
            "p75": 117,
            "p90": 87.2,
            "p95": 75.2,
            "p99": 38.64
          }
        }
      ]
    },
    {
      "id": "liquid/lfm-3-1.7b:free",
      "name": "LFM3-1.7B (free)",
      "rank": 40,
      "volume": "66.7B",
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
          "cacheHitRate": 0.4717210212256125,
          "streamCancellation": true,
          "throughput": {
            "p50": 139,
            "p75": 80,
            "p90": 38,
            "p95": 25,
            "p99": 11
          }
        }
      ]
    },
    {
      "id": "meta/muse-spark-open",
      "name": "Muse Spark Open",
      "rank": 41,
      "volume": "57.5B",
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
          "cacheHitRate": 0.9203554900503804,
          "streamCancellation": true,
          "throughput": {
            "p50": 131,
            "p75": 106,
            "p90": 81,
            "p95": 67,
            "p99": 41.91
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
          "cacheHitRate": 0.8422521367824658,
          "streamCancellation": true,
          "throughput": {
            "p50": 52,
            "p75": 23,
            "p90": 10,
            "p95": 5,
            "p99": 3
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
          "cacheHitRate": 0.9680475904950151,
          "streamCancellation": false,
          "throughput": {
            "p50": 56,
            "p75": 40,
            "p90": 29,
            "p95": 23,
            "p99": 16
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
          "cacheHitRate": 0.9082771481962155,
          "streamCancellation": true,
          "throughput": {
            "p50": 171,
            "p75": 126,
            "p90": 80.6,
            "p95": 72,
            "p99": 40.96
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
          "cacheHitRate": 0.7560885073507521,
          "streamCancellation": true,
          "throughput": {
            "p50": 152,
            "p75": 118,
            "p90": 82,
            "p95": 69,
            "p99": 44.87
          }
        }
      ]
    },
    {
      "id": "qwen/qwen3.5-397b-a17b",
      "name": "Qwen3.5 397B A17B",
      "rank": 42,
      "volume": "55.6B",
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
          "endpointId": "2883e3cd-4c2b-43e1-89a9-79ec53226813",
          "cacheHitRate": 0,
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
          "endpointId": "180484a2-e24b-495a-ba41-b34b680d5a9f",
          "cacheHitRate": 0,
          "streamCancellation": false,
          "throughput": {
            "p50": 29,
            "p75": 24,
            "p90": 20,
            "p95": 18,
            "p99": 14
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
          "endpointId": "43089c62-fc4d-4908-a8ca-188eaf2cbb9e",
          "cacheHitRate": 0.5723371407100792,
          "streamCancellation": true,
          "throughput": {
            "p50": 48,
            "p75": 31,
            "p90": 22,
            "p95": 19,
            "p99": 14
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
          "endpointId": "c44f326d-715f-4c77-9526-1ecc3416078e",
          "cacheHitRate": 0.21223684207899787,
          "streamCancellation": true,
          "throughput": {
            "p50": 65,
            "p75": 52,
            "p90": 40,
            "p95": 33,
            "p99": 24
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
          "endpointId": "b32658ba-56b3-48a5-a2d3-2d05ab75612c",
          "cacheHitRate": 0.10611312060600238,
          "streamCancellation": true,
          "throughput": {
            "p50": 82,
            "p75": 63,
            "p90": 42,
            "p95": 31,
            "p99": 17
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
          "endpointId": "8e7515d3-4907-4d36-a4ad-0e3c9c1fc33d",
          "cacheHitRate": 0.05074710795290196,
          "streamCancellation": true,
          "throughput": {
            "p50": 45,
            "p75": 33,
            "p90": 23,
            "p95": 20,
            "p99": 15.9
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
          "endpointId": "b67fac87-8915-4264-950f-5e3662c346d1",
          "cacheHitRate": 0.41170419718930534,
          "streamCancellation": true,
          "throughput": {
            "p50": 49,
            "p75": 37.5,
            "p90": 28,
            "p95": 24,
            "p99": 16
          }
        }
      ]
    },
    {
      "id": "deepseek/deepseek-chat-v3.1",
      "name": "DeepSeek V3.1",
      "rank": 43,
      "volume": "52.1B",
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
          "cacheHitRate": 0.48305431376092844,
          "streamCancellation": true,
          "throughput": {
            "p50": 31,
            "p75": 23,
            "p90": 17,
            "p95": 13,
            "p99": 8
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
          "cacheHitRate": 0.1453852385053389,
          "streamCancellation": false,
          "throughput": {
            "p50": 22,
            "p75": 20,
            "p90": 18,
            "p95": 17,
            "p99": 9.76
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
          "endpointId": "c55d8fd3-2319-4fe0-b929-12a6abe79e52",
          "cacheHitRate": 0.4416981235220678,
          "streamCancellation": true,
          "throughput": {
            "p50": 93,
            "p75": 82,
            "p90": 70,
            "p95": 62,
            "p99": 41.36
          }
        }
      ]
    },
    {
      "id": "qwen/qwen3.5-9b",
      "name": "Qwen3.5-9B",
      "rank": 44,
      "volume": "47.1B",
      "endpoints": [
        {
          "provider": "PrimeIntellect",
          "tag": "primeintellect/flex",
          "tier": "flex",
          "rates": [
            0.031,
            0.028,
            0.046
          ],
          "status": 0,
          "quantization": "bf16",
          "privacy": "private",
          "endpointId": "ce2f31de-296c-48f7-bb11-cd4cf51abc12",
          "cacheHitRate": 0,
          "streamCancellation": false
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
          "cacheHitRate": 0.2708867018731535,
          "streamCancellation": false,
          "throughput": {
            "p50": 93,
            "p75": 75.5,
            "p90": 47,
            "p95": 38.2,
            "p99": 22.68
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
          "status": 0,
          "quantization": "bf16",
          "privacy": "private",
          "endpointId": "a764e0ee-804a-42cf-960e-5b0bb0b43edc",
          "cacheHitRate": 0,
          "streamCancellation": true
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
          "cacheHitRate": 0.32324512395936367,
          "streamCancellation": false,
          "throughput": {
            "p50": 180,
            "p75": 96,
            "p90": 48,
            "p95": 24,
            "p99": 7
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
          "cacheHitRate": 0.004459175447477922,
          "streamCancellation": false,
          "throughput": {
            "p50": 28,
            "p75": 17,
            "p90": 11,
            "p95": 8,
            "p99": 6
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
          "streamCancellation": true,
          "throughput": {
            "p50": 61,
            "p75": 52,
            "p90": 32,
            "p95": 26,
            "p99": 16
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
          "endpointId": "02b618a1-b3fa-4b5c-8626-45c0e7c157d0",
          "cacheHitRate": 0.47943309088614383,
          "streamCancellation": true,
          "throughput": {
            "p50": 119,
            "p75": 102,
            "p90": 80,
            "p95": 68,
            "p99": 39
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
            "p50": 60,
            "p75": 49,
            "p90": 37,
            "p95": 30,
            "p99": 16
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
          "cacheHitRate": 0.0058819230195958595,
          "streamCancellation": false,
          "throughput": {
            "p50": 180,
            "p75": 106,
            "p90": 61,
            "p95": 42,
            "p99": 15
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
          "cacheHitRate": 0.45071746936297746,
          "streamCancellation": true,
          "throughput": {
            "p50": 123.5,
            "p75": 104,
            "p90": 83,
            "p95": 74.75,
            "p99": 60.75
          }
        }
      ]
    },
    {
      "id": "qwen/qwen3-235b-a22b-2507",
      "name": "Qwen3 235B A22B Instruct 2507",
      "rank": 45,
      "volume": "46.7B",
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
          "endpointId": "74e6c8bb-6e8e-4c7c-b3ab-e64ade49b329",
          "cacheHitRate": 0,
          "streamCancellation": true,
          "throughput": {
            "p50": 20,
            "p75": 16,
            "p90": 12,
            "p95": 10,
            "p99": 6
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
          "endpointId": "3e3e2284-a12c-46b5-b3db-bc4eb148c7d9",
          "cacheHitRate": 0,
          "streamCancellation": true,
          "throughput": {
            "p50": 24,
            "p75": 20,
            "p90": 16,
            "p95": 13,
            "p99": 9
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
          "endpointId": "c232dbfb-e542-4f7d-829d-c09f39f7cb39",
          "cacheHitRate": 0,
          "streamCancellation": true,
          "throughput": {
            "p50": 25,
            "p75": 21,
            "p90": 16,
            "p95": 14.45,
            "p99": 10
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
          "endpointId": "043eb28f-fc28-4b0d-9800-b249fcfcfbf9",
          "cacheHitRate": 0.5831272348928073,
          "streamCancellation": true,
          "throughput": {
            "p50": 35,
            "p75": 27,
            "p90": 21,
            "p95": 18,
            "p99": 12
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
          "endpointId": "9e9cb601-dc7d-4529-b7f9-5a410ee07363",
          "cacheHitRate": 0.24007508991393348,
          "streamCancellation": true,
          "throughput": {
            "p50": 31,
            "p75": 24,
            "p90": 19,
            "p95": 16,
            "p99": 11
          }
        }
      ]
    },
    {
      "id": "moonshotai/kimi-k2.7-code",
      "name": "Kimi K2.7 Code",
      "rank": 46,
      "volume": "46.4B",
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
          "cacheHitRate": 0.47728617516914346,
          "streamCancellation": true,
          "throughput": {
            "p50": 100,
            "p75": 79,
            "p90": 64,
            "p95": 57.7,
            "p99": 44.14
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
          "cacheHitRate": 0.8312111553192164,
          "streamCancellation": false,
          "throughput": {
            "p50": 62,
            "p75": 43,
            "p90": 32,
            "p95": 24.8,
            "p99": 11.56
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
          "cacheHitRate": 0.9615823867677371,
          "streamCancellation": false,
          "throughput": {
            "p50": 21,
            "p75": 17,
            "p90": 14,
            "p95": 12,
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
          "endpointId": "ddb46cb3-7a0d-46af-9d0c-dc73857999f8",
          "cacheHitRate": 0.7537492957862315,
          "streamCancellation": false,
          "throughput": {
            "p50": 64,
            "p75": 54,
            "p90": 48,
            "p95": 44,
            "p99": 31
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
          "cacheHitRate": 0.8163084756072023,
          "streamCancellation": true,
          "throughput": {
            "p50": 63,
            "p75": 37,
            "p90": 23,
            "p95": 17,
            "p99": 10.92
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
          "cacheHitRate": 0.8178927904011305,
          "streamCancellation": true,
          "throughput": {
            "p50": 114,
            "p75": 95,
            "p90": 63,
            "p95": 44.5,
            "p99": 27
          }
        }
      ]
    },
    {
      "id": "deepseek/deepseek-v4-flash-vision-exp",
      "name": "DeepSeek V4 Flash Vision Exp",
      "rank": 47,
      "volume": "46.1B",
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
          "endpointId": "2ae2016d-4913-47c3-8f95-3e0870ff2da6",
          "cacheHitRate": 0.7141860789510392,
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
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "53d3d2f0-295e-4fcc-8031-a4f19d41a9cd",
          "cacheHitRate": 0.8338069096151736,
          "streamCancellation": true,
          "throughput": {
            "p50": 30,
            "p75": 24,
            "p90": 19,
            "p95": 17,
            "p99": 11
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
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "712a7e6c-9757-47c6-850a-a5212ae40554",
          "cacheHitRate": 0.16759410801963995,
          "streamCancellation": true
        }
      ]
    },
    {
      "id": "tencent/hy4-preview",
      "name": "Hy4 preview",
      "rank": 48,
      "volume": "44.8B",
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
          "cacheHitRate": 0.8896634545654961,
          "streamCancellation": false,
          "throughput": {
            "p50": 75,
            "p75": 50.75,
            "p90": 42,
            "p95": 36.85,
            "p99": 26.94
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
          "cacheHitRate": 0.9577992706463123,
          "streamCancellation": false,
          "throughput": {
            "p50": 36,
            "p75": 26,
            "p90": 18,
            "p95": 12,
            "p99": 6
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
      "id": "z-ai/glm-4.7",
      "name": "GLM 4.7",
      "rank": 49,
      "volume": "40.6B",
      "endpoints": [
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/fp4/flex",
          "tier": "flex",
          "rates": [
            0.32,
            0.064,
            1.4
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "9e52fef2-1110-4e89-b8ab-aff5766cc2f6",
          "cacheHitRate": 0.7566231996973324,
          "streamCancellation": true,
          "throughput": {
            "p50": 29,
            "p75": 19,
            "p90": 11,
            "p95": 7,
            "p99": 4
          }
        },
        {
          "provider": "Venice",
          "tag": "venice/fp4",
          "tier": null,
          "rates": [
            0.4,
            0.08,
            1.75
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "f99f5dca-50a5-4169-a758-60b2cd09d599",
          "cacheHitRate": 0.13434808640363763,
          "streamCancellation": true,
          "throughput": {
            "p50": 44,
            "p75": 33,
            "p90": 26.7,
            "p95": 22,
            "p99": 12.07
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/fp4",
          "tier": null,
          "rates": [
            0.4,
            0.08,
            1.75
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "ab79ffa8-8dcc-41c4-9a9f-6cc408135243",
          "cacheHitRate": 0.5065013960667452,
          "streamCancellation": true,
          "throughput": {
            "p50": 42,
            "p75": 32,
            "p90": 24,
            "p95": 19,
            "p99": 10
          }
        },
        {
          "provider": "Novita",
          "tag": "novita/fp8",
          "tier": null,
          "rates": [
            0.6,
            0.11,
            2.2
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "53d155e7-021c-4268-bde4-991847ef8389",
          "cacheHitRate": 0.6402083812262254,
          "streamCancellation": true,
          "throughput": {
            "p50": 33,
            "p75": 26,
            "p90": 21,
            "p95": 18,
            "p99": 12
          }
        },
        {
          "provider": "Z.AI",
          "tag": "z-ai/fp4",
          "tier": null,
          "rates": [
            0.6,
            0.11,
            2.2
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "logs",
          "endpointId": "be4acbf5-9fcf-4332-a01d-76dfeb6d7b99",
          "cacheHitRate": 0.6800477420079615,
          "streamCancellation": true,
          "throughput": {
            "p50": 48,
            "p75": 39,
            "p90": 29,
            "p95": 25.3,
            "p99": 16.04
          }
        },
        {
          "provider": "Mancer 2",
          "tag": "mancer/fp4",
          "tier": null,
          "rates": [
            0.7,
            0.35,
            2.5
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "cc473714-fdbf-40fa-b943-2fced9742a9a",
          "cacheHitRate": 0.3021531568299986,
          "streamCancellation": true,
          "throughput": {
            "p50": 39,
            "p75": 31,
            "p90": 24,
            "p95": 18.75,
            "p99": 9.55
          }
        }
      ]
    },
    {
      "id": "z-ai/glm-5",
      "name": "GLM 5",
      "rank": 50,
      "volume": "39.2B",
      "endpoints": [
        {
          "provider": "StreamLake",
          "tag": "streamlake/fp8",
          "tier": null,
          "rates": [
            0.6,
            0.12,
            1.92
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "d109ea64-6b71-42ab-9ab6-fe31d5f233e3",
          "cacheHitRate": 0.6869521727135451,
          "streamCancellation": true,
          "throughput": {
            "p50": 70,
            "p75": 56,
            "p90": 38,
            "p95": 29.85,
            "p99": 19.77
          }
        },
        {
          "provider": "Baidu",
          "tag": "baidu/fp8",
          "tier": null,
          "rates": [
            0.7,
            0.14,
            2.24
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "5511be67-bb6c-441b-8271-3037b1582491",
          "cacheHitRate": 0.6362406285404164,
          "streamCancellation": true,
          "throughput": {
            "p50": 41,
            "p75": 37,
            "p90": 33,
            "p95": 31,
            "p99": 22.26
          }
        },
        {
          "provider": "SiliconFlow",
          "tag": "siliconflow/fp8",
          "tier": null,
          "rates": [
            0.95,
            0.2,
            2.55
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "c173ea30-3dc0-4957-850e-f2df8c031f10",
          "cacheHitRate": 0.8564766387289527,
          "streamCancellation": false,
          "throughput": {
            "p50": 4,
            "p75": 3,
            "p90": 3,
            "p95": 3,
            "p99": 3
          }
        },
        {
          "provider": "Amazon Bedrock",
          "tag": "amazon-bedrock",
          "tier": null,
          "rates": [
            1,
            null,
            3.2
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "a53482cb-6c2a-4c86-a427-5a8ffcf59fb8",
          "cacheHitRate": 0.3845555142120076,
          "streamCancellation": false,
          "throughput": {
            "p50": 111,
            "p75": 101,
            "p90": 89.2,
            "p95": 77.3,
            "p99": 58.04
          }
        },
        {
          "provider": "Z.AI",
          "tag": "z-ai/fp8",
          "tier": null,
          "rates": [
            1,
            0.2,
            3.2
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "85146950-32c1-410b-9b81-4467d938fd16",
          "cacheHitRate": 0.9052295379744757,
          "streamCancellation": true,
          "throughput": {
            "p50": 54,
            "p75": 47,
            "p90": 40,
            "p95": 34,
            "p99": 22
          }
        }
      ]
    }
  ],
  "refreshedAt": "2026-12-02T02:01:14.354Z"
};
