window.OPEN_MODEL_DATA = {
  "weekThrough": "2026-12-15",
  "pricingDate": "2026-12-16",
  "models": [
    {
      "id": "deepseek/deepseek-v4.1-flash-1017",
      "name": "DeepSeek V4.1 Flash 1017",
      "rank": 1,
      "volume": "84.6T",
      "endpoints": [
        {
          "provider": "Relace",
          "tag": "relace/prime",
          "tier": "priority",
          "rates": [
            0.02,
            0.015,
            0.5
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "ff57e13d-c713-4374-aa19-0b8117c14f10",
          "cacheHitRate": 0.9104408135375641,
          "streamCancellation": true,
          "throughput": {
            "p50": 185,
            "p75": 128,
            "p90": 89,
            "p95": 71,
            "p99": 40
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
          "cacheHitRate": 0.9064683446075908,
          "streamCancellation": true,
          "throughput": {
            "p50": 207,
            "p75": 158,
            "p90": 111,
            "p95": 85,
            "p99": 50.91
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
          "cacheHitRate": 0.5518942496062734,
          "streamCancellation": false,
          "throughput": {
            "p50": 20,
            "p75": 16,
            "p90": 12,
            "p95": 12,
            "p99": 11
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
          "cacheHitRate": 0.821652421700593,
          "streamCancellation": true,
          "throughput": {
            "p50": 80,
            "p75": 63,
            "p90": 50,
            "p95": 44,
            "p99": 27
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
          "cacheHitRate": 0.9283747962307386,
          "streamCancellation": false,
          "throughput": {
            "p50": 139,
            "p75": 104,
            "p90": 72,
            "p95": 58,
            "p99": 36
          }
        },
        {
          "provider": "Particle AI",
          "tag": "particle-ai/global",
          "tier": null,
          "rates": [
            0.05,
            0.003,
            0.9
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "b4c4df22-c5d4-4f83-90ab-9292ea4e7bad",
          "cacheHitRate": 0.8520391302734692,
          "streamCancellation": true,
          "throughput": {
            "p50": 137,
            "p75": 100,
            "p90": 69,
            "p95": 55,
            "p99": 34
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
          "cacheHitRate": 0.9436952549677324,
          "streamCancellation": true,
          "throughput": {
            "p50": 194,
            "p75": 136,
            "p90": 87,
            "p95": 62,
            "p99": 36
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
          "cacheHitRate": 0.8910167756496191,
          "streamCancellation": false,
          "throughput": {
            "p50": 79,
            "p75": 63,
            "p90": 48,
            "p95": 40,
            "p99": 26.91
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
          "cacheHitRate": 0.9379431286502483,
          "streamCancellation": true,
          "throughput": {
            "p50": 166,
            "p75": 124,
            "p90": 92,
            "p95": 76,
            "p99": 46
          }
        },
        {
          "provider": "ModelRun",
          "tag": "modelrun/fp4",
          "tier": null,
          "rates": [
            0.06,
            0.001,
            0.28
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "8151dfde-838e-419d-95a3-f71683de8579",
          "cacheHitRate": 0.9370369521489196,
          "streamCancellation": true,
          "throughput": {
            "p50": 121,
            "p75": 94,
            "p90": 81,
            "p95": 70,
            "p99": 48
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
          "cacheHitRate": 0.9390354000384106,
          "streamCancellation": true,
          "throughput": {
            "p50": 156,
            "p75": 124,
            "p90": 101,
            "p95": 87,
            "p99": 57
          }
        },
        {
          "provider": "InferenceNet",
          "tag": "inference-net/us",
          "tier": null,
          "rates": [
            0.07,
            0.006,
            0.5
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "a74ca7c9-69a5-461d-ad10-93e3c04267b9",
          "cacheHitRate": 0.918030807319757,
          "streamCancellation": true,
          "throughput": {
            "p50": 167,
            "p75": 132,
            "p90": 98,
            "p95": 78,
            "p99": 45
          }
        },
        {
          "provider": "InferenceNet",
          "tag": "inference-net/fp8",
          "tier": null,
          "rates": [
            0.07,
            0.006,
            0.5
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "4231aea9-73af-4a2f-bd14-660b1d8b13b2",
          "cacheHitRate": 0.9269647030087422,
          "streamCancellation": true,
          "throughput": {
            "p50": 149,
            "p75": 123,
            "p90": 100,
            "p95": 82,
            "p99": 47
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
          "cacheHitRate": 0.9314949896766942,
          "streamCancellation": true,
          "throughput": {
            "p50": 94,
            "p75": 63,
            "p90": 38,
            "p95": 25,
            "p99": 11
          }
        },
        {
          "provider": "StepFun",
          "tag": "stepfun/fp8",
          "tier": null,
          "rates": [
            0.075,
            0.0015,
            0.3
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "66be8e3a-dd2d-4845-83d1-20d18305ae02",
          "cacheHitRate": 0.9315655293861175,
          "streamCancellation": true,
          "throughput": {
            "p50": 156,
            "p75": 117,
            "p90": 82,
            "p95": 65,
            "p99": 37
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
          "cacheHitRate": 0.9319602185726921,
          "streamCancellation": true,
          "throughput": {
            "p50": 100,
            "p75": 72,
            "p90": 48,
            "p95": 37,
            "p99": 20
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
          "cacheHitRate": 0.931610497020232,
          "streamCancellation": true,
          "throughput": {
            "p50": 93,
            "p75": 67.75,
            "p90": 47,
            "p95": 32,
            "p99": 13
          }
        },
        {
          "provider": "Baidu",
          "tag": "baidu/fp8",
          "tier": null,
          "rates": [
            0.0798,
            0.00171,
            0.32205
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "6b6dd19c-9bdc-4d62-b0ef-5d663bdb3efb",
          "cacheHitRate": 0.9000181284625411,
          "streamCancellation": true,
          "throughput": {
            "p50": 121,
            "p75": 83,
            "p90": 59,
            "p95": 45,
            "p99": 25
          }
        },
        {
          "provider": "Relace",
          "tag": "relace/fp4",
          "tier": null,
          "rates": [
            0.08,
            0.006,
            0.1
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "485d24f3-be58-4b01-b08e-62f7b9f1f6ac",
          "cacheHitRate": 0.932957076172627,
          "streamCancellation": true,
          "throughput": {
            "p50": 185,
            "p75": 132,
            "p90": 93,
            "p95": 72,
            "p99": 42
          }
        },
        {
          "provider": "Sail Research",
          "tag": "sail-research/fp4/us",
          "tier": null,
          "rates": [
            0.09,
            0.0003,
            0.3
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "8f31c510-c6ab-4ce3-9c0d-162d2d78fe02",
          "cacheHitRate": 0.9554829439341114,
          "streamCancellation": true,
          "throughput": {
            "p50": 176,
            "p75": 134,
            "p90": 96,
            "p95": 77,
            "p99": 45
          }
        },
        {
          "provider": "Sail Research",
          "tag": "sail-research/fp4",
          "tier": null,
          "rates": [
            0.09,
            0.0003,
            0.3
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "a79e9269-183e-4bf8-8d54-6f667d8be0b0",
          "cacheHitRate": 0.9500419200197293,
          "streamCancellation": true,
          "throughput": {
            "p50": 167,
            "p75": 129,
            "p90": 93,
            "p95": 74,
            "p99": 42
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
          "cacheHitRate": 0.9365433714729751,
          "streamCancellation": true,
          "throughput": {
            "p50": 142,
            "p75": 108,
            "p90": 81,
            "p95": 67,
            "p99": 38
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
          "cacheHitRate": 0.9038209846280049,
          "streamCancellation": true,
          "throughput": {
            "p50": 129,
            "p75": 103,
            "p90": 77,
            "p95": 63,
            "p99": 34
          }
        },
        {
          "provider": "PrimaLabs",
          "tag": "primalabs",
          "tier": null,
          "rates": [
            0.105,
            0.0021,
            0.42
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "c761fd08-36e0-4e18-9b6e-c5702325fe7e",
          "cacheHitRate": 0.928478162467042,
          "streamCancellation": false,
          "throughput": {
            "p50": 139,
            "p75": 102,
            "p90": 75,
            "p95": 60,
            "p99": 35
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
          "cacheHitRate": 0.9126480433038845,
          "streamCancellation": true,
          "throughput": {
            "p50": 55,
            "p75": 41,
            "p90": 33,
            "p95": 29,
            "p99": 21
          }
        },
        {
          "provider": "Anyscale",
          "tag": "anyscale",
          "tier": null,
          "rates": [
            0.108,
            0.00216,
            0.432
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "079a58bc-0184-40b5-87ad-235e08a7ae5b",
          "cacheHitRate": 0.956623216605615,
          "streamCancellation": false,
          "throughput": {
            "p50": 177,
            "p75": 133,
            "p90": 93,
            "p95": 70,
            "p99": 17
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
          "cacheHitRate": 0.9410403938499012,
          "streamCancellation": false,
          "throughput": {
            "p50": 160,
            "p75": 126,
            "p90": 95,
            "p95": 78,
            "p99": 48
          }
        },
        {
          "provider": "Hyperbolic",
          "tag": "hyperbolic/fp8",
          "tier": null,
          "rates": [
            0.15,
            0.003,
            0.6
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "07781316-fdbf-44d4-8e13-10225dc1ddc0",
          "cacheHitRate": 0.9269357382827796,
          "streamCancellation": true,
          "throughput": {
            "p50": 148,
            "p75": 110,
            "p90": 84,
            "p95": 71,
            "p99": 49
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
          "cacheHitRate": 0.9437251729882312,
          "streamCancellation": true,
          "throughput": {
            "p50": 103,
            "p75": 75,
            "p90": 48,
            "p95": 35,
            "p99": 18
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
          "cacheHitRate": 0.9325582958263448,
          "streamCancellation": false,
          "throughput": {
            "p50": 139,
            "p75": 101,
            "p90": 74,
            "p95": 58,
            "p99": 37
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
          "cacheHitRate": 0.8682978355770135,
          "streamCancellation": true,
          "throughput": {
            "p50": 128,
            "p75": 79,
            "p90": 45,
            "p95": 31.55,
            "p99": 12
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
          "cacheHitRate": 0.9511965897115197,
          "streamCancellation": false,
          "throughput": {
            "p50": 31,
            "p75": 18.5,
            "p90": 7,
            "p95": 5,
            "p99": 3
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
          "cacheHitRate": 0.9404874127068819,
          "streamCancellation": true,
          "throughput": {
            "p50": 199,
            "p75": 129,
            "p90": 77,
            "p95": 50.5,
            "p99": 16.3
          }
        },
        {
          "provider": "Venice",
          "tag": "venice/fp8",
          "tier": null,
          "rates": [
            0.165,
            0.0045,
            0.6675
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "57183cbe-82ab-4f1b-9d23-6cfdd0f7221b",
          "cacheHitRate": 0.8639649895328817,
          "streamCancellation": true,
          "throughput": {
            "p50": 127.5,
            "p75": 81,
            "p90": 50,
            "p95": 37,
            "p99": 22
          }
        },
        {
          "provider": "Inceptron",
          "tag": "inceptron/fp4",
          "tier": null,
          "rates": [
            0.175,
            0.006,
            0.8
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "5aeb824f-5c97-4fc2-8a13-d1ccb8efefa1",
          "cacheHitRate": 0.962344669746068,
          "streamCancellation": false,
          "throughput": {
            "p50": 107,
            "p75": 85,
            "p90": 67,
            "p95": 54,
            "p99": 28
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
          "cacheHitRate": 0.9580745385919636,
          "streamCancellation": false,
          "throughput": {
            "p50": 131,
            "p75": 97,
            "p90": 68,
            "p95": 51,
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
          "cacheHitRate": 0.7915582611402344,
          "streamCancellation": false,
          "throughput": {
            "p50": 195,
            "p75": 159,
            "p90": 126,
            "p95": 103,
            "p99": 48.82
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
          "cacheHitRate": 0.9414953294884559,
          "streamCancellation": true,
          "throughput": {
            "p50": 177,
            "p75": 134,
            "p90": 91,
            "p95": 66,
            "p99": 30.91
          }
        },
        {
          "provider": "Together",
          "tag": "together/spot",
          "tier": null,
          "rates": [
            0.2,
            0.004,
            0.8
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "af5a8b31-5574-4cb8-83f4-10f1fb64e6a1",
          "cacheHitRate": 0.9522060457826901,
          "streamCancellation": true,
          "throughput": {
            "p50": 226,
            "p75": 169,
            "p90": 112,
            "p95": 80,
            "p99": 27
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
          "cacheHitRate": 0.9350403654313542,
          "streamCancellation": true,
          "throughput": {
            "p50": 223,
            "p75": 165,
            "p90": 115,
            "p95": 91,
            "p99": 48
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
          "cacheHitRate": 0.8097169917175385,
          "streamCancellation": true,
          "throughput": {
            "p50": 195,
            "p75": 145,
            "p90": 96,
            "p95": 72,
            "p99": 21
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
          "cacheHitRate": 0.9119561186766337,
          "streamCancellation": true,
          "throughput": {
            "p50": 204,
            "p75": 158,
            "p90": 113,
            "p95": 82,
            "p99": 23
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
          "cacheHitRate": 0.9291102058968242,
          "streamCancellation": true,
          "throughput": {
            "p50": 105,
            "p75": 78,
            "p90": 58,
            "p95": 47,
            "p99": 25
          }
        },
        {
          "provider": "Doubleword",
          "tag": "doubleword/fp8",
          "tier": null,
          "rates": [
            0.26,
            0.0052,
            1.04
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "0952b9e3-8358-4245-b7a1-93e7dafbd81a",
          "cacheHitRate": 0.8198261031556174,
          "streamCancellation": false,
          "throughput": {
            "p50": 220,
            "p75": 169,
            "p90": 119,
            "p95": 87,
            "p99": 39.1
          }
        },
        {
          "provider": "Confidential AI",
          "tag": "confidential-ai/fp8",
          "tier": null,
          "rates": [
            0.3,
            0.03,
            1.2
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "a9f54153-3761-40b3-b2cc-61230378cc56",
          "cacheHitRate": 0.7495676755936778,
          "streamCancellation": false,
          "throughput": {
            "p50": 91,
            "p75": 70,
            "p90": 50,
            "p95": 39,
            "p99": 25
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
          "cacheHitRate": 0.8778888950985996,
          "streamCancellation": false,
          "throughput": {
            "p50": 91,
            "p75": 71,
            "p90": 59,
            "p95": 53,
            "p99": 41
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
          "cacheHitRate": 0.9310528207771583,
          "streamCancellation": false,
          "throughput": {
            "p50": 314,
            "p75": 206,
            "p90": 132,
            "p95": 99,
            "p99": 42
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
          "cacheHitRate": 0.9101082662921701,
          "streamCancellation": true,
          "throughput": {
            "p50": 253,
            "p75": 206,
            "p90": 148,
            "p95": 117,
            "p99": 62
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
          "cacheHitRate": 0.1821944233354767,
          "streamCancellation": true,
          "throughput": {
            "p50": 27,
            "p75": 21,
            "p90": 17,
            "p95": 13,
            "p99": 10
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
          "cacheHitRate": 0.9723747493940823,
          "streamCancellation": false,
          "throughput": {
            "p50": 174,
            "p75": 113,
            "p90": 67,
            "p95": 50,
            "p99": 32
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
          "cacheHitRate": 0.9419307546924737,
          "streamCancellation": true,
          "throughput": {
            "p50": 201,
            "p75": 159,
            "p90": 109,
            "p95": 84,
            "p99": 40.21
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
          "cacheHitRate": 0.9561748028753226,
          "streamCancellation": true,
          "throughput": {
            "p50": 70,
            "p75": 14,
            "p90": 7,
            "p95": 5,
            "p99": 4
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
          "cacheHitRate": 0.9380859310923515,
          "streamCancellation": true,
          "throughput": {
            "p50": 205,
            "p75": 163,
            "p90": 120,
            "p95": 94,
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
          "endpointId": "bddfc3ba-e63a-443d-9adb-d4cef7ec7ac0",
          "cacheHitRate": 0.9278990876597402,
          "streamCancellation": true,
          "throughput": {
            "p50": 216,
            "p75": 158,
            "p90": 120,
            "p95": 96,
            "p99": 68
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
          "cacheHitRate": 0.9516956458530116,
          "streamCancellation": true,
          "throughput": {
            "p50": 200,
            "p75": 155,
            "p90": 107,
            "p95": 77,
            "p99": 50.02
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
          "cacheHitRate": 0.8079859567925062,
          "streamCancellation": true,
          "throughput": {
            "p50": 198,
            "p75": 145,
            "p90": 113,
            "p95": 98,
            "p99": 61.26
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
          "cacheHitRate": 0.9650145386349224,
          "streamCancellation": true,
          "throughput": {
            "p50": 404,
            "p75": 317,
            "p90": 246,
            "p95": 199,
            "p99": 101.91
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
          "cacheHitRate": 0.9477787634878808,
          "streamCancellation": true,
          "throughput": {
            "p50": 262,
            "p75": 160.5,
            "p90": 83,
            "p95": 50,
            "p99": 13.15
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
          "cacheHitRate": 0.9307792060505052,
          "streamCancellation": true,
          "throughput": {
            "p50": 464,
            "p75": 347,
            "p90": 238,
            "p95": 176,
            "p99": 100.91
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
          "cacheHitRate": 0.801079551806703,
          "streamCancellation": true,
          "throughput": {
            "p50": 245,
            "p75": 168,
            "p90": 117,
            "p95": 101,
            "p99": 73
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
          "cacheHitRate": 0.8834509074030833,
          "streamCancellation": true,
          "throughput": {
            "p50": 385,
            "p75": 283,
            "p90": 189,
            "p95": 138.55,
            "p99": 76.91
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
          "cacheHitRate": 0.9135076335293189,
          "streamCancellation": true,
          "throughput": {
            "p50": 602,
            "p75": 368,
            "p90": 232,
            "p95": 164,
            "p99": 80
          }
        },
        {
          "provider": "Fireworks",
          "tag": "fireworks/ultrafast",
          "tier": "ultrafast",
          "rates": [
            1.2,
            0.024,
            4.8
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "9965c5a5-f2b7-4b33-9737-a28c84dfb40f",
          "cacheHitRate": 0.9836013758954513,
          "streamCancellation": true,
          "throughput": {
            "p50": 547,
            "p75": 334,
            "p90": 201,
            "p95": 155.55,
            "p99": 81
          }
        }
      ]
    },
    {
      "id": "z-ai/glm-5.3-flash",
      "name": "GLM 5.3 Flash",
      "rank": 2,
      "volume": "13.5T",
      "endpoints": [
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
          "cacheHitRate": 0.6399901179591237,
          "streamCancellation": true,
          "throughput": {
            "p50": 104,
            "p75": 73,
            "p90": 55,
            "p95": 46,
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
          "endpointId": "f4829435-d932-4798-8489-21d56770f093",
          "cacheHitRate": 0.743589875592428,
          "streamCancellation": true,
          "throughput": {
            "p50": 108,
            "p75": 71,
            "p90": 48,
            "p95": 37,
            "p99": 19.91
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
          "cacheHitRate": 0.9229274477893902,
          "streamCancellation": false,
          "throughput": {
            "p50": 41,
            "p75": 35,
            "p90": 25,
            "p95": 19,
            "p99": 10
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
          "cacheHitRate": 0.8080206079205814,
          "streamCancellation": true,
          "throughput": {
            "p50": 204,
            "p75": 138,
            "p90": 89,
            "p95": 70,
            "p99": 40
          }
        },
        {
          "provider": "Pearl Research",
          "tag": "pearl-research/fp4",
          "tier": null,
          "rates": [
            0.07,
            0.015,
            0.24
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "d519fc5c-1a69-4318-b899-f3f3d18fec14",
          "cacheHitRate": 0.896619614026447,
          "streamCancellation": false,
          "throughput": {
            "p50": 105,
            "p75": 85,
            "p90": 63,
            "p95": 50,
            "p99": 27.08
          }
        },
        {
          "provider": "Relace",
          "tag": "relace/fp4",
          "tier": null,
          "rates": [
            0.07,
            0.03,
            0.25
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "9a787b89-d6e4-4238-9b58-732d74dbbb49",
          "cacheHitRate": 0.7252287614546227,
          "streamCancellation": true,
          "throughput": {
            "p50": 71,
            "p75": 56,
            "p90": 43,
            "p95": 37,
            "p99": 27
          }
        },
        {
          "provider": "Cohere",
          "tag": "cohere/nvfp4",
          "tier": null,
          "rates": [
            0.074,
            0.02,
            0.24
          ],
          "status": 0,
          "quantization": "nvfp4",
          "privacy": "private",
          "endpointId": "d3f43587-c8e3-4a3d-897a-5a74ec4cae25",
          "cacheHitRate": 0.9072774464717414,
          "streamCancellation": true,
          "throughput": {
            "p50": 132,
            "p75": 95,
            "p90": 60,
            "p95": 43,
            "p99": 24.91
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
          "cacheHitRate": 0.7842014405453931,
          "streamCancellation": true,
          "throughput": {
            "p50": 110,
            "p75": 90,
            "p90": 64,
            "p95": 50,
            "p99": 30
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
          "cacheHitRate": 0.10941476183864002,
          "streamCancellation": true,
          "throughput": {
            "p50": 99,
            "p75": 79,
            "p90": 64,
            "p95": 49,
            "p99": 11
          }
        },
        {
          "provider": "KT",
          "tag": "kt",
          "tier": null,
          "rates": [
            0.075,
            0.015,
            0.25
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "logs",
          "endpointId": "fbae3257-3d0f-42a6-a0f2-421e45ec856d",
          "cacheHitRate": 0.5396097656213209,
          "streamCancellation": false,
          "throughput": {
            "p50": 82,
            "p75": 53,
            "p90": 29,
            "p95": 20,
            "p99": 9
          }
        },
        {
          "provider": "Hyperbolic",
          "tag": "hyperbolic/bf16",
          "tier": null,
          "rates": [
            0.08,
            0.016,
            0.28
          ],
          "status": 0,
          "quantization": "bf16",
          "privacy": "logs",
          "endpointId": "5ecb411f-fc72-4a4c-adcd-7f043329a8b5",
          "cacheHitRate": 0.4463708084732437,
          "streamCancellation": true,
          "throughput": {
            "p50": 76,
            "p75": 57,
            "p90": 40,
            "p95": 31,
            "p99": 18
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
          "cacheHitRate": 0.7989911361966359,
          "streamCancellation": true,
          "throughput": {
            "p50": 47,
            "p75": 34,
            "p90": 22,
            "p95": 17,
            "p99": 10
          }
        },
        {
          "provider": "DigitalOcean",
          "tag": "digitalocean",
          "tier": null,
          "rates": [
            0.0975,
            0.0195,
            0.325
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "1febec4d-c3c0-4fa3-9758-dae2e3092053",
          "cacheHitRate": 0.8472022951606968,
          "streamCancellation": true,
          "throughput": {
            "p50": 110,
            "p75": 82,
            "p90": 54,
            "p95": 40,
            "p99": 17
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
          "cacheHitRate": 0.8229387679663306,
          "streamCancellation": false,
          "throughput": {
            "p50": 38,
            "p75": 33,
            "p90": 25,
            "p95": 18,
            "p99": 8.63
          }
        },
        {
          "provider": "Particle AI",
          "tag": "particle-ai/nvfp4/us",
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
          "cacheHitRate": 0.9169085085040135,
          "streamCancellation": true,
          "throughput": {
            "p50": 154,
            "p75": 109,
            "p90": 76,
            "p95": 60,
            "p99": 35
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
          "status": -2,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "01d25e65-9287-45de-8f33-f6700ca90c91",
          "cacheHitRate": 0.8178808340191551,
          "streamCancellation": true,
          "throughput": {
            "p50": 98,
            "p75": 45,
            "p90": 21,
            "p95": 13,
            "p99": 5
          }
        },
        {
          "provider": "InferenceNet",
          "tag": "inference-net/us",
          "tier": null,
          "rates": [
            0.115,
            0.023,
            0.28
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "565f1577-f737-412c-9690-0a414ba8fb84",
          "cacheHitRate": 0.8722673004067829,
          "streamCancellation": true,
          "throughput": {
            "p50": 72,
            "p75": 54,
            "p90": 42,
            "p95": 37,
            "p99": 27
          }
        },
        {
          "provider": "InferenceNet",
          "tag": "inference-net/fp4",
          "tier": null,
          "rates": [
            0.115,
            0.023,
            0.28
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "7688c4bb-df42-4097-a964-cf038b69f7f2",
          "cacheHitRate": 0.642142744841474,
          "streamCancellation": true,
          "throughput": {
            "p50": 68,
            "p75": 55,
            "p90": 41,
            "p95": 37,
            "p99": 27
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
          "cacheHitRate": 0.8660975281198809,
          "streamCancellation": true,
          "throughput": {
            "p50": 162,
            "p75": 107,
            "p90": 67,
            "p95": 44,
            "p99": 16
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
          "cacheHitRate": 0.8557581493702914,
          "streamCancellation": false,
          "throughput": {
            "p50": 92,
            "p75": 63,
            "p90": 42,
            "p95": 31,
            "p99": 16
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
          "cacheHitRate": 0.675051895575086,
          "streamCancellation": true,
          "throughput": {
            "p50": 111,
            "p75": 90,
            "p90": 70,
            "p95": 57,
            "p99": 36.9
          }
        },
        {
          "provider": "Inceptron",
          "tag": "inceptron/fp8",
          "tier": null,
          "rates": [
            0.13,
            0.03,
            0.5
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "ab94d8f1-6d0e-4f86-9951-c8bbf2b5a562",
          "cacheHitRate": 0.814264048005895,
          "streamCancellation": false,
          "throughput": {
            "p50": 76,
            "p75": 52,
            "p90": 31,
            "p95": 21,
            "p99": 9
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
          "cacheHitRate": 0.862525229679705,
          "streamCancellation": true,
          "throughput": {
            "p50": 112,
            "p75": 82,
            "p90": 60,
            "p95": 50,
            "p99": 33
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
          "cacheHitRate": 0.7115986805895422,
          "streamCancellation": true,
          "throughput": {
            "p50": 195,
            "p75": 138,
            "p90": 84.3,
            "p95": 63.65,
            "p99": 37.53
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
          "cacheHitRate": 0.42233292681692985,
          "streamCancellation": true,
          "throughput": {
            "p50": 34,
            "p75": 28,
            "p90": 24,
            "p95": 20,
            "p99": 7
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
          "cacheHitRate": 0.785468757965717,
          "streamCancellation": false,
          "throughput": {
            "p50": 69,
            "p75": 45,
            "p90": 28,
            "p95": 19.15,
            "p99": 9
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
          "cacheHitRate": 0.826570965952053,
          "streamCancellation": false,
          "throughput": {
            "p50": 154,
            "p75": 106,
            "p90": 65,
            "p95": 47,
            "p99": 23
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
          "cacheHitRate": 0.1923637800664547,
          "streamCancellation": false,
          "throughput": {
            "p50": 57,
            "p75": 45,
            "p90": 26.4,
            "p95": 9,
            "p99": 2.04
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
          "cacheHitRate": 0.8674004898738452,
          "streamCancellation": true,
          "throughput": {
            "p50": 94,
            "p75": 72,
            "p90": 56,
            "p95": 48,
            "p99": 28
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
          "cacheHitRate": 0.8629541858584867,
          "streamCancellation": true,
          "throughput": {
            "p50": 119,
            "p75": 88,
            "p90": 59,
            "p95": 44,
            "p99": 25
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
          "privacy": "private",
          "endpointId": "516713c5-3500-49b4-88c6-6b342b2c800c",
          "cacheHitRate": 0.6668446148816303,
          "streamCancellation": true,
          "throughput": {
            "p50": 215,
            "p75": 136,
            "p90": 64.6,
            "p95": 46,
            "p99": 33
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
          "cacheHitRate": 0.7798788290020532,
          "streamCancellation": true,
          "throughput": {
            "p50": 181,
            "p75": 144,
            "p90": 114,
            "p95": 94,
            "p99": 52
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
          "cacheHitRate": 0.6659977497238176,
          "streamCancellation": true,
          "throughput": {
            "p50": 90,
            "p75": 63,
            "p90": 38,
            "p95": 26,
            "p99": 13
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
          "cacheHitRate": 0.7961364881037385,
          "streamCancellation": true,
          "throughput": {
            "p50": 75,
            "p75": 62,
            "p90": 49,
            "p95": 41,
            "p99": 28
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
          "cacheHitRate": 0.8899335311108224,
          "streamCancellation": true,
          "throughput": {
            "p50": 103,
            "p75": 79,
            "p90": 55,
            "p95": 38,
            "p99": 23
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
          "cacheHitRate": 0.8504879817594692,
          "streamCancellation": true,
          "throughput": {
            "p50": 46,
            "p75": 38,
            "p90": 31,
            "p95": 26,
            "p99": 15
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
          "cacheHitRate": 0.8930754875216472,
          "streamCancellation": true,
          "throughput": {
            "p50": 15,
            "p75": 12,
            "p90": 9,
            "p95": 8,
            "p99": 7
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
          "cacheHitRate": 0.34757268580660444,
          "streamCancellation": true,
          "throughput": {
            "p50": 35,
            "p75": 30,
            "p90": 23,
            "p95": 18,
            "p99": 10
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
          "cacheHitRate": 0.884323718421628,
          "streamCancellation": true,
          "throughput": {
            "p50": 170,
            "p75": 113,
            "p90": 68,
            "p95": 51,
            "p99": 36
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
          "cacheHitRate": 0.7736153684657369,
          "streamCancellation": true,
          "throughput": {
            "p50": 159,
            "p75": 108,
            "p90": 73.4,
            "p95": 57.7,
            "p99": 37.42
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
          "cacheHitRate": 0.7993957613888664,
          "streamCancellation": true,
          "throughput": {
            "p50": 161,
            "p75": 82,
            "p90": 41,
            "p95": 29,
            "p99": 13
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
          "cacheHitRate": 0.7561058223334588,
          "streamCancellation": true,
          "throughput": {
            "p50": 225,
            "p75": 148.5,
            "p90": 89,
            "p95": 61.5,
            "p99": 29
          }
        },
        {
          "provider": "Morph",
          "tag": "morph/turbo",
          "tier": "priority",
          "rates": [
            0.395,
            0.079,
            1.295
          ],
          "status": 0,
          "quantization": "nvfp4",
          "privacy": "private",
          "endpointId": "ef1baaf7-6789-4665-a4e3-b3e8f1b0bb8b",
          "cacheHitRate": 0.8124838698881132,
          "streamCancellation": true,
          "throughput": {
            "p50": 231,
            "p75": 173,
            "p90": 127,
            "p95": 99,
            "p99": 58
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
          "cacheHitRate": 0.8170989475443782,
          "streamCancellation": true,
          "throughput": {
            "p50": 174,
            "p75": 127,
            "p90": 96,
            "p95": 80,
            "p99": 53
          }
        }
      ]
    },
    {
      "id": "deepseek/deepseek-v4.1-flash-1214",
      "name": "DeepSeek V4.1 Flash 1214",
      "rank": 3,
      "volume": "12.4T",
      "endpoints": [
        {
          "provider": "Relace",
          "tag": "relace/prime",
          "tier": "priority",
          "rates": [
            0.033,
            0.033,
            0.5
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "bc3ed409-f3e8-4375-b992-5514e13ac661",
          "cacheHitRate": 0.8920630946276281,
          "streamCancellation": true,
          "throughput": {
            "p50": 216,
            "p75": 156,
            "p90": 109,
            "p95": 87,
            "p99": 49
          }
        },
        {
          "provider": "Inferact vLLM",
          "tag": "inferact-vllm",
          "tier": null,
          "rates": [
            0.034,
            0.007,
            0.4
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "bb3b49f0-f0dd-434d-a7f1-32fea2d44a3a",
          "cacheHitRate": 0.954319855691332,
          "streamCancellation": false,
          "throughput": {
            "p50": 216,
            "p75": 165,
            "p90": 120,
            "p95": 100,
            "p99": 57.91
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
          "endpointId": "762221f2-f237-4466-adc7-f14272e5207d",
          "cacheHitRate": 0.8259086697742669,
          "streamCancellation": true,
          "throughput": {
            "p50": 182,
            "p75": 129,
            "p90": 94,
            "p95": 75,
            "p99": 42
          }
        },
        {
          "provider": "Tenstorrent",
          "tag": "tenstorrent/fp8",
          "tier": null,
          "rates": [
            0.05,
            0.001,
            0.2
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "2f8fff3a-a7c8-4a66-8189-98984f89e8b1",
          "cacheHitRate": 0.7334833350844491,
          "streamCancellation": false,
          "throughput": {
            "p50": 50,
            "p75": 36,
            "p90": 25,
            "p95": 19,
            "p99": 6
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
          "endpointId": "00465b13-99bf-4321-864e-fc33ea508d38",
          "cacheHitRate": 0.940564128479384,
          "streamCancellation": false,
          "throughput": {
            "p50": 140,
            "p75": 92,
            "p90": 61,
            "p95": 46,
            "p99": 16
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
          "endpointId": "65550b26-4ef3-48a7-80e0-26796399b134",
          "cacheHitRate": 0.9597925152347352,
          "streamCancellation": true,
          "throughput": {
            "p50": 181,
            "p75": 133,
            "p90": 87,
            "p95": 62,
            "p99": 28.91
          }
        },
        {
          "provider": "ModelRun",
          "tag": "modelrun/fp4",
          "tier": null,
          "rates": [
            0.062,
            0.001,
            0.32
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "9b426701-6ac7-4fb1-9328-3c1a3f0d462f",
          "cacheHitRate": 0.2285256012449757,
          "streamCancellation": true,
          "throughput": {
            "p50": 263,
            "p75": 157,
            "p90": 111,
            "p95": 97.75,
            "p99": 66.6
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
          "endpointId": "b4f0c072-91d5-403d-9d93-55d83da1375f",
          "cacheHitRate": 0.84849562036395,
          "streamCancellation": true,
          "throughput": {
            "p50": 195,
            "p75": 153,
            "p90": 119,
            "p95": 90,
            "p99": 43.5
          }
        },
        {
          "provider": "Featherless",
          "tag": "featherless/fp8",
          "tier": null,
          "rates": [
            0.07,
            0.0028,
            0.42
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "cb59c060-29e4-479a-8b55-a06dceeb64f2",
          "cacheHitRate": 0.7890196459238252,
          "streamCancellation": true,
          "throughput": {
            "p50": 138,
            "p75": 89,
            "p90": 54,
            "p95": 49,
            "p99": 32.27
          }
        },
        {
          "provider": "InferenceNet",
          "tag": "inference-net/fp8/us",
          "tier": null,
          "rates": [
            0.07,
            0.007,
            0.5
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "1113c015-024c-494b-b9ae-1a0733e93edc",
          "cacheHitRate": 0.9410595044116729,
          "streamCancellation": true,
          "throughput": {
            "p50": 191,
            "p75": 157,
            "p90": 117,
            "p95": 92,
            "p99": 55
          }
        },
        {
          "provider": "InferenceNet",
          "tag": "inference-net/fp8",
          "tier": null,
          "rates": [
            0.07,
            0.007,
            0.5
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "d033dd49-d7a4-4bba-abb7-ba47cc77da18",
          "cacheHitRate": 0.9530001170562581,
          "streamCancellation": true,
          "throughput": {
            "p50": 195,
            "p75": 158,
            "p90": 118,
            "p95": 91,
            "p99": 49
          }
        },
        {
          "provider": "Fireworks",
          "tag": "fireworks/spot",
          "tier": null,
          "rates": [
            0.075,
            0.0015,
            0.3
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "1575afe0-2015-4ee3-abf7-457a9961e24f",
          "cacheHitRate": 0.9640857003611369,
          "streamCancellation": true,
          "throughput": {
            "p50": 215,
            "p75": 151,
            "p90": 100,
            "p95": 77,
            "p99": 40
          }
        },
        {
          "provider": "StepFun",
          "tag": "stepfun/fp8",
          "tier": null,
          "rates": [
            0.075,
            0.0015,
            0.3
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "0a268e1a-9ce8-431a-9dde-1417762c817b",
          "cacheHitRate": 0.9614671302084299,
          "streamCancellation": true,
          "throughput": {
            "p50": 186,
            "p75": 132,
            "p90": 86,
            "p95": 63,
            "p99": 32
          }
        },
        {
          "provider": "Relace",
          "tag": "relace/fp4",
          "tier": null,
          "rates": [
            0.08,
            0.006,
            0.1
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "282d505c-339b-4cb7-a395-b69903911f82",
          "cacheHitRate": 0.9521292349458539,
          "streamCancellation": true,
          "throughput": {
            "p50": 212,
            "p75": 153,
            "p90": 111,
            "p95": 86,
            "p99": 50
          }
        },
        {
          "provider": "Doubleword",
          "tag": "doubleword/fp4",
          "tier": null,
          "rates": [
            0.09,
            0.0018,
            0.38
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "4da5303c-fd8d-49a2-a213-bd03563bf5a5",
          "cacheHitRate": 0.9156483402052324,
          "streamCancellation": false,
          "throughput": {
            "p50": 166,
            "p75": 106,
            "p90": 60,
            "p95": 42,
            "p99": 23.91
          }
        },
        {
          "provider": "Fireworks",
          "tag": "fireworks/us/spot",
          "tier": null,
          "rates": [
            0.09375,
            0.001875,
            0.375
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "18b700a1-37f6-4858-9ce7-a6f4d51156f4",
          "cacheHitRate": 0.870846172906944,
          "streamCancellation": true,
          "throughput": {
            "p50": 178,
            "p75": 137,
            "p90": 105,
            "p95": 89,
            "p99": 41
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
          "endpointId": "2f90d0d9-92dc-483a-ac6d-2018a9c5971e",
          "cacheHitRate": 0.9584008610199942,
          "streamCancellation": true,
          "throughput": {
            "p50": 105,
            "p75": 83,
            "p90": 62,
            "p95": 53,
            "p99": 41
          }
        },
        {
          "provider": "Morph",
          "tag": "morph/fp8",
          "tier": null,
          "rates": [
            0.1,
            0.003,
            0.4
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "725f32d8-566a-49fb-90d1-549e6f6205af",
          "cacheHitRate": 0.9429377321321627,
          "streamCancellation": true,
          "throughput": {
            "p50": 176,
            "p75": 129,
            "p90": 97,
            "p95": 77,
            "p99": 39
          }
        },
        {
          "provider": "Cohere",
          "tag": "cohere/fp8",
          "tier": null,
          "rates": [
            0.1,
            0.0025,
            0.5
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "43a18934-25c3-42e3-9cd1-2a3b957307f4",
          "cacheHitRate": 0.9634681963959876,
          "streamCancellation": true,
          "throughput": {
            "p50": 192,
            "p75": 123,
            "p90": 71,
            "p95": 48,
            "p99": 25
          }
        },
        {
          "provider": "Makora",
          "tag": "makora/fp8",
          "tier": null,
          "rates": [
            0.1,
            0.003,
            0.6
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "eb98ecca-fa07-4ae9-b3c0-30b6970b2d4a",
          "cacheHitRate": 0.888454723981226,
          "streamCancellation": true,
          "throughput": {
            "p50": 192,
            "p75": 116,
            "p90": 67,
            "p95": 46,
            "p99": 15.98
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
          "endpointId": "c1d7d0b1-ce11-4fa0-9aa1-c764a9b1c253",
          "cacheHitRate": 0.9418312015509208,
          "streamCancellation": false,
          "throughput": {
            "p50": 137,
            "p75": 112,
            "p90": 86,
            "p95": 67,
            "p99": 32
          }
        },
        {
          "provider": "PrimeIntellect",
          "tag": "primeintellect",
          "tier": null,
          "rates": [
            0.12,
            0.0024,
            0.48
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "cd8e9745-4c4b-489b-a02b-d051f9edfb71",
          "cacheHitRate": 0.8702500979035559,
          "streamCancellation": false,
          "throughput": {
            "p50": 161,
            "p75": 95,
            "p90": 52,
            "p95": 38,
            "p99": 23
          }
        },
        {
          "provider": "Modal",
          "tag": "modal",
          "tier": null,
          "rates": [
            0.125,
            0.0025,
            0.5
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "e33df3b6-a081-45d8-bbe4-c05c7cbad41f",
          "cacheHitRate": 0.9117922970544448,
          "streamCancellation": true,
          "throughput": {
            "p50": 180,
            "p75": 136,
            "p90": 103,
            "p95": 79,
            "p99": 11
          }
        },
        {
          "provider": "PrimaLabs",
          "tag": "primalabs/mxfp4",
          "tier": null,
          "rates": [
            0.135,
            0.0027,
            0.54
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "7dcea877-6582-4788-b7ce-e366f7160407",
          "cacheHitRate": 0.77757374301018,
          "streamCancellation": false,
          "throughput": {
            "p50": 170,
            "p75": 123,
            "p90": 79,
            "p95": 54,
            "p99": 21
          }
        },
        {
          "provider": "Io Net",
          "tag": "io-net/fp8",
          "tier": null,
          "rates": [
            0.15,
            0.003,
            0.6
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "ce7a5945-34a4-49cf-961d-892597e568dd",
          "cacheHitRate": 0.6361850396411941,
          "streamCancellation": true,
          "throughput": {
            "p50": 85,
            "p75": 68,
            "p90": 57.6,
            "p95": 51.9,
            "p99": 39.58
          }
        },
        {
          "provider": "CoreWeave",
          "tag": "coreweave/fp8",
          "tier": null,
          "rates": [
            0.15,
            0.003,
            0.6
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "c119227c-f4a8-4cab-9c04-5cd99ec3be30",
          "cacheHitRate": 0.9449301401418,
          "streamCancellation": true,
          "throughput": {
            "p50": 225,
            "p75": 165,
            "p90": 111,
            "p95": 83,
            "p99": 40
          }
        },
        {
          "provider": "Fireworks",
          "tag": "fireworks",
          "tier": null,
          "rates": [
            0.15,
            0.003,
            0.6
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "0d8899cc-457f-4e40-b647-431f0b49e94d",
          "cacheHitRate": 0.9427490040519346,
          "streamCancellation": true,
          "throughput": {
            "p50": 267,
            "p75": 169,
            "p90": 123,
            "p95": 100,
            "p99": 55.9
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
          "endpointId": "74cc720b-8b76-4502-8029-1089e5dc9588",
          "cacheHitRate": 0.9505616057513507,
          "streamCancellation": false,
          "throughput": {
            "p50": 83,
            "p75": 63,
            "p90": 48,
            "p95": 40,
            "p99": 27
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
          "provider": "Parasail",
          "tag": "parasail/fp8",
          "tier": null,
          "rates": [
            0.15,
            0.003,
            0.6
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "4146e589-3ae4-4c92-bd86-f888117439b5",
          "cacheHitRate": 0.9356519270775135,
          "streamCancellation": true,
          "throughput": {
            "p50": 160,
            "p75": 130,
            "p90": 103,
            "p95": 84,
            "p99": 48
          }
        },
        {
          "provider": "Cloudflare",
          "tag": "cloudflare",
          "tier": null,
          "rates": [
            0.15,
            0.003,
            0.6
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "22a1dad1-e746-4418-b31b-e883ee8e60c2",
          "cacheHitRate": 0.932353477420906,
          "streamCancellation": true,
          "throughput": {
            "p50": 122,
            "p75": 96,
            "p90": 73,
            "p95": 57,
            "p99": 31
          }
        },
        {
          "provider": "Fireworks",
          "tag": "fireworks/us",
          "tier": null,
          "rates": [
            0.1875,
            0.00375,
            0.75
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "d0da2b93-e4fc-4c76-9190-14e19223a05f",
          "cacheHitRate": 0.9767113278448979,
          "streamCancellation": true,
          "throughput": {
            "p50": 172,
            "p75": 139,
            "p90": 101,
            "p95": 76.7,
            "p99": 49.54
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
          "endpointId": "921b04bd-57d8-4ea5-a4f4-ebce959b19b8",
          "cacheHitRate": 0.9558391480272087,
          "streamCancellation": true,
          "throughput": {
            "p50": 161,
            "p75": 141,
            "p90": 110,
            "p95": 88,
            "p99": 51
          }
        },
        {
          "provider": "Together",
          "tag": "together",
          "tier": null,
          "rates": [
            0.24,
            0.0048,
            0.96
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "6c29e548-b788-484b-abef-497900cdd730",
          "cacheHitRate": 0.9318872135161989,
          "streamCancellation": true,
          "throughput": {
            "p50": 292,
            "p75": 237,
            "p90": 176.2,
            "p95": 132,
            "p99": 73
          }
        },
        {
          "provider": "Modal",
          "tag": "modal/fast",
          "tier": "priority",
          "rates": [
            0.25,
            0.005,
            1
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "4420ea09-577b-4768-b873-56b5a9680e75",
          "cacheHitRate": 0.9669486849355415,
          "streamCancellation": true,
          "throughput": {
            "p50": 495,
            "p75": 339,
            "p90": 207,
            "p95": 153,
            "p99": 88.91
          }
        },
        {
          "provider": "Chutes",
          "tag": "chutes/fp8",
          "tier": null,
          "rates": [
            0.2975,
            0.04165,
            1.19
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "4d74c4c7-00ed-419a-aea7-0f9d7ce6ab21",
          "cacheHitRate": 0.7705021820016184,
          "streamCancellation": true,
          "throughput": {
            "p50": 31,
            "p75": 18,
            "p90": 12,
            "p95": 9,
            "p99": 4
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
          "endpointId": "2ef6dca1-9533-4b80-b30d-9f438cea7181",
          "cacheHitRate": 0.9640986022873564,
          "streamCancellation": true,
          "throughput": {
            "p50": 229.5,
            "p75": 180,
            "p90": 129,
            "p95": 110,
            "p99": 67.71
          }
        },
        {
          "provider": "Alibaba",
          "tag": "alibaba",
          "tier": null,
          "rates": [
            0.3,
            0.006,
            1.2
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "logs",
          "endpointId": "f8d12c49-75fc-46a2-b80e-36f9eaa819d1",
          "cacheHitRate": 0.9725103858458422,
          "streamCancellation": false,
          "throughput": {
            "p50": 107,
            "p75": 84,
            "p90": 57,
            "p95": 41.95,
            "p99": 14.39
          },
          "schedule": [
            {
              "rates": [
                0.3,
                0.006,
                1.2
              ],
              "utc_start": 0,
              "utc_end": 1400
            },
            {
              "rates": [
                0.165,
                0.0033,
                0.66
              ],
              "utc_start": 1400,
              "utc_end": 0
            }
          ]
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
          "endpointId": "e7ede340-9e3d-4cc4-a34f-ef157733eb04",
          "cacheHitRate": 0.9847277380291617,
          "streamCancellation": true,
          "throughput": {
            "p50": 172,
            "p75": 122,
            "p90": 91,
            "p95": 74,
            "p99": 49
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
          "provider": "Fireworks",
          "tag": "fireworks/ultrafast",
          "tier": "ultrafast",
          "rates": [
            0.375,
            0.0075,
            1.5
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "144d9640-07bb-4a38-906f-69811e1887d1",
          "cacheHitRate": 0.9511526333247393,
          "streamCancellation": true,
          "throughput": {
            "p50": 619,
            "p75": 360,
            "p90": 209,
            "p95": 156,
            "p99": 45.4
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
          "endpointId": "46e74080-b6be-42b7-bf87-e93311510a6e",
          "cacheHitRate": 0.8484033364913791,
          "streamCancellation": true,
          "throughput": {
            "p50": 269,
            "p75": 191,
            "p90": 135,
            "p95": 109,
            "p99": 64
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
          "endpointId": "7d065d8d-f0eb-48f8-9af1-b9d0847edf63",
          "cacheHitRate": 0.907150669968117,
          "streamCancellation": true,
          "throughput": {
            "p50": 502,
            "p75": 384,
            "p90": 250,
            "p95": 173,
            "p99": 72
          }
        },
        {
          "provider": "Doubleword",
          "tag": "doubleword/fast",
          "tier": "priority",
          "rates": [
            0.78,
            0.0156,
            3.12
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "6ccd1be9-ccaf-46e8-a6c5-e676b018112d",
          "cacheHitRate": 0.9096131995954895,
          "streamCancellation": false,
          "throughput": {
            "p50": 485,
            "p75": 348,
            "p90": 207.2,
            "p95": 101.1,
            "p99": 37.1
          }
        }
      ]
    },
    {
      "id": "deepseek/deepseek-v4.1-flash",
      "name": "DeepSeek V4.1 Flash",
      "rank": 4,
      "volume": "12.4T",
      "endpoints": [
        {
          "provider": "Relace",
          "tag": "relace/prime",
          "tier": "priority",
          "rates": [
            0.02,
            0.019,
            0.84
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "5980c87e-23a9-4a5f-b2b6-cd8aacf0536c",
          "cacheHitRate": 0.9081591371888382,
          "streamCancellation": true,
          "throughput": {
            "p50": 183,
            "p75": 126,
            "p90": 83,
            "p95": 64,
            "p99": 38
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
          "cacheHitRate": 0.8807566045845372,
          "streamCancellation": true,
          "throughput": {
            "p50": 225,
            "p75": 161,
            "p90": 116,
            "p95": 96,
            "p99": 59.91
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
          "cacheHitRate": 0.8980771625925483,
          "streamCancellation": true,
          "throughput": {
            "p50": 148,
            "p75": 111,
            "p90": 84,
            "p95": 70,
            "p99": 32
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
          "cacheHitRate": 0.8994763089085244,
          "streamCancellation": true,
          "throughput": {
            "p50": 153,
            "p75": 121,
            "p90": 91,
            "p95": 73,
            "p99": 38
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
          "cacheHitRate": 0.8329607152318641,
          "streamCancellation": true,
          "throughput": {
            "p50": 163,
            "p75": 120,
            "p90": 84,
            "p95": 67,
            "p99": 41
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
          "cacheHitRate": 0.900579649424257,
          "streamCancellation": false,
          "throughput": {
            "p50": 169,
            "p75": 122,
            "p90": 87,
            "p95": 71,
            "p99": 49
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
          "cacheHitRate": 0.8518319077088403,
          "streamCancellation": true,
          "throughput": {
            "p50": 119,
            "p75": 93,
            "p90": 70,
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
          "cacheHitRate": 0.9003055223426583,
          "streamCancellation": true,
          "throughput": {
            "p50": 209,
            "p75": 129,
            "p90": 90,
            "p95": 77,
            "p99": 57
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
          "cacheHitRate": 0.8773864945411759,
          "streamCancellation": true,
          "throughput": {
            "p50": 139,
            "p75": 101,
            "p90": 74,
            "p95": 63,
            "p99": 38
          }
        },
        {
          "provider": "Relace",
          "tag": "relace/fp4",
          "tier": null,
          "rates": [
            0.15,
            0.02,
            0.2
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "c2a1fb64-77b5-4ecf-9e28-7d3b901a329f",
          "cacheHitRate": 0.855190675262754,
          "streamCancellation": true,
          "throughput": {
            "p50": 175,
            "p75": 118,
            "p90": 83,
            "p95": 66,
            "p99": 44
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
          "cacheHitRate": 0.9167445199929023,
          "streamCancellation": true,
          "throughput": {
            "p50": 91,
            "p75": 74,
            "p90": 58,
            "p95": 51,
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
          "endpointId": "d1f43d02-0a4e-4ada-8b10-402652b8628f",
          "cacheHitRate": 0.9350535511482975,
          "streamCancellation": false,
          "throughput": {
            "p50": 95,
            "p75": 71,
            "p90": 53,
            "p95": 45,
            "p99": 28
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
          "cacheHitRate": 0.9100748336294525,
          "streamCancellation": true,
          "throughput": {
            "p50": 225,
            "p75": 175,
            "p90": 126.7,
            "p95": 97,
            "p99": 50.48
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
          "cacheHitRate": 0.9007955069700969,
          "streamCancellation": true,
          "throughput": {
            "p50": 166,
            "p75": 124,
            "p90": 97,
            "p95": 83,
            "p99": 52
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
          "endpointId": "b5ad7fa4-0c6a-4e26-b69f-83e4dcdc2d42",
          "cacheHitRate": 0.9422485120224434,
          "streamCancellation": true,
          "throughput": {
            "p50": 169,
            "p75": 101,
            "p90": 56,
            "p95": 46,
            "p99": 19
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
          "cacheHitRate": 0.9058744484843778,
          "streamCancellation": true,
          "throughput": {
            "p50": 180,
            "p75": 127,
            "p90": 93,
            "p95": 78,
            "p99": 49.91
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
          "cacheHitRate": 0.8971541198688109,
          "streamCancellation": true,
          "throughput": {
            "p50": 158,
            "p75": 122,
            "p90": 90,
            "p95": 75,
            "p99": 43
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
          "cacheHitRate": 0.896238321581653,
          "streamCancellation": true,
          "throughput": {
            "p50": 179,
            "p75": 141,
            "p90": 109,
            "p95": 89,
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
          "endpointId": "e2a626d9-d0f8-4af9-9aa1-7e9b6596c643",
          "cacheHitRate": 0.8656757027003885,
          "streamCancellation": true,
          "throughput": {
            "p50": 130,
            "p75": 104,
            "p90": 79,
            "p95": 64,
            "p99": 29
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
          "cacheHitRate": 0.8814582362874394,
          "streamCancellation": true,
          "throughput": {
            "p50": 165,
            "p75": 117,
            "p90": 69,
            "p95": 40,
            "p99": 14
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
          "cacheHitRate": 0.7643688887988542,
          "streamCancellation": false,
          "throughput": {
            "p50": 119,
            "p75": 69.75,
            "p90": 49,
            "p95": 40,
            "p99": 23.23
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
          "cacheHitRate": 0.7905219449791988,
          "streamCancellation": true,
          "throughput": {
            "p50": 224,
            "p75": 189,
            "p90": 133.4,
            "p95": 104,
            "p99": 64.88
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
          "cacheHitRate": 0.17797157799685187,
          "streamCancellation": true,
          "throughput": {
            "p50": 185,
            "p75": 130,
            "p90": 77.1,
            "p95": 55,
            "p99": 25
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
          "cacheHitRate": 0.5204963277825889,
          "streamCancellation": false,
          "throughput": {
            "p50": 42,
            "p75": 31,
            "p90": 25,
            "p95": 18.55,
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
          "endpointId": "6d3097fa-d574-4327-ad9d-ff17cd3bd280",
          "cacheHitRate": 0.8673695129719644,
          "streamCancellation": true,
          "throughput": {
            "p50": 101,
            "p75": 81,
            "p90": 64,
            "p95": 47.1,
            "p99": 17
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
          "cacheHitRate": 0.9210341679441147,
          "streamCancellation": true,
          "throughput": {
            "p50": 221,
            "p75": 169,
            "p90": 121,
            "p95": 94.55,
            "p99": 52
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
          "cacheHitRate": 0.9233242945061418,
          "streamCancellation": true,
          "throughput": {
            "p50": 223,
            "p75": 167,
            "p90": 118,
            "p95": 97,
            "p99": 54.91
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
          "cacheHitRate": 0.8425043982405964,
          "streamCancellation": true,
          "throughput": {
            "p50": 89,
            "p75": 70,
            "p90": 58,
            "p95": 52,
            "p99": 36.23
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
          "cacheHitRate": 0.8548235456640912,
          "streamCancellation": true,
          "throughput": {
            "p50": 247,
            "p75": 186,
            "p90": 106,
            "p95": 66,
            "p99": 24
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
          "cacheHitRate": 0.8928800193278014,
          "streamCancellation": true,
          "throughput": {
            "p50": 207,
            "p75": 157,
            "p90": 117,
            "p95": 96,
            "p99": 57.87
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
          "cacheHitRate": 0.8798699523148722,
          "streamCancellation": true,
          "throughput": {
            "p50": 141,
            "p75": 118,
            "p90": 99,
            "p95": 83,
            "p99": 48.32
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
          "cacheHitRate": 0.8308993947781442,
          "streamCancellation": true,
          "throughput": {
            "p50": 236,
            "p75": 161,
            "p90": 117,
            "p95": 96,
            "p99": 61
          }
        }
      ]
    },
    {
      "id": "moonshotai/kimi-k3.1-pro",
      "name": "Kimi K3.1 Pro",
      "rank": 5,
      "volume": "7.53T",
      "endpoints": [
        {
          "provider": "Wafer",
          "tag": "wafer/us",
          "tier": null,
          "rates": [
            0.21,
            0.18,
            8.1
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "9dc2f681-3df0-4f3c-b8f4-5fb564629c5b",
          "cacheHitRate": 0.8494872573069011,
          "streamCancellation": true,
          "throughput": {
            "p50": 93,
            "p75": 76,
            "p90": 59,
            "p95": 49,
            "p99": 28
          }
        },
        {
          "provider": "PrimaLabs",
          "tag": "primalabs/mxfp4",
          "tier": null,
          "rates": [
            0.21,
            0.18,
            8.1
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "ebc840ab-8c6a-4b8f-96cd-82b3fb2694c9",
          "cacheHitRate": 0.8845496706881426,
          "streamCancellation": false,
          "throughput": {
            "p50": 96,
            "p75": 74,
            "p90": 56,
            "p95": 43.6,
            "p99": 25
          }
        },
        {
          "provider": "Relace",
          "tag": "relace/prime",
          "tier": "priority",
          "rates": [
            0.285,
            0.2,
            8
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "53d7a711-e02f-4492-87b6-5bc5636d90b3",
          "cacheHitRate": 0.8914688786188518,
          "streamCancellation": true,
          "throughput": {
            "p50": 67,
            "p75": 41,
            "p90": 23,
            "p95": 16,
            "p99": 10.89
          }
        },
        {
          "provider": "KT",
          "tag": "kt",
          "tier": null,
          "rates": [
            0.3,
            0.15,
            8
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "logs",
          "endpointId": "c9e98138-5e39-4252-a001-c68e95ee30ff",
          "cacheHitRate": 0.8879971893354678,
          "streamCancellation": false,
          "throughput": {
            "p50": 64,
            "p75": 33,
            "p90": 12,
            "p95": 9,
            "p99": 5.32
          }
        },
        {
          "provider": "Pareto Inference",
          "tag": "pareto-inference/mxfp4",
          "tier": null,
          "rates": [
            0.4,
            0.14,
            7
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "2cb99d93-8f72-47e1-8d8e-6fc3e43ff529",
          "cacheHitRate": 0.9113214194782127,
          "streamCancellation": false,
          "throughput": {
            "p50": 52,
            "p75": 35,
            "p90": 23,
            "p95": 18,
            "p99": 9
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
          "cacheHitRate": 0.9266918913634558,
          "streamCancellation": true,
          "throughput": {
            "p50": 69,
            "p75": 55,
            "p90": 39,
            "p95": 24,
            "p99": 8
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
          "cacheHitRate": 0.8229029119422384,
          "streamCancellation": true,
          "throughput": {
            "p50": 63.5,
            "p75": 47,
            "p90": 36.4,
            "p95": 28.85,
            "p99": 20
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
          "cacheHitRate": 0.5581532693406843,
          "streamCancellation": true,
          "throughput": {
            "p50": 73,
            "p75": 51.5,
            "p90": 40,
            "p95": 36,
            "p99": 31.88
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
          "cacheHitRate": 0.9078123263627843,
          "streamCancellation": true,
          "throughput": {
            "p50": 69,
            "p75": 49,
            "p90": 29,
            "p95": 23,
            "p99": 16
          }
        },
        {
          "provider": "InferenceNet",
          "tag": "inference-net/mxfp4",
          "tier": null,
          "rates": [
            1.35,
            0.135,
            6.75
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "ceab21e5-5131-48d2-8fd6-9edb3a069383",
          "cacheHitRate": 0.9008918669774107,
          "streamCancellation": true,
          "throughput": {
            "p50": 81,
            "p75": 67,
            "p90": 53,
            "p95": 44,
            "p99": 28
          }
        },
        {
          "provider": "InferenceNet",
          "tag": "inference-net/mxfp4/us",
          "tier": null,
          "rates": [
            1.35,
            0.135,
            6.75
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "bed5b2b6-f15f-42c3-ab5f-6c1d2a8e0aaf",
          "cacheHitRate": 0.9043574154990672,
          "streamCancellation": true,
          "throughput": {
            "p50": 80,
            "p75": 65,
            "p90": 52,
            "p95": 44,
            "p99": 26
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
          "status": -2,
          "quantization": "mxfp4",
          "privacy": "logs",
          "endpointId": "22a5f649-fc8e-4e41-87cb-9fb43c637eef",
          "cacheHitRate": 0.8296585938037669,
          "streamCancellation": false,
          "throughput": {
            "p50": 38,
            "p75": 11.75,
            "p90": 8,
            "p95": 6.15,
            "p99": 4.03
          }
        },
        {
          "provider": "Doubleword",
          "tag": "doubleword/mxfp4",
          "tier": null,
          "rates": [
            1.45,
            0.145,
            7.25
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "5887e06d-10f1-424b-b440-496442340075",
          "cacheHitRate": 0.916451184743988,
          "streamCancellation": false,
          "throughput": {
            "p50": 84,
            "p75": 61,
            "p90": 36,
            "p95": 22,
            "p99": 14
          }
        },
        {
          "provider": "Relace",
          "tag": "relace/fp4",
          "tier": null,
          "rates": [
            1.5,
            0.2,
            8
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "23363b6e-be0a-4791-a053-3f43d3df7e97",
          "cacheHitRate": 0.9090575170144327,
          "streamCancellation": true,
          "throughput": {
            "p50": 70,
            "p75": 51,
            "p90": 36,
            "p95": 27,
            "p99": 11.36
          }
        },
        {
          "provider": "Particle AI",
          "tag": "particle-ai/mxfp4",
          "tier": null,
          "rates": [
            1.519,
            0.152,
            7.596
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "e22f144a-bc42-4bd9-a90d-98048c552b2b",
          "cacheHitRate": 0.8539003091969164,
          "streamCancellation": true,
          "throughput": {
            "p50": 121,
            "p75": 91,
            "p90": 70,
            "p95": 58,
            "p99": 38
          }
        },
        {
          "provider": "Morph",
          "tag": "morph/fp8",
          "tier": null,
          "rates": [
            1.654,
            0.207,
            10.828
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "55900d51-3ed1-4f16-b2d6-c0a74c98d37b",
          "cacheHitRate": 0.9219851574004405,
          "streamCancellation": true,
          "throughput": {
            "p50": 105,
            "p75": 81,
            "p90": 60,
            "p95": 48,
            "p99": 30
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
          "cacheHitRate": 0.8206474365467388,
          "streamCancellation": true,
          "throughput": {
            "p50": 42,
            "p75": 29,
            "p90": 22,
            "p95": 18,
            "p99": 12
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
          "cacheHitRate": 0.8394906682247082,
          "streamCancellation": true,
          "throughput": {
            "p50": 70,
            "p75": 51,
            "p90": 34.6,
            "p95": 27,
            "p99": 17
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
          "cacheHitRate": 0.9216830268014216,
          "streamCancellation": true,
          "throughput": {
            "p50": 46,
            "p75": 27,
            "p90": 18,
            "p95": 16.65,
            "p99": 7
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
          "cacheHitRate": 0.9270492924090967,
          "streamCancellation": true,
          "throughput": {
            "p50": 113,
            "p75": 66,
            "p90": 44,
            "p95": 34,
            "p99": 16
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
          "cacheHitRate": 0.7619279264067297,
          "streamCancellation": true,
          "throughput": {
            "p50": 84,
            "p75": 60,
            "p90": 21.5,
            "p95": 11.25,
            "p99": 7.45
          }
        },
        {
          "provider": "PrimaLabs",
          "tag": "primalabs/fast",
          "tier": "priority",
          "rates": [
            2,
            0.2,
            10
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "061e7517-9eb1-41e9-a289-ad7c61bbd615",
          "cacheHitRate": 0.899831483939831,
          "streamCancellation": false,
          "throughput": {
            "p50": 151,
            "p75": 107,
            "p90": 73,
            "p95": 53,
            "p99": 13
          }
        },
        {
          "provider": "Inferact vLLM",
          "tag": "inferact-vllm/openrouter",
          "tier": null,
          "rates": [
            2,
            0.2,
            10
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "7037c65f-7342-44c8-b489-2723293a675f",
          "cacheHitRate": 0.9528762295965325,
          "streamCancellation": false,
          "throughput": {
            "p50": 109,
            "p75": 78,
            "p90": 58,
            "p95": 48,
            "p99": 31
          }
        },
        {
          "provider": "Inferact vLLM",
          "tag": "inferact-vllm",
          "tier": null,
          "rates": [
            2,
            0.2,
            10
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "51be526b-59c7-4578-a7e7-b89c9145a132",
          "cacheHitRate": 0.9470757686445896,
          "streamCancellation": false,
          "throughput": {
            "p50": 129,
            "p75": 95,
            "p90": 64,
            "p95": 39,
            "p99": 10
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
          "cacheHitRate": 0.7389724691417394,
          "streamCancellation": true,
          "throughput": {
            "p50": 100,
            "p75": 49,
            "p90": 30.6,
            "p95": 25.3,
            "p99": 19.66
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
          "cacheHitRate": 0.8699171028554726,
          "streamCancellation": false,
          "throughput": {
            "p50": 103,
            "p75": 79,
            "p90": 53,
            "p95": 41,
            "p99": 24.91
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
          "cacheHitRate": 0.51350317353291,
          "streamCancellation": false,
          "throughput": {
            "p50": 65,
            "p75": 46,
            "p90": 33,
            "p95": 28,
            "p99": 11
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
          "cacheHitRate": 0.7825680326746808,
          "streamCancellation": true,
          "throughput": {
            "p50": 74.5,
            "p75": 61,
            "p90": 50.9,
            "p95": 46.45,
            "p99": 28.78
          }
        },
        {
          "provider": "InferenceNet",
          "tag": "inference-net/us/fast",
          "tier": "priority",
          "rates": [
            2,
            0.2,
            10
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "4889efe8-e336-4e5f-896c-b1d06cb65657",
          "cacheHitRate": 0.804212833545198,
          "streamCancellation": true,
          "throughput": {
            "p50": 165,
            "p75": 112,
            "p90": 62,
            "p95": 43,
            "p99": 10.24
          }
        },
        {
          "provider": "InferenceNet",
          "tag": "inference-net/fast",
          "tier": "priority",
          "rates": [
            2,
            0.2,
            10
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "ff212546-d734-444e-807e-119081f55d7b",
          "cacheHitRate": 0.7696285351078613,
          "streamCancellation": true,
          "throughput": {
            "p50": 108,
            "p75": 63,
            "p90": 42,
            "p95": 33,
            "p99": 15.27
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
          "cacheHitRate": 0.8926200702496008,
          "streamCancellation": true,
          "throughput": {
            "p50": 87,
            "p75": 55,
            "p90": 35,
            "p95": 24,
            "p99": 9.57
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
          "cacheHitRate": 0.8996141472777596,
          "streamCancellation": true,
          "throughput": {
            "p50": 80,
            "p75": 58,
            "p90": 41,
            "p95": 31,
            "p99": 12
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
          "cacheHitRate": 0.874856948076102,
          "streamCancellation": true,
          "throughput": {
            "p50": 40,
            "p75": 27,
            "p90": 18.8,
            "p95": 14,
            "p99": 8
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
          "cacheHitRate": 0.47946131209725035,
          "streamCancellation": true,
          "throughput": {
            "p50": 36,
            "p75": 24.5,
            "p90": 15.8,
            "p95": 11,
            "p99": 8.38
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
          "cacheHitRate": 0.9373384547728421,
          "streamCancellation": true,
          "throughput": {
            "p50": 28,
            "p75": 23,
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
            2.3,
            0.23,
            11.5
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "logs",
          "endpointId": "aa4952b2-82c8-4903-bb9b-3d6dfb69ce11",
          "cacheHitRate": 0.5479032152064173,
          "streamCancellation": false,
          "throughput": {
            "p50": 37,
            "p75": 32,
            "p90": 27,
            "p95": 24,
            "p99": 17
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
          "cacheHitRate": 0.8808808933960255,
          "streamCancellation": true,
          "throughput": {
            "p50": 53,
            "p75": 38,
            "p90": 27,
            "p95": 22,
            "p99": 16
          }
        },
        {
          "provider": "Particle AI",
          "tag": "particle-ai/mxfp4/fast",
          "tier": "priority",
          "rates": [
            3.353,
            0.225,
            14.838
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "aac3e2a5-7624-4690-8406-fa243f2a774c",
          "cacheHitRate": 0.9177787544819954,
          "streamCancellation": true,
          "throughput": {
            "p50": 124,
            "p75": 95,
            "p90": 71,
            "p95": 57,
            "p99": 31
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
          "cacheHitRate": 0.5810251966955866,
          "streamCancellation": false,
          "throughput": {
            "p50": 118,
            "p75": 49.5,
            "p90": 23.8,
            "p95": 18.7,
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
          "cacheHitRate": 0.9526905763144328,
          "streamCancellation": true,
          "throughput": {
            "p50": 54,
            "p75": 45,
            "p90": 34,
            "p95": 30.5,
            "p99": 14.5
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
          "cacheHitRate": 0.6529194026198046,
          "streamCancellation": false,
          "throughput": {
            "p50": 108,
            "p75": 80,
            "p90": 59,
            "p95": 47,
            "p99": 26.91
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
          "cacheHitRate": 0.9836334959177137,
          "streamCancellation": false,
          "throughput": {
            "p50": 41,
            "p75": 30,
            "p90": 20,
            "p95": 17.4,
            "p99": 7.88
          }
        }
      ]
    },
    {
      "id": "tencent/hy4-flash",
      "name": "Hy4 flash",
      "rank": 6,
      "volume": "6.89T",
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
          "cacheHitRate": 0.8830404939404741,
          "streamCancellation": true,
          "throughput": {
            "p50": 38,
            "p75": 18,
            "p90": 10,
            "p95": 8,
            "p99": 5
          }
        },
        {
          "provider": "Pearl Research",
          "tag": "pearl-research/fp8",
          "tier": null,
          "rates": [
            0.04,
            0.0024,
            0.16
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "e08918e1-8080-441e-975f-c104a6d45a4b",
          "cacheHitRate": 0.885910838318618,
          "streamCancellation": false,
          "throughput": {
            "p50": 31,
            "p75": 23,
            "p90": 16,
            "p95": 12,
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
          "cacheHitRate": 0.769136373355032,
          "streamCancellation": true,
          "throughput": {
            "p50": 46,
            "p75": 29,
            "p90": 12,
            "p95": 8,
            "p99": 6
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
          "cacheHitRate": 0.7418142500299244,
          "streamCancellation": true,
          "throughput": {
            "p50": 15,
            "p75": 9,
            "p90": 6,
            "p95": 5,
            "p99": 4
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
          "cacheHitRate": 0.9056198784725676,
          "streamCancellation": false,
          "throughput": {
            "p50": 68,
            "p75": 36,
            "p90": 20,
            "p95": 14,
            "p99": 6
          }
        }
      ]
    },
    {
      "id": "minimax/minimax-m3.1-flash",
      "name": "MiniMax M3.1 Flash",
      "rank": 7,
      "volume": "4.01T",
      "endpoints": [
        {
          "provider": "ModelRun",
          "tag": "modelrun/fp4",
          "tier": null,
          "rates": [
            0.09,
            0.0075,
            0.45
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "c23050de-e072-4c61-81a5-df71513dd477",
          "cacheHitRate": 0.8731006628496947,
          "streamCancellation": true,
          "throughput": {
            "p50": 117,
            "p75": 77,
            "p90": 53,
            "p95": 45,
            "p99": 27
          }
        },
        {
          "provider": "Venice",
          "tag": "venice",
          "tier": null,
          "rates": [
            0.1125,
            0.01125,
            0.45
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "1ff00035-a428-4bae-94b0-ed47a6cd0105",
          "cacheHitRate": 0.9506143655202343,
          "streamCancellation": true,
          "throughput": {
            "p50": 272,
            "p75": 143,
            "p90": 81,
            "p95": 56,
            "p99": 22
          }
        },
        {
          "provider": "Doubleword",
          "tag": "doubleword/nvfp4",
          "tier": null,
          "rates": [
            0.12,
            0.03,
            0.52
          ],
          "status": 0,
          "quantization": "nvfp4",
          "privacy": "private",
          "endpointId": "91436691-a227-435b-8af4-2d1484cf7952",
          "cacheHitRate": 0.8924725386450875,
          "streamCancellation": false,
          "throughput": {
            "p50": 137,
            "p75": 103,
            "p90": 79.5,
            "p95": 64,
            "p99": 41.25
          }
        },
        {
          "provider": "Inferact vLLM",
          "tag": "inferact-vllm/openrouter",
          "tier": null,
          "rates": [
            0.135,
            0.0135,
            0.54
          ],
          "status": 0,
          "quantization": "nvfp4",
          "privacy": "private",
          "endpointId": "928a0bbf-99b5-4fbf-965d-fa2cab2994e6",
          "cacheHitRate": 0.6991645290140445,
          "streamCancellation": false,
          "throughput": {
            "p50": 127,
            "p75": 93,
            "p90": 75.5,
            "p95": 61.75,
            "p99": 39.55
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
          "cacheHitRate": 0.6329489239158517,
          "streamCancellation": false,
          "throughput": {
            "p50": 163,
            "p75": 114,
            "p90": 84,
            "p95": 67,
            "p99": 43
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
          "cacheHitRate": 0.7395709306320646,
          "streamCancellation": true,
          "throughput": {
            "p50": 106,
            "p75": 87,
            "p90": 74,
            "p95": 64,
            "p99": 40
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
          "cacheHitRate": 0.951460934743947,
          "streamCancellation": true,
          "throughput": {
            "p50": 62,
            "p75": 45,
            "p90": 32.2,
            "p95": 25,
            "p99": 12.12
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
          "cacheHitRate": 0.9483452359366404,
          "streamCancellation": true,
          "throughput": {
            "p50": 229,
            "p75": 108,
            "p90": 49.1,
            "p95": 33,
            "p99": 17.31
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
          "cacheHitRate": 0.7203261961690969,
          "streamCancellation": false,
          "throughput": {
            "p50": 104,
            "p75": 66,
            "p90": 39,
            "p95": 28,
            "p99": 15.92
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
          "cacheHitRate": 0.9613773512077577,
          "streamCancellation": true,
          "throughput": {
            "p50": 193,
            "p75": 134,
            "p90": 91.7,
            "p95": 73,
            "p99": 45.54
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
          "cacheHitRate": 0.938813890474593,
          "streamCancellation": true,
          "throughput": {
            "p50": 64,
            "p75": 52,
            "p90": 35,
            "p95": 23.75,
            "p99": 13.93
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
          "cacheHitRate": 0.9531743098241197,
          "streamCancellation": true,
          "throughput": {
            "p50": 118,
            "p75": 70,
            "p90": 38,
            "p95": 24,
            "p99": 12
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
          "cacheHitRate": 0.9101131943563231,
          "streamCancellation": false,
          "throughput": {
            "p50": 97,
            "p75": 68,
            "p90": 48,
            "p95": 36,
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
        }
      ]
    },
    {
      "id": "nvidia/nemotron-3-ultra-550b-a55b:free",
      "name": "Nemotron 3 Ultra (free)",
      "rank": 8,
      "volume": "3.45T",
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
          "cacheHitRate": 0.8727872892883051,
          "streamCancellation": true,
          "throughput": {
            "p50": 40,
            "p75": 30,
            "p90": 22,
            "p95": 17,
            "p99": 8
          }
        }
      ]
    },
    {
      "id": "amazon/ergo-1.0",
      "name": "Amazon Ergo",
      "rank": 9,
      "volume": "3.15T",
      "endpoints": [
        {
          "provider": "Chutes",
          "tag": "chutes/mxfp4",
          "tier": null,
          "rates": [
            0.6375,
            0.02135625,
            1.9875
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "logs",
          "endpointId": "23e6388d-8b09-4c96-b498-e12ff71f2fc2",
          "cacheHitRate": 0.2857965679684088,
          "streamCancellation": true,
          "throughput": {
            "p50": 76.5,
            "p75": 66,
            "p90": 57,
            "p95": 49,
            "p99": 23.23
          }
        },
        {
          "provider": "Io Net",
          "tag": "io-net/fp4",
          "tier": null,
          "rates": [
            0.75,
            0.025,
            2.3
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "a9ce8961-905b-44db-a130-7868924ea273",
          "cacheHitRate": 0.04921187075249045,
          "streamCancellation": true,
          "throughput": {
            "p50": 117,
            "p75": 89,
            "p90": 57,
            "p95": 42,
            "p99": 25
          }
        },
        {
          "provider": "Doubleword",
          "tag": "doubleword/mxfp4",
          "tier": null,
          "rates": [
            0.78,
            0.02574,
            2.34
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "f5314755-f67d-447c-ade6-9f36e767f6e5",
          "cacheHitRate": 0.6401791949530605,
          "streamCancellation": false,
          "throughput": {
            "p50": 128,
            "p75": 107,
            "p90": 90,
            "p95": 82.25,
            "p99": 70.65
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
          "cacheHitRate": 0.9237926276189714,
          "streamCancellation": true,
          "throughput": {
            "p50": 208,
            "p75": 134,
            "p90": 81.4,
            "p95": 60,
            "p99": 26.28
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
          "cacheHitRate": 0.937014202773827,
          "streamCancellation": true,
          "throughput": {
            "p50": 190,
            "p75": 126,
            "p90": 68,
            "p95": 45,
            "p99": 22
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
          "cacheHitRate": 0.907866224435667,
          "streamCancellation": true,
          "throughput": {
            "p50": 192,
            "p75": 123,
            "p90": 80.1,
            "p95": 66.2,
            "p99": 55.84
          }
        },
        {
          "provider": "PrimaLabs",
          "tag": "primalabs/mxfp4",
          "tier": null,
          "rates": [
            0.95,
            0.0475,
            2.85
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "136196d3-cb8d-49d3-b91b-2e8e4a2dcbfe",
          "cacheHitRate": 0.9376429911862982,
          "streamCancellation": false,
          "throughput": {
            "p50": 159,
            "p75": 105,
            "p90": 34.1,
            "p95": 26.2,
            "p99": 20
          }
        },
        {
          "provider": "Particle AI",
          "tag": "particle-ai/mxfp4",
          "tier": null,
          "rates": [
            1,
            0.03,
            3
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "d2dedb46-306b-4287-beb1-947e812e6596",
          "cacheHitRate": 0.03380934603920089,
          "streamCancellation": true,
          "throughput": {
            "p50": 125,
            "p75": 110,
            "p90": 99.8,
            "p95": 92,
            "p99": 80.38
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
          "cacheHitRate": 0.9143380845134815,
          "streamCancellation": true,
          "throughput": {
            "p50": 162,
            "p75": 118,
            "p90": 85.4,
            "p95": 66.85,
            "p99": 31.57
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
          "cacheHitRate": 0.027925287333831626,
          "streamCancellation": true,
          "throughput": {
            "p50": 59,
            "p75": 51,
            "p90": 43,
            "p95": 42,
            "p99": 37.2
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
          "cacheHitRate": 0.9062788885012442,
          "streamCancellation": false,
          "throughput": {
            "p50": 225,
            "p75": 184,
            "p90": 111.4,
            "p95": 79.2,
            "p99": 44.52
          }
        },
        {
          "provider": "Reka",
          "tag": "reka",
          "tier": null,
          "rates": [
            1,
            0.03,
            3
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "6491fa81-de18-4c24-8e0d-7bd6ed307135",
          "cacheHitRate": 0.76874851756149,
          "streamCancellation": true,
          "throughput": {
            "p50": 144,
            "p75": 131,
            "p90": 121,
            "p95": 114.05,
            "p99": 103.42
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
          "cacheHitRate": 0.9692543779463104,
          "streamCancellation": true,
          "throughput": {
            "p50": 89.5,
            "p75": 64.25,
            "p90": 44.7,
            "p95": 40.7,
            "p99": 31.97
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
          "cacheHitRate": 0.9540108759239143,
          "streamCancellation": true,
          "throughput": {
            "p50": 108,
            "p75": 77,
            "p90": 53,
            "p95": 41,
            "p99": 26.53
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
          "cacheHitRate": 0.9029500731516803,
          "streamCancellation": false,
          "throughput": {
            "p50": 119.5,
            "p75": 54,
            "p90": 27,
            "p95": 19,
            "p99": 10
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
          "cacheHitRate": 0.7324314897378339,
          "streamCancellation": false,
          "throughput": {
            "p50": 80,
            "p75": 46,
            "p90": 27,
            "p95": 20,
            "p99": 13
          }
        },
        {
          "provider": "Particle AI",
          "tag": "particle-ai/mxfp4/fast",
          "tier": "priority",
          "rates": [
            2,
            0.06,
            6
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "b7dc285a-7364-41d1-8d9e-7507b4899c23",
          "cacheHitRate": 0.8684900570565227,
          "streamCancellation": true,
          "throughput": {
            "p50": 249,
            "p75": 164,
            "p90": 110.2,
            "p95": 88.5,
            "p99": 18
          }
        }
      ]
    },
    {
      "id": "z-ai/glm-5.3",
      "name": "GLM 5.3",
      "rank": 10,
      "volume": "2.55T",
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
          "cacheHitRate": 0.8743629359309075,
          "streamCancellation": true,
          "throughput": {
            "p50": 136,
            "p75": 104,
            "p90": 73,
            "p95": 53,
            "p99": 23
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
          "cacheHitRate": 0.7684087826263112,
          "streamCancellation": true,
          "throughput": {
            "p50": 49,
            "p75": 38,
            "p90": 28,
            "p95": 23,
            "p99": 17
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
          "cacheHitRate": 0.867401107864021,
          "streamCancellation": true,
          "throughput": {
            "p50": 112,
            "p75": 87,
            "p90": 59,
            "p95": 43.4,
            "p99": 17.48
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
          "cacheHitRate": 0.7664293924914256,
          "streamCancellation": true,
          "throughput": {
            "p50": 126,
            "p75": 84,
            "p90": 59.8,
            "p95": 48.4,
            "p99": 27.08
          }
        },
        {
          "provider": "InferenceNet",
          "tag": "inference-net/us",
          "tier": null,
          "rates": [
            0.32,
            0.064,
            2.8
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "1061ce74-29d3-48aa-9023-6cd65a1f4fef",
          "cacheHitRate": 0.9139130397465931,
          "streamCancellation": true,
          "throughput": {
            "p50": 76,
            "p75": 60,
            "p90": 48,
            "p95": 40,
            "p99": 23
          }
        },
        {
          "provider": "InferenceNet",
          "tag": "inference-net/fp4",
          "tier": null,
          "rates": [
            0.32,
            0.064,
            2.8
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "11786268-f727-4553-928a-5b0d8033b513",
          "cacheHitRate": 0.8270308557026588,
          "streamCancellation": true,
          "throughput": {
            "p50": 76,
            "p75": 63,
            "p90": 50,
            "p95": 42,
            "p99": 27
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
          "cacheHitRate": 0.9413299976744863,
          "streamCancellation": true,
          "throughput": {
            "p50": 109,
            "p75": 88,
            "p90": 63,
            "p95": 48.2,
            "p99": 27.88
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
          "cacheHitRate": 0.7656689820972314,
          "streamCancellation": false,
          "throughput": {
            "p50": 63,
            "p75": 44,
            "p90": 31,
            "p95": 25.55,
            "p99": 18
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
          "cacheHitRate": 0.8973705676654969,
          "streamCancellation": true,
          "throughput": {
            "p50": 59,
            "p75": 38,
            "p90": 20,
            "p95": 13,
            "p99": 5
          }
        },
        {
          "provider": "Nex AGI",
          "tag": "nex-agi/fp8",
          "tier": null,
          "rates": [
            0.49,
            0.091,
            1.54
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "9ccfdd5a-9d73-4b04-8c4a-9e8dfecee8ff",
          "cacheHitRate": 0.8395154388214799,
          "streamCancellation": false,
          "throughput": {
            "p50": 47,
            "p75": 39.25,
            "p90": 24.5,
            "p95": 18.3,
            "p99": 13.73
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
          "cacheHitRate": 0.9140031876696435,
          "streamCancellation": false,
          "throughput": {
            "p50": 53,
            "p75": 45,
            "p90": 39,
            "p95": 36,
            "p99": 21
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
          "cacheHitRate": 0.9809351543660809,
          "streamCancellation": true,
          "throughput": {
            "p50": 105,
            "p75": 60,
            "p90": 36,
            "p95": 27.55,
            "p99": 13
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
          "cacheHitRate": 0.837344116847496,
          "streamCancellation": true,
          "throughput": {
            "p50": 58,
            "p75": 46,
            "p90": 36,
            "p95": 32,
            "p99": 23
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
          "cacheHitRate": 0.9451701809977143,
          "streamCancellation": false,
          "throughput": {
            "p50": 111,
            "p75": 92,
            "p90": 70,
            "p95": 57,
            "p99": 34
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
          "cacheHitRate": 0.930595971854948,
          "streamCancellation": true,
          "throughput": {
            "p50": 74,
            "p75": 56,
            "p90": 40,
            "p95": 29.65,
            "p99": 13.13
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
          "cacheHitRate": 0.9282685768038396,
          "streamCancellation": true,
          "throughput": {
            "p50": 91,
            "p75": 73,
            "p90": 53,
            "p95": 43,
            "p99": 25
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
          "cacheHitRate": 0.8750445785964955,
          "streamCancellation": false,
          "throughput": {
            "p50": 100,
            "p75": 83,
            "p90": 74,
            "p95": 69,
            "p99": 53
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
          "cacheHitRate": 0.8348626576544734,
          "streamCancellation": false,
          "throughput": {
            "p50": 60,
            "p75": 50,
            "p90": 35.2,
            "p95": 31,
            "p99": 23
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
          "cacheHitRate": 0.9565327150193341,
          "streamCancellation": true,
          "throughput": {
            "p50": 107,
            "p75": 81,
            "p90": 62,
            "p95": 50.8,
            "p99": 23.56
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
          "cacheHitRate": 0.9306139958926414,
          "streamCancellation": true,
          "throughput": {
            "p50": 61,
            "p75": 50,
            "p90": 40,
            "p95": 31.35,
            "p99": 15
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
          "cacheHitRate": 0.883334843927585,
          "streamCancellation": true,
          "throughput": {
            "p50": 90,
            "p75": 75,
            "p90": 65,
            "p95": 58,
            "p99": 43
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
          "status": -2,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "8f1461f3-3ed1-444e-998d-b5c43a5c5ae7",
          "cacheHitRate": 0.9040546583664769,
          "streamCancellation": true,
          "throughput": {
            "p50": 69,
            "p75": 54.5,
            "p90": 44,
            "p95": 39,
            "p99": 28.1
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
          "cacheHitRate": 0.1454833249708013,
          "streamCancellation": true,
          "throughput": {
            "p50": 58,
            "p75": 36,
            "p90": 22.6,
            "p95": 17,
            "p99": 10
          }
        },
        {
          "provider": "Inceptron",
          "tag": "inceptron/fp4",
          "tier": null,
          "rates": [
            0.8,
            0.0974,
            2.665
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "fcd269ed-cf26-4492-a7de-57bb66d6b3ea",
          "cacheHitRate": 0.928063976535544,
          "streamCancellation": false,
          "throughput": {
            "p50": 103,
            "p75": 72,
            "p90": 46,
            "p95": 32,
            "p99": 14.65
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
          "cacheHitRate": 0.9465834311754249,
          "streamCancellation": true,
          "throughput": {
            "p50": 100,
            "p75": 79,
            "p90": 31,
            "p95": 13,
            "p99": 7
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
          "cacheHitRate": 0.5700956977916437,
          "streamCancellation": true,
          "throughput": {
            "p50": 60,
            "p75": 48,
            "p90": 39,
            "p95": 32,
            "p99": 15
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
          "cacheHitRate": 0.1904859437914086,
          "streamCancellation": true,
          "throughput": {
            "p50": 85,
            "p75": 74,
            "p90": 63,
            "p95": 41,
            "p99": 10.9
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
          "cacheHitRate": 0.7363409391707815,
          "streamCancellation": true,
          "throughput": {
            "p50": 101,
            "p75": 73,
            "p90": 56.8,
            "p95": 47.4,
            "p99": 43.4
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
          "cacheHitRate": 0.8923520393882391,
          "streamCancellation": false,
          "throughput": {
            "p50": 56,
            "p75": 38,
            "p90": 25.4,
            "p95": 21.35,
            "p99": 14.68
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
          "cacheHitRate": 0.555666864405168,
          "streamCancellation": true,
          "throughput": {
            "p50": 46,
            "p75": 36,
            "p90": 28.6,
            "p95": 27,
            "p99": 23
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
          "cacheHitRate": 0.8888998738250966,
          "streamCancellation": true,
          "throughput": {
            "p50": 149,
            "p75": 127,
            "p90": 90.3,
            "p95": 70,
            "p99": 35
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
          "privacy": "private",
          "endpointId": "235a0f49-0546-4324-a5f1-e4f21d824302",
          "cacheHitRate": 0.7757567790895503,
          "streamCancellation": true,
          "throughput": {
            "p50": 83,
            "p75": 67,
            "p90": 50,
            "p95": 39,
            "p99": 20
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
          "cacheHitRate": 0,
          "streamCancellation": true,
          "throughput": {
            "p50": 59,
            "p75": 43,
            "p90": 31,
            "p95": 26,
            "p99": 12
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
          "cacheHitRate": 0.1630454252940669,
          "streamCancellation": false,
          "throughput": {
            "p50": 49,
            "p75": 40,
            "p90": 31,
            "p95": 25,
            "p99": 10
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
          "cacheHitRate": 0.6869399577509381,
          "streamCancellation": false,
          "throughput": {
            "p50": 159,
            "p75": 100,
            "p90": 63.9,
            "p95": 48.95,
            "p99": 33.19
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
          "cacheHitRate": 0.8894924081368669,
          "streamCancellation": true,
          "throughput": {
            "p50": 93,
            "p75": 74,
            "p90": 51,
            "p95": 42,
            "p99": 31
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
          "cacheHitRate": 0.2758302922782407,
          "streamCancellation": false,
          "throughput": {
            "p50": 88,
            "p75": 78,
            "p90": 66.7,
            "p95": 59.7,
            "p99": 46.35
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
          "cacheHitRate": 0.9358205280645658,
          "streamCancellation": true,
          "throughput": {
            "p50": 132,
            "p75": 96,
            "p90": 75,
            "p95": 62,
            "p99": 40.57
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
          "cacheHitRate": 0.9648631825834955,
          "streamCancellation": true,
          "throughput": {
            "p50": 70,
            "p75": 52,
            "p90": 37,
            "p95": 29,
            "p99": 17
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
          "cacheHitRate": 0.6613946992245121,
          "streamCancellation": true,
          "throughput": {
            "p50": 80,
            "p75": 61,
            "p90": 50,
            "p95": 40,
            "p99": 28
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
          "cacheHitRate": 0.9707738364200402,
          "streamCancellation": true,
          "throughput": {
            "p50": 84,
            "p75": 60,
            "p90": 43,
            "p95": 35,
            "p99": 23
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
          "cacheHitRate": 0.9658099352440249,
          "streamCancellation": true,
          "throughput": {
            "p50": 63,
            "p75": 41,
            "p90": 27,
            "p95": 21,
            "p99": 13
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
          "cacheHitRate": 0.5876186947566876,
          "streamCancellation": false,
          "throughput": {
            "p50": 97,
            "p75": 74,
            "p90": 60.4,
            "p95": 51.7,
            "p99": 31.36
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
          "cacheHitRate": 0.9592366597506553,
          "streamCancellation": true,
          "throughput": {
            "p50": 144,
            "p75": 90,
            "p90": 51,
            "p95": 36,
            "p99": 28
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
          "cacheHitRate": 0.9065731172815178,
          "streamCancellation": false,
          "throughput": {
            "p50": 103,
            "p75": 81,
            "p90": 49,
            "p95": 33,
            "p99": 15.36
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
          "cacheHitRate": 0.6022674478913369,
          "streamCancellation": false,
          "throughput": {
            "p50": 85,
            "p75": 69,
            "p90": 35.4,
            "p95": 32,
            "p99": 29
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
          "cacheHitRate": 0.6778436991253345,
          "streamCancellation": false,
          "throughput": {
            "p50": 130,
            "p75": 68.75,
            "p90": 45.6,
            "p95": 35.65,
            "p99": 25.53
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
          "cacheHitRate": 0.8113328290028144,
          "streamCancellation": true,
          "throughput": {
            "p50": 118.5,
            "p75": 103,
            "p90": 85.9,
            "p95": 75,
            "p99": 57.58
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
          "cacheHitRate": 0.8822759267416006,
          "streamCancellation": true,
          "throughput": {
            "p50": 127,
            "p75": 91,
            "p90": 66,
            "p95": 52.2,
            "p99": 33.72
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
          "cacheHitRate": 0.7973743202604366,
          "streamCancellation": true,
          "throughput": {
            "p50": 167,
            "p75": 145,
            "p90": 109,
            "p95": 86,
            "p99": 42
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
          "cacheHitRate": 0.7721853489060159,
          "streamCancellation": true,
          "throughput": {
            "p50": 191,
            "p75": 154,
            "p90": 133,
            "p95": 115,
            "p99": 48.49
          }
        }
      ]
    },
    {
      "id": "z-ai/glm-5.4",
      "name": "GLM 5.4",
      "rank": 11,
      "volume": "2.13T",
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
          "cacheHitRate": 0.9217350526863094,
          "streamCancellation": false,
          "throughput": {
            "p50": 79,
            "p75": 59,
            "p90": 38,
            "p95": 27,
            "p99": 12
          }
        },
        {
          "provider": "Inferact vLLM",
          "tag": "inferact-vllm/openrouter",
          "tier": null,
          "rates": [
            1.4,
            0.26,
            4.4
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "71cc7b5a-0cca-472e-8503-863575a86fc4",
          "cacheHitRate": 0.9187592667028904,
          "streamCancellation": false,
          "throughput": {
            "p50": 123,
            "p75": 94,
            "p90": 65,
            "p95": 48,
            "p99": 17
          }
        },
        {
          "provider": "Amazon Bedrock",
          "tag": "amazon-bedrock/global",
          "tier": null,
          "rates": [
            1.4,
            0.26,
            4.4
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "c5ff5cf5-7c97-4d03-bac5-3d11a4bd8711",
          "cacheHitRate": 0.9169166573646794,
          "streamCancellation": false,
          "throughput": {
            "p50": 73,
            "p75": 55.25,
            "p90": 37,
            "p95": 29,
            "p99": 19
          },
          "write": 1.75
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
          "cacheHitRate": 0.846229459508364,
          "streamCancellation": false,
          "throughput": {
            "p50": 45,
            "p75": 24,
            "p90": 14,
            "p95": 10,
            "p99": 5
          }
        },
        {
          "provider": "Mistral",
          "tag": "mistral/nvfp4",
          "tier": null,
          "rates": [
            1.4,
            0.14,
            4.4
          ],
          "status": 0,
          "quantization": "nvfp4",
          "privacy": "private",
          "endpointId": "e539e830-21ea-40f5-a70b-5e91710fd562",
          "cacheHitRate": 0.9272077531864849,
          "streamCancellation": false,
          "throughput": {
            "p50": 70,
            "p75": 53,
            "p90": 33,
            "p95": 24.4,
            "p99": 8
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
          "cacheHitRate": 0.933740802006034,
          "streamCancellation": false,
          "throughput": {
            "p50": 123,
            "p75": 95,
            "p90": 69,
            "p95": 51,
            "p99": 17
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
          "cacheHitRate": 0.9466119440763884,
          "streamCancellation": true,
          "throughput": {
            "p50": 216,
            "p75": 153,
            "p90": 93,
            "p95": 62,
            "p99": 28.91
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
          "privacy": "private",
          "endpointId": "1cf6e159-9c68-461d-9268-94f8e952eb83",
          "cacheHitRate": 0.9438684575129188,
          "streamCancellation": true,
          "throughput": {
            "p50": 149,
            "p75": 111,
            "p90": 73,
            "p95": 50,
            "p99": 23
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
          "cacheHitRate": 0.787769657751559,
          "streamCancellation": true,
          "throughput": {
            "p50": 72,
            "p75": 59,
            "p90": 42,
            "p95": 32,
            "p99": 20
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
          "cacheHitRate": 0.7815103794251048,
          "streamCancellation": true,
          "throughput": {
            "p50": 103,
            "p75": 69,
            "p90": 44,
            "p95": 33,
            "p99": 20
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
          "cacheHitRate": 0.9529365604830169,
          "streamCancellation": true,
          "throughput": {
            "p50": 56,
            "p75": 39,
            "p90": 26,
            "p95": 19,
            "p99": 11
          }
        },
        {
          "provider": "Amazon Bedrock",
          "tag": "amazon-bedrock/us",
          "tier": null,
          "rates": [
            1.54,
            0.286,
            4.84
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "da61d400-d5f6-4487-a34e-a2be414be42c",
          "cacheHitRate": 0.9414165905622897,
          "streamCancellation": false,
          "throughput": {
            "p50": 68,
            "p75": 51,
            "p90": 34,
            "p95": 28.2,
            "p99": 15.24
          },
          "write": 1.925
        },
        {
          "provider": "Alibaba",
          "tag": "alibaba",
          "tier": null,
          "rates": [
            1.61,
            0.322,
            5.06
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "logs",
          "endpointId": "9df3a97b-2519-44ae-8f78-f2fa9b1ee0c9",
          "cacheHitRate": 0.9684074381192733,
          "streamCancellation": false,
          "throughput": {
            "p50": 43,
            "p75": 33,
            "p90": 22,
            "p95": 15,
            "p99": 7
          }
        }
      ]
    },
    {
      "id": "nvidia/nemotron-3.5-super-vl:free",
      "name": "Nemotron 3.5 Super VL (free)",
      "rank": 12,
      "volume": "2.12T",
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
          "cacheHitRate": 0.8550852675195119,
          "streamCancellation": true,
          "throughput": {
            "p50": 95,
            "p75": 73,
            "p90": 48.1,
            "p95": 36,
            "p99": 18
          }
        }
      ]
    },
    {
      "id": "deepseek/deepseek-v4-flash-0731",
      "name": "DeepSeek V4 Flash 0731",
      "rank": 13,
      "volume": "2.06T",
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
          "cacheHitRate": 0.6077742421349878,
          "streamCancellation": true,
          "throughput": {
            "p50": 127,
            "p75": 92,
            "p90": 69,
            "p95": 58,
            "p99": 40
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
          "cacheHitRate": 0.6238034404195657,
          "streamCancellation": true,
          "throughput": {
            "p50": 186,
            "p75": 151,
            "p90": 59,
            "p95": 27.6,
            "p99": 5
          }
        },
        {
          "provider": "CoreWeave",
          "tag": "coreweave/fp8",
          "tier": null,
          "rates": [
            0.06,
            0.015,
            0.18
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "cbfecbd7-9a18-45ea-bcd1-fabaa868db5c",
          "cacheHitRate": 0.7432875187633606,
          "streamCancellation": true,
          "throughput": {
            "p50": 83,
            "p75": 65,
            "p90": 52,
            "p95": 44,
            "p99": 28.91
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
          "status": -2,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "c1980fff-0a72-4bce-8d62-a7d3fc582200",
          "cacheHitRate": 0.6327866520147801,
          "streamCancellation": true,
          "throughput": {
            "p50": 111.5,
            "p75": 68,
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
            0.08,
            0.035,
            0.27
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "8c159387-cf23-4595-970c-589478abda17",
          "cacheHitRate": 0.7159717687479897,
          "streamCancellation": true,
          "throughput": {
            "p50": 124.5,
            "p75": 92,
            "p90": 68,
            "p95": 56,
            "p99": 31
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
          "cacheHitRate": 0.5726346765443537,
          "streamCancellation": false,
          "throughput": {
            "p50": 46,
            "p75": 33,
            "p90": 24,
            "p95": 19,
            "p99": 11.23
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
          "status": -2,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "6adda83c-1b10-42e2-a4af-708cbc1a29f6",
          "cacheHitRate": 0.5075529736960352,
          "streamCancellation": true,
          "throughput": {
            "p50": 99,
            "p75": 56,
            "p90": 30,
            "p95": 21,
            "p99": 8.91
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
          "status": -5,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "cb029acf-a84f-4280-8103-909d269e1e5f",
          "cacheHitRate": 0.8417905313122078,
          "streamCancellation": true,
          "throughput": {
            "p50": 134,
            "p75": 97,
            "p90": 64,
            "p95": 47,
            "p99": 24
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
          "cacheHitRate": 0.48434883882564406,
          "streamCancellation": true,
          "throughput": {
            "p50": 131,
            "p75": 105,
            "p90": 84,
            "p95": 72,
            "p99": 51.51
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
          "cacheHitRate": 0.5283575731966601,
          "streamCancellation": true,
          "throughput": {
            "p50": 145,
            "p75": 104,
            "p90": 72,
            "p95": 56,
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
          "endpointId": "ceaae883-4cba-45dd-b986-5cd0e6bf06af",
          "cacheHitRate": 0.5124480594197114,
          "streamCancellation": true,
          "throughput": {
            "p50": 134,
            "p75": 97,
            "p90": 68,
            "p95": 53,
            "p99": 34.36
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
          "cacheHitRate": 0.8849544707199504,
          "streamCancellation": true,
          "throughput": {
            "p50": 75,
            "p75": 57,
            "p90": 40,
            "p95": 30,
            "p99": 17
          }
        },
        {
          "provider": "Relace",
          "tag": "relace/fp4",
          "tier": null,
          "rates": [
            0.14,
            0.05,
            0.14
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "57c1bfab-049c-4d6a-ab34-ac1007a6043b",
          "cacheHitRate": 0.7279621966858533,
          "streamCancellation": true,
          "throughput": {
            "p50": 142,
            "p75": 104,
            "p90": 75,
            "p95": 62,
            "p99": 38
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
          "cacheHitRate": 0.53750986742584,
          "streamCancellation": true,
          "throughput": {
            "p50": 120,
            "p75": 76,
            "p90": 46,
            "p95": 33,
            "p99": 11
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
          "cacheHitRate": 0.709797268854111,
          "streamCancellation": true,
          "throughput": {
            "p50": 56,
            "p75": 41,
            "p90": 28,
            "p95": 22,
            "p99": 16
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
          "cacheHitRate": 0.4448777717511267,
          "streamCancellation": true,
          "throughput": {
            "p50": 25,
            "p75": 20,
            "p90": 17,
            "p95": 16,
            "p99": 12.19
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
          "cacheHitRate": 0.7744574452665005,
          "streamCancellation": false,
          "throughput": {
            "p50": 23,
            "p75": 20,
            "p90": 17,
            "p95": 15,
            "p99": 11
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
          "cacheHitRate": 0.9252342361817467,
          "streamCancellation": false,
          "throughput": {
            "p50": 89,
            "p75": 63,
            "p90": 36.3,
            "p95": 27.15,
            "p99": 14.23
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
          "cacheHitRate": 0.6746774610389058,
          "streamCancellation": false,
          "throughput": {
            "p50": 112,
            "p75": 83,
            "p90": 57,
            "p95": 48.2,
            "p99": 30.56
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
        }
      ]
    },
    {
      "id": "qwen/qwen4-35b-a3b",
      "name": "Qwen4 35B A3B",
      "rank": 14,
      "volume": "1.89T",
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
          "cacheHitRate": 0.38543465450770154,
          "streamCancellation": false,
          "throughput": {
            "p50": 66,
            "p75": 41,
            "p90": 26,
            "p95": 20,
            "p99": 9
          }
        },
        {
          "provider": "Chutes",
          "tag": "chutes/fp4",
          "tier": null,
          "rates": [
            0.029,
            0.00145,
            0.175
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "logs",
          "endpointId": "7aff2353-cdb0-408c-bc0e-6a3512d9ca63",
          "cacheHitRate": 0.18485405429086282,
          "streamCancellation": true,
          "throughput": {
            "p50": 47.5,
            "p75": 27,
            "p90": 13,
            "p95": 8,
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
          "cacheHitRate": 0.8013186060905862,
          "streamCancellation": false,
          "throughput": {
            "p50": 137,
            "p75": 92,
            "p90": 66,
            "p95": 52.55,
            "p99": 29.91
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
            "p50": 222,
            "p75": 149,
            "p90": 98,
            "p95": 76,
            "p99": 40
          }
        },
        {
          "provider": "Io Net",
          "tag": "io-net/fp8",
          "tier": null,
          "rates": [
            0.048,
            0.0024,
            0.288
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "3cb24ce7-74a1-4b71-966f-1124ed9941c9",
          "cacheHitRate": 0.6852477600212676,
          "streamCancellation": true,
          "throughput": {
            "p50": 72,
            "p75": 55,
            "p90": 43,
            "p95": 36,
            "p99": 21
          }
        },
        {
          "provider": "NextBit",
          "tag": "nextbit/fp4",
          "tier": null,
          "rates": [
            0.06,
            0.003,
            0.35
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "3084e9b7-c975-46af-bcea-204dcbe70f03",
          "cacheHitRate": 0.8028662610787565,
          "streamCancellation": false,
          "throughput": {
            "p50": 131,
            "p75": 95,
            "p90": 67,
            "p95": 50.55,
            "p99": 26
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
          "cacheHitRate": 0.8158837799786873,
          "streamCancellation": true,
          "throughput": {
            "p50": 217,
            "p75": 171,
            "p90": 138,
            "p95": 116,
            "p99": 73
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/fp4",
          "tier": null,
          "rates": [
            0.06,
            0.003,
            0.36
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "e827a3d3-d7e1-4c7c-8e67-6a698ddfa8ff",
          "cacheHitRate": 0.8171402762031098,
          "streamCancellation": true,
          "throughput": {
            "p50": 177,
            "p75": 124,
            "p90": 80,
            "p95": 57,
            "p99": 30
          }
        },
        {
          "provider": "Modal",
          "tag": "modal/fp8",
          "tier": null,
          "rates": [
            0.06,
            0.003,
            0.36
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "8a740586-fe1a-4ac8-8892-d03b96503ac8",
          "cacheHitRate": 0.8717104884594473,
          "streamCancellation": true,
          "throughput": {
            "p50": 114,
            "p75": 91,
            "p90": 71.1,
            "p95": 60,
            "p99": 37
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
          "cacheHitRate": 0.8359472349382993,
          "streamCancellation": true,
          "throughput": {
            "p50": 90,
            "p75": 61,
            "p90": 44,
            "p95": 37,
            "p99": 22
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
          "cacheHitRate": 0.8760080132665541,
          "streamCancellation": false,
          "throughput": {
            "p50": 168,
            "p75": 118,
            "p90": 82,
            "p95": 65,
            "p99": 29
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
          "cacheHitRate": 0.8325808329730546,
          "streamCancellation": true,
          "throughput": {
            "p50": 95,
            "p75": 76,
            "p90": 61,
            "p95": 52,
            "p99": 33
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
          "cacheHitRate": 0.439692612340118,
          "streamCancellation": true,
          "throughput": {
            "p50": 69,
            "p75": 53,
            "p90": 38,
            "p95": 28,
            "p99": 16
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
          "cacheHitRate": 0.8691667799867046,
          "streamCancellation": false,
          "throughput": {
            "p50": 90,
            "p75": 73,
            "p90": 57,
            "p95": 48,
            "p99": 33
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
          "cacheHitRate": 0.8498908242978868,
          "streamCancellation": false,
          "throughput": {
            "p50": 190,
            "p75": 124,
            "p90": 83,
            "p95": 57,
            "p99": 32
          }
        }
      ]
    },
    {
      "id": "deepseek/deepseek-v4-flash",
      "name": "DeepSeek V4 Flash 0423",
      "rank": 15,
      "volume": "1.71T",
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
          "cacheHitRate": 0.7292755434975892,
          "streamCancellation": true,
          "throughput": {
            "p50": 92,
            "p75": 76,
            "p90": 59,
            "p95": 50,
            "p99": 35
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
          "privacy": "private",
          "endpointId": "bcaeaab6-017d-410f-9fbb-1e48e5667e25",
          "cacheHitRate": 0.6552188394127754,
          "streamCancellation": true,
          "throughput": {
            "p50": 108,
            "p75": 81,
            "p90": 60,
            "p95": 49,
            "p99": 27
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
          "cacheHitRate": 0.7164337321834985,
          "streamCancellation": true,
          "throughput": {
            "p50": 88,
            "p75": 58,
            "p90": 41,
            "p95": 34,
            "p99": 23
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
          "cacheHitRate": 0.7319539760184228,
          "streamCancellation": true,
          "throughput": {
            "p50": 118,
            "p75": 77,
            "p90": 49,
            "p95": 40,
            "p99": 27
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
          "cacheHitRate": 0.8059763314809021,
          "streamCancellation": true,
          "throughput": {
            "p50": 137,
            "p75": 102,
            "p90": 78,
            "p95": 63,
            "p99": 40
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
          "cacheHitRate": 0.7362871785357733,
          "streamCancellation": false,
          "throughput": {
            "p50": 98,
            "p75": 62,
            "p90": 49,
            "p95": 43,
            "p99": 25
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
          "cacheHitRate": 0.5894258305414518,
          "streamCancellation": true,
          "throughput": {
            "p50": 152,
            "p75": 116,
            "p90": 81,
            "p95": 65,
            "p99": 39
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
          "cacheHitRate": 0.6340537064923318,
          "streamCancellation": true,
          "throughput": {
            "p50": 109,
            "p75": 82,
            "p90": 56,
            "p95": 41.55,
            "p99": 23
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
          "cacheHitRate": 0.6120719667922487,
          "streamCancellation": true,
          "throughput": {
            "p50": 105,
            "p75": 82,
            "p90": 65,
            "p95": 58,
            "p99": 45.87
          }
        }
      ]
    },
    {
      "id": "thinkingmachines/inkling-2-small",
      "name": "Inkling 2 Small",
      "rank": 16,
      "volume": "1.35T",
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
          "cacheHitRate": 0.9777139067474878,
          "streamCancellation": false,
          "throughput": {
            "p50": 60,
            "p75": 39,
            "p90": 27,
            "p95": 22,
            "p99": 13.68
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
          "cacheHitRate": 0.9345819402064948,
          "streamCancellation": false,
          "throughput": {
            "p50": 61,
            "p75": 32,
            "p90": 19,
            "p95": 15,
            "p99": 9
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
          "cacheHitRate": 0.9088944684246402,
          "streamCancellation": true,
          "throughput": {
            "p50": 97,
            "p75": 74,
            "p90": 55,
            "p95": 44,
            "p99": 24
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/fp4",
          "tier": null,
          "rates": [
            0.24,
            0.024,
            0.8
          ],
          "status": -2,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "bbdb95c2-f953-450c-b1f3-318e8d2f27ac",
          "cacheHitRate": 0.824152365605778,
          "streamCancellation": true,
          "throughput": {
            "p50": 105,
            "p75": 82,
            "p90": 56,
            "p95": 48,
            "p99": 37.31
          }
        },
        {
          "provider": "Reka",
          "tag": "reka",
          "tier": null,
          "rates": [
            0.3,
            0.03,
            1
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "c7eef6cf-a760-4fda-9c6b-5a146dfbc545",
          "cacheHitRate": 0.9643019251353937,
          "streamCancellation": true,
          "throughput": {
            "p50": 171,
            "p75": 113,
            "p90": 71,
            "p95": 49,
            "p99": 26
          }
        },
        {
          "provider": "DigitalOcean",
          "tag": "digitalocean",
          "tier": null,
          "rates": [
            0.3,
            0.03,
            1
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "d80232b4-9ac7-4ef0-a71d-88ee51eea13a",
          "cacheHitRate": 0.9218667609111613,
          "streamCancellation": true,
          "throughput": {
            "p50": 190,
            "p75": 126,
            "p90": 60.2,
            "p95": 18,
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
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "29930655-05ea-4bc8-a502-eb178f39df3f",
          "cacheHitRate": 0.8389284143659029,
          "streamCancellation": true,
          "throughput": {
            "p50": 113,
            "p75": 91,
            "p90": 79,
            "p95": 73,
            "p99": 47.9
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
          "cacheHitRate": 0.9559918823285192,
          "streamCancellation": false,
          "throughput": {
            "p50": 86,
            "p75": 63,
            "p90": 44,
            "p95": 35,
            "p99": 20.34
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
          "cacheHitRate": 0.98735276139012,
          "streamCancellation": true,
          "throughput": {
            "p50": 85.5,
            "p75": 45,
            "p90": 15,
            "p95": 8,
            "p99": 3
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
          "cacheHitRate": 0.9072854054167089,
          "streamCancellation": false,
          "throughput": {
            "p50": 84,
            "p75": 68,
            "p90": 25.5,
            "p95": 7,
            "p99": 3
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
          "cacheHitRate": 0.8435722031723534,
          "streamCancellation": true,
          "throughput": {
            "p50": 203,
            "p75": 148,
            "p90": 113,
            "p95": 92,
            "p99": 37.24
          }
        }
      ]
    },
    {
      "id": "xiaomi/mimo-v2.6-flash",
      "name": "MiMo-V2.6-Flash",
      "rank": 17,
      "volume": "1.3T",
      "endpoints": [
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
          "cacheHitRate": 0.8801936023143806,
          "streamCancellation": true,
          "throughput": {
            "p50": 64,
            "p75": 40,
            "p90": 23,
            "p95": 16,
            "p99": 8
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
          "cacheHitRate": 0.9295056246299199,
          "streamCancellation": false,
          "throughput": {
            "p50": 33,
            "p75": 25,
            "p90": 19,
            "p95": 16,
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
          "cacheHitRate": 0.5435389780088465,
          "streamCancellation": true,
          "throughput": {
            "p50": 260,
            "p75": 129.5,
            "p90": 88,
            "p95": 64.5,
            "p99": 41.5
          }
        },
        {
          "provider": "Makora",
          "tag": "makora/fp8",
          "tier": null,
          "rates": [
            0.3,
            0.05,
            0.28
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "784c9d91-dce7-4a89-adc1-98960547e58e",
          "cacheHitRate": 0.7942836331213613,
          "streamCancellation": true,
          "throughput": {
            "p50": 198,
            "p75": 140,
            "p90": 96,
            "p95": 74,
            "p99": 43
          }
        }
      ]
    },
    {
      "id": "tencent/hy4",
      "name": "Hy4",
      "rank": 18,
      "volume": "1.13T",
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
          "cacheHitRate": 0.9480631522646441,
          "streamCancellation": false,
          "throughput": {
            "p50": 60,
            "p75": 34,
            "p90": 20,
            "p95": 14,
            "p99": 7.69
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
          "cacheHitRate": 0.9533436964612404,
          "streamCancellation": true,
          "throughput": {
            "p50": 60,
            "p75": 44,
            "p90": 35.9,
            "p95": 27,
            "p99": 15.59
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
          "cacheHitRate": 0.9573963781849634,
          "streamCancellation": true,
          "throughput": {
            "p50": 121,
            "p75": 95,
            "p90": 69,
            "p95": 53,
            "p99": 17
          }
        }
      ]
    },
    {
      "id": "xiaomi/mimo-v2.6-pro",
      "name": "MiMo-V2.6-Pro",
      "rank": 19,
      "volume": "825B",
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
          "cacheHitRate": 0.542465229733814,
          "streamCancellation": true,
          "throughput": {
            "p50": 38,
            "p75": 27,
            "p90": 20,
            "p95": 15,
            "p99": 9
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
          "cacheHitRate": 0.9103788280638058,
          "streamCancellation": false,
          "throughput": {
            "p50": 36,
            "p75": 30,
            "p90": 21,
            "p95": 16,
            "p99": 8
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
          "cacheHitRate": 0.901210997493549,
          "streamCancellation": false,
          "throughput": {
            "p50": 80,
            "p75": 51,
            "p90": 29,
            "p95": 19,
            "p99": 8
          }
        }
      ]
    },
    {
      "id": "qwen/qwen3.8-27b",
      "name": "Qwen3.8 27B",
      "rank": 20,
      "volume": "687B",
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
          "cacheHitRate": 0.05746171709771659,
          "streamCancellation": false,
          "throughput": {
            "p50": 40,
            "p75": 30,
            "p90": 22,
            "p95": 19,
            "p99": 14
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
          "cacheHitRate": 0.505801187605071,
          "streamCancellation": true,
          "throughput": {
            "p50": 69,
            "p75": 42,
            "p90": 26,
            "p95": 18,
            "p99": 7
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
          "cacheHitRate": 0.8645882637572765,
          "streamCancellation": true,
          "throughput": {
            "p50": 165,
            "p75": 124,
            "p90": 87,
            "p95": 71,
            "p99": 44
          }
        },
        {
          "provider": "Chutes",
          "tag": "chutes/fp8",
          "tier": null,
          "rates": [
            0.06,
            0.01632,
            1.25
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "864c5d5b-af7f-4dda-a797-eb7d1e566f2f",
          "cacheHitRate": 0.7831290671412028,
          "streamCancellation": true,
          "throughput": {
            "p50": 41,
            "p75": 33,
            "p90": 27,
            "p95": 21,
            "p99": 7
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
          "cacheHitRate": 0.0453300047882533,
          "streamCancellation": false,
          "throughput": {
            "p50": 210,
            "p75": 184.25,
            "p90": 140,
            "p95": 100.8,
            "p99": 56.89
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
          "cacheHitRate": 0.48456669124043233,
          "streamCancellation": true,
          "throughput": {
            "p50": 190.5,
            "p75": 110,
            "p90": 75,
            "p95": 58,
            "p99": 41.03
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
          "cacheHitRate": 0.8841685694699187,
          "streamCancellation": false,
          "throughput": {
            "p50": 86,
            "p75": 60,
            "p90": 42,
            "p95": 31,
            "p99": 9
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
          "cacheHitRate": 0.7126363544612426,
          "streamCancellation": false,
          "throughput": {
            "p50": 101.5,
            "p75": 68.75,
            "p90": 42,
            "p95": 38,
            "p99": 27.73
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
          "cacheHitRate": 0.9085174445727815,
          "streamCancellation": false,
          "throughput": {
            "p50": 129,
            "p75": 97,
            "p90": 70,
            "p95": 58,
            "p99": 36.63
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
          "cacheHitRate": 0.803770109406901,
          "streamCancellation": true,
          "throughput": {
            "p50": 48,
            "p75": 42,
            "p90": 35,
            "p95": 31,
            "p99": 24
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
          "cacheHitRate": 0.7927690532367024,
          "streamCancellation": true,
          "throughput": {
            "p50": 82.5,
            "p75": 50.25,
            "p90": 33,
            "p95": 27.05,
            "p99": 23
          }
        },
        {
          "provider": "ModelRun",
          "tag": "modelrun/fp4",
          "tier": null,
          "rates": [
            0.2,
            0.045,
            1.45
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "20f01041-8f57-482c-adc3-3f3e5feff1cd",
          "cacheHitRate": 0.9017477602869213,
          "streamCancellation": true,
          "throughput": {
            "p50": 154,
            "p75": 122,
            "p90": 99.8,
            "p95": 86,
            "p99": 59.18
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
          "cacheHitRate": 0.7370515423794275,
          "streamCancellation": true,
          "throughput": {
            "p50": 136,
            "p75": 96,
            "p90": 64,
            "p95": 46,
            "p99": 21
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
          "cacheHitRate": 0.42576552684982505,
          "streamCancellation": true,
          "throughput": {
            "p50": 59,
            "p75": 53,
            "p90": 46,
            "p95": 43,
            "p99": 36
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
          "cacheHitRate": 0.8598686327559181,
          "streamCancellation": false,
          "throughput": {
            "p50": 142.5,
            "p75": 102,
            "p90": 74.9,
            "p95": 59,
            "p99": 27.74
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
          "cacheHitRate": 0.8156377722916396,
          "streamCancellation": true,
          "throughput": {
            "p50": 70,
            "p75": 52,
            "p90": 40,
            "p95": 33,
            "p99": 12.48
          }
        },
        {
          "provider": "CoreWeave",
          "tag": "coreweave/fp8",
          "tier": null,
          "rates": [
            0.35,
            0.15,
            2.5
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "adcebe80-d2d9-40e1-a7a4-37444a12860e",
          "cacheHitRate": 0.326497803431449,
          "streamCancellation": true,
          "throughput": {
            "p50": 39,
            "p75": 32,
            "p90": 26.3,
            "p95": 23.65,
            "p99": 19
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
            "p50": 22,
            "p75": 17,
            "p90": 12,
            "p95": 8,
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
          "cacheHitRate": 0.8051936630228672,
          "streamCancellation": false,
          "throughput": {
            "p50": 55,
            "p75": 41,
            "p90": 31,
            "p95": 24,
            "p99": 16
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
          "cacheHitRate": 0.9471947862505838,
          "streamCancellation": false,
          "throughput": {
            "p50": 122,
            "p75": 72,
            "p90": 47,
            "p95": 38,
            "p99": 19.68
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
          "cacheHitRate": 0.006424758554625048,
          "streamCancellation": false,
          "throughput": {
            "p50": 169,
            "p75": 130,
            "p90": 89,
            "p95": 71.85,
            "p99": 47.34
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
            "p50": 43,
            "p75": 32,
            "p90": 15,
            "p95": 8.3,
            "p99": 4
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
          "cacheHitRate": 0.6801433845105723,
          "streamCancellation": true,
          "throughput": {
            "p50": 497,
            "p75": 258,
            "p90": 124,
            "p95": 84,
            "p99": 54.2
          }
        }
      ]
    },
    {
      "id": "deepseek/deepseek-v4-pro-0813",
      "name": "DeepSeek V4 Pro 0813",
      "rank": 21,
      "volume": "641B",
      "endpoints": [
        {
          "provider": "Baidu",
          "tag": "baidu/fp8",
          "tier": null,
          "rates": [
            0.54912,
            0.017472,
            1.64736
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "a040a5d7-5f1a-416e-bc79-f4b86d692ba5",
          "cacheHitRate": 0.7070631450775021,
          "streamCancellation": true,
          "throughput": {
            "p50": 34,
            "p75": 27,
            "p90": 24,
            "p95": 22,
            "p99": 18
          }
        },
        {
          "provider": "Relace",
          "tag": "relace/fp4",
          "tier": null,
          "rates": [
            0.55,
            0.3,
            2
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "7c95abfd-8b25-4b0e-9593-133c65327763",
          "cacheHitRate": 0.6814800584366572,
          "streamCancellation": true,
          "throughput": {
            "p50": 85,
            "p75": 66,
            "p90": 50.1,
            "p95": 40,
            "p99": 21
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
          "endpointId": "072c1c23-c069-4242-bb6d-1b30ca5f4eb8",
          "cacheHitRate": 0.65333975290142,
          "streamCancellation": true,
          "throughput": {
            "p50": 38,
            "p75": 32,
            "p90": 28,
            "p95": 25,
            "p99": 18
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
          "cacheHitRate": 0.5862996101635154,
          "streamCancellation": true,
          "throughput": {
            "p50": 77,
            "p75": 63,
            "p90": 52,
            "p95": 45.65,
            "p99": 30.13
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
          "cacheHitRate": 0.8527101982817942,
          "streamCancellation": true,
          "throughput": {
            "p50": 125,
            "p75": 101,
            "p90": 81,
            "p95": 66.15,
            "p99": 33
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
          "cacheHitRate": 0.7202013080025705,
          "streamCancellation": true,
          "throughput": {
            "p50": 54,
            "p75": 40,
            "p90": 28,
            "p95": 21,
            "p99": 9
          }
        },
        {
          "provider": "Pearl Research",
          "tag": "pearl-research/fp8",
          "tier": null,
          "rates": [
            1.05,
            0.043,
            3.2
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "8c1a21b1-037c-4f76-a5b4-63929a2c1af5",
          "cacheHitRate": 0.8099622861408687,
          "streamCancellation": false,
          "throughput": {
            "p50": 49,
            "p75": 35,
            "p90": 28,
            "p95": 25,
            "p99": 17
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
          "cacheHitRate": 0.5917107864774707,
          "streamCancellation": false,
          "throughput": {
            "p50": 31,
            "p75": 26,
            "p90": 18,
            "p95": 17,
            "p99": 14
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
          "provider": "CoreWeave",
          "tag": "coreweave/fp8",
          "tier": null,
          "rates": [
            1.27,
            0.044,
            3.96
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "15560c07-2edc-40a6-b5ee-30819e66728a",
          "cacheHitRate": 0.5933063662490796,
          "streamCancellation": true,
          "throughput": {
            "p50": 61,
            "p75": 41,
            "p90": 29,
            "p95": 22,
            "p99": 8.14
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
          "cacheHitRate": 0.72904381849102,
          "streamCancellation": true,
          "throughput": {
            "p50": 38,
            "p75": 28,
            "p90": 21,
            "p95": 17,
            "p99": 12.37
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
          "cacheHitRate": 0.2782843261113833,
          "streamCancellation": true,
          "throughput": {
            "p50": 51,
            "p75": 43,
            "p90": 36,
            "p95": 33,
            "p99": 27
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
          "cacheHitRate": 0.2844885757196911,
          "streamCancellation": false,
          "throughput": {
            "p50": 36,
            "p75": 32,
            "p90": 30,
            "p95": 27.55,
            "p99": 22.71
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
          "cacheHitRate": 0.8059894337892244,
          "streamCancellation": false,
          "throughput": {
            "p50": 60,
            "p75": 41,
            "p90": 25,
            "p95": 14,
            "p99": 5.03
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
          "cacheHitRate": 0.66110622978593,
          "streamCancellation": true,
          "throughput": {
            "p50": 54,
            "p75": 47,
            "p90": 43,
            "p95": 40,
            "p99": 32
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
          "cacheHitRate": 0.873403693379151,
          "streamCancellation": true,
          "throughput": {
            "p50": 109,
            "p75": 69,
            "p90": 45,
            "p95": 29,
            "p99": 8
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
          "cacheHitRate": 0.956057139223035,
          "streamCancellation": false,
          "throughput": {
            "p50": 43,
            "p75": 39,
            "p90": 33,
            "p95": 28,
            "p99": 14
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
          "cacheHitRate": 0.7902257098324118,
          "streamCancellation": true,
          "throughput": {
            "p50": 65,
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
          "cacheHitRate": 0.5349282618191593,
          "streamCancellation": true,
          "throughput": {
            "p50": 29,
            "p75": 24,
            "p90": 19,
            "p95": 15,
            "p99": 11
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
          "cacheHitRate": 0.3535473040146519,
          "streamCancellation": true,
          "throughput": {
            "p50": 68,
            "p75": 62,
            "p90": 54,
            "p95": 48,
            "p99": 20.75
          }
        }
      ]
    },
    {
      "id": "google/gemma-4-31b-it",
      "name": "Gemma 4 31B",
      "rank": 22,
      "volume": "641B",
      "endpoints": [
        {
          "provider": "Chutes",
          "tag": "chutes/fp4",
          "tier": null,
          "rates": [
            0.096,
            0.05664,
            0.296
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "logs",
          "endpointId": "5a7d69c8-0cb3-4b4b-995d-c711e42bd42e",
          "cacheHitRate": 0.2272622041856033,
          "streamCancellation": true,
          "throughput": {
            "p50": 48,
            "p75": 30,
            "p90": 20,
            "p95": 15,
            "p99": 9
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
          "cacheHitRate": 0,
          "streamCancellation": true,
          "throughput": {
            "p50": 46,
            "p75": 40,
            "p90": 28,
            "p95": 21,
            "p99": 11
          }
        },
        {
          "provider": "KT",
          "tag": "kt",
          "tier": null,
          "rates": [
            0.1,
            0.095,
            0.34
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "logs",
          "endpointId": "3e3da00f-bda9-4758-9b95-0743c3b8c727",
          "cacheHitRate": 0.2972132855791565,
          "streamCancellation": false,
          "throughput": {
            "p50": 178,
            "p75": 127,
            "p90": 72,
            "p95": 46,
            "p99": 17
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
          "cacheHitRate": 0.4953237902665473,
          "streamCancellation": true,
          "throughput": {
            "p50": 95,
            "p75": 66,
            "p90": 52,
            "p95": 44,
            "p99": 25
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
          "cacheHitRate": 0.35293249956180195,
          "streamCancellation": true,
          "throughput": {
            "p50": 85,
            "p75": 62,
            "p90": 44.1,
            "p95": 36,
            "p99": 24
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
          "cacheHitRate": 0.4569872117028764,
          "streamCancellation": false,
          "throughput": {
            "p50": 77,
            "p75": 53,
            "p90": 36,
            "p95": 27,
            "p99": 10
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
          "cacheHitRate": 0.3387299405693609,
          "streamCancellation": true,
          "throughput": {
            "p50": 124,
            "p75": 95,
            "p90": 68,
            "p95": 50,
            "p99": 24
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
          "cacheHitRate": 0.39459096196192456,
          "streamCancellation": true,
          "throughput": {
            "p50": 65,
            "p75": 51,
            "p90": 38,
            "p95": 32,
            "p99": 20
          }
        },
        {
          "provider": "Amazon Bedrock",
          "tag": "amazon-bedrock/us-east-2",
          "tier": null,
          "rates": [
            0.14,
            null,
            0.4
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "41c054e1-f5bc-49c0-bab4-913090c281f0",
          "cacheHitRate": 0.0668569834111047,
          "streamCancellation": false,
          "throughput": {
            "p50": 121,
            "p75": 93,
            "p90": 66,
            "p95": 48,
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
          "cacheHitRate": 0.26801513634599766,
          "streamCancellation": true,
          "throughput": {
            "p50": 74,
            "p75": 54,
            "p90": 41,
            "p95": 35,
            "p99": 21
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
          "privacy": "private",
          "endpointId": "5f39227d-1f41-4e5f-858f-5798bfb80e5e",
          "cacheHitRate": 0.13493667725639266,
          "streamCancellation": true,
          "throughput": {
            "p50": 110,
            "p75": 80,
            "p90": 55,
            "p95": 41,
            "p99": 21.91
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
          "cacheHitRate": 0.27267509093679776,
          "streamCancellation": true,
          "throughput": {
            "p50": 58,
            "p75": 44,
            "p90": 32,
            "p95": 26,
            "p99": 19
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
            "p50": 55,
            "p75": 37,
            "p90": 25.4,
            "p95": 21,
            "p99": 13.96
          }
        },
        {
          "provider": "PrimeIntellect",
          "tag": "primeintellect/fp8",
          "tier": null,
          "rates": [
            0.194,
            0.097,
            0.326
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "ea26af86-c836-47ea-a693-ec01e27aa096",
          "cacheHitRate": 0.499466185311463,
          "streamCancellation": false,
          "throughput": {
            "p50": 84,
            "p75": 69,
            "p90": 54,
            "p95": 46,
            "p99": 29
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
          "cacheHitRate": 0.505924654905191,
          "streamCancellation": true,
          "throughput": {
            "p50": 50,
            "p75": 46,
            "p90": 41,
            "p95": 35,
            "p99": 23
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
            "p50": 40,
            "p75": 28,
            "p90": 20,
            "p95": 16,
            "p99": 11
          }
        },
        {
          "provider": "Inferact vLLM",
          "tag": "inferact-vllm/openrouter",
          "tier": null,
          "rates": [
            0.2,
            0.1,
            0.55
          ],
          "status": 0,
          "quantization": "nvfp4",
          "privacy": "private",
          "endpointId": "fdfd3588-eceb-4498-ba3d-cc25d18b8e88",
          "cacheHitRate": 0.35572000646219215,
          "streamCancellation": false,
          "throughput": {
            "p50": 214,
            "p75": 159,
            "p90": 115,
            "p95": 87,
            "p99": 43
          }
        },
        {
          "provider": "Inferact vLLM",
          "tag": "inferact-vllm/nvfp4",
          "tier": null,
          "rates": [
            0.2,
            0.1,
            0.55
          ],
          "status": 0,
          "quantization": "nvfp4",
          "privacy": "private",
          "endpointId": "3c3aede2-98ca-44d7-bd33-bf64a1d63a70",
          "cacheHitRate": 0.3873338193447332,
          "streamCancellation": false,
          "throughput": {
            "p50": 176,
            "p75": 139,
            "p90": 104,
            "p95": 79,
            "p99": 39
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
            "p50": 34,
            "p75": 25,
            "p90": 17.7,
            "p95": 15,
            "p99": 6.77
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
          "cacheHitRate": 0.3049243150789678,
          "streamCancellation": true,
          "throughput": {
            "p50": 235,
            "p75": 166,
            "p90": 120,
            "p95": 90,
            "p99": 33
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
            "p50": 66,
            "p75": 34,
            "p90": 21,
            "p95": 15,
            "p99": 8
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
          "cacheHitRate": 0.12223193655867035,
          "streamCancellation": false,
          "throughput": {
            "p50": 45,
            "p75": 36.75,
            "p90": 24,
            "p95": 18,
            "p99": 11.31
          }
        }
      ]
    },
    {
      "id": "openai/gpt-oss-120b",
      "name": "gpt-oss-120b",
      "rank": 23,
      "volume": "611B",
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
          "cacheHitRate": 0.7720840766140892,
          "streamCancellation": true,
          "throughput": {
            "p50": 68,
            "p75": 56,
            "p90": 48,
            "p95": 44,
            "p99": 38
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
          "cacheHitRate": 0.529023659629844,
          "streamCancellation": true,
          "throughput": {
            "p50": 92,
            "p75": 76,
            "p90": 60,
            "p95": 53,
            "p99": 42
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
          "cacheHitRate": 0.584924606558045,
          "streamCancellation": true,
          "throughput": {
            "p50": 106,
            "p75": 83,
            "p90": 69,
            "p95": 62,
            "p99": 51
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
          "cacheHitRate": 0.8861654189858529,
          "streamCancellation": true,
          "throughput": {
            "p50": 51,
            "p75": 37,
            "p90": 24,
            "p95": 17,
            "p99": 9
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
          "cacheHitRate": 0.5921071515167219,
          "streamCancellation": true,
          "throughput": {
            "p50": 203,
            "p75": 123,
            "p90": 94,
            "p95": 82.55,
            "p99": 63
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
          "cacheHitRate": 0.7534640923238535,
          "streamCancellation": true,
          "throughput": {
            "p50": 45,
            "p75": 41,
            "p90": 37,
            "p95": 33,
            "p99": 30.02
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
          "cacheHitRate": 0.10988017225859069,
          "streamCancellation": false,
          "throughput": {
            "p50": 230,
            "p75": 200,
            "p90": 160,
            "p95": 141,
            "p99": 101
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
          "cacheHitRate": 0.4008638255855659,
          "streamCancellation": true,
          "throughput": {
            "p50": 218,
            "p75": 180.5,
            "p90": 150.8,
            "p95": 128.9,
            "p99": 82.36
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
          "cacheHitRate": 0.4170438981057,
          "streamCancellation": true,
          "throughput": {
            "p50": 199,
            "p75": 175,
            "p90": 150,
            "p95": 131.5,
            "p99": 85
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
          "cacheHitRate": 0.3223273833458359,
          "streamCancellation": true,
          "throughput": {
            "p50": 125,
            "p75": 100,
            "p90": 77,
            "p95": 70.2,
            "p99": 59.04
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
          "cacheHitRate": 0.2827612168976514,
          "streamCancellation": false,
          "throughput": {
            "p50": 140,
            "p75": 110,
            "p90": 81,
            "p95": 63,
            "p99": 37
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
            "p50": 202,
            "p75": 100,
            "p90": 48,
            "p95": 27,
            "p99": 13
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
          "cacheHitRate": 0.7265981261595402,
          "streamCancellation": false,
          "throughput": {
            "p50": 326,
            "p75": 258,
            "p90": 153,
            "p95": 114.5,
            "p99": 65.9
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
            "p50": 305,
            "p75": 214,
            "p90": 147,
            "p95": 108,
            "p99": 64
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
            "p50": 76,
            "p75": 54,
            "p90": 40,
            "p95": 34,
            "p99": 24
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
          "cacheHitRate": 0.45993142341356885,
          "streamCancellation": true,
          "throughput": {
            "p50": 180,
            "p75": 163,
            "p90": 146,
            "p95": 136,
            "p99": 112.58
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
            "p50": 156,
            "p75": 97,
            "p90": 65.4,
            "p95": 52.8,
            "p99": 36.52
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
          "cacheHitRate": 0.12428379748455462,
          "streamCancellation": false,
          "throughput": {
            "p50": 351,
            "p75": 278,
            "p90": 212,
            "p95": 171,
            "p99": 103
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
          "cacheHitRate": 0.6725650503569978,
          "streamCancellation": true,
          "throughput": {
            "p50": 772,
            "p75": 412,
            "p90": 225,
            "p95": 182,
            "p99": 128
          }
        }
      ]
    },
    {
      "id": "z-ai/glm-5.2",
      "name": "GLM 5.2",
      "rank": 24,
      "volume": "595B",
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
          "cacheHitRate": 0.5859336492087159,
          "streamCancellation": true,
          "throughput": {
            "p50": 55,
            "p75": 44,
            "p90": 34,
            "p95": 29.3,
            "p99": 23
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
          "cacheHitRate": 0.47774714788117034,
          "streamCancellation": true,
          "throughput": {
            "p50": 177,
            "p75": 108,
            "p90": 81,
            "p95": 41.2,
            "p99": 13.92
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
          "cacheHitRate": 0.8597466176758051,
          "streamCancellation": true,
          "throughput": {
            "p50": 60,
            "p75": 50,
            "p90": 41,
            "p95": 34,
            "p99": 21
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
          "cacheHitRate": 0.6980269158885233,
          "streamCancellation": true,
          "throughput": {
            "p50": 187,
            "p75": 146,
            "p90": 106.8,
            "p95": 92.45,
            "p99": 41.9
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
          "cacheHitRate": 0.5913396925295834,
          "streamCancellation": true,
          "throughput": {
            "p50": 60.5,
            "p75": 48.25,
            "p90": 37.5,
            "p95": 30.7,
            "p99": 17.97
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
          "cacheHitRate": 0.8628617037408584,
          "streamCancellation": true,
          "throughput": {
            "p50": 46,
            "p75": 32,
            "p90": 24,
            "p95": 21,
            "p99": 14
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
          "cacheHitRate": 0.49297148475526087,
          "streamCancellation": true,
          "throughput": {
            "p50": 66,
            "p75": 49.25,
            "p90": 31,
            "p95": 24,
            "p99": 13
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
          "cacheHitRate": 0.7506497495958779,
          "streamCancellation": true,
          "throughput": {
            "p50": 228,
            "p75": 192,
            "p90": 137,
            "p95": 110,
            "p99": 80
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
          "cacheHitRate": 0.8561923603046183,
          "streamCancellation": false,
          "throughput": {
            "p50": 66,
            "p75": 60,
            "p90": 43,
            "p95": 32,
            "p99": 26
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
          "cacheHitRate": 0.6089315394420874,
          "streamCancellation": true,
          "throughput": {
            "p50": 58.5,
            "p75": 33,
            "p90": 2,
            "p95": 2,
            "p99": 2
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
          "cacheHitRate": 0.3088505945542264,
          "streamCancellation": true,
          "throughput": {
            "p50": 55,
            "p75": 37.75,
            "p90": 27.3,
            "p95": 20.15,
            "p99": 16.03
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
          "cacheHitRate": 0.8200126987182114,
          "streamCancellation": true,
          "throughput": {
            "p50": 59,
            "p75": 44,
            "p90": 32,
            "p95": 27.7,
            "p99": 23.7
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
          "cacheHitRate": 0.9040026384269404,
          "streamCancellation": false,
          "throughput": {
            "p50": 64,
            "p75": 52,
            "p90": 37.8,
            "p95": 31,
            "p99": 26.98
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
          "cacheHitRate": 0.9433333791646837,
          "streamCancellation": false,
          "throughput": {
            "p50": 77,
            "p75": 53,
            "p90": 37,
            "p95": 32,
            "p99": 15.98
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
          "cacheHitRate": 0.6324032927712743,
          "streamCancellation": false,
          "throughput": {
            "p50": 80,
            "p75": 52,
            "p90": 37,
            "p95": 28,
            "p99": 16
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
          "cacheHitRate": 0.5436908073724811,
          "streamCancellation": true,
          "throughput": {
            "p50": 132,
            "p75": 114,
            "p90": 96,
            "p95": 83,
            "p99": 63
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
          "cacheHitRate": 0.700153903067564,
          "streamCancellation": true,
          "throughput": {
            "p50": 154,
            "p75": 92,
            "p90": 10,
            "p95": 7,
            "p99": 6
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
          "cacheHitRate": 0.7658771184480802,
          "streamCancellation": true,
          "throughput": {
            "p50": 88,
            "p75": 68,
            "p90": 46,
            "p95": 37,
            "p99": 26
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
          "cacheHitRate": 0.453153893136786,
          "streamCancellation": true,
          "throughput": {
            "p50": 131,
            "p75": 88,
            "p90": 59,
            "p95": 46,
            "p99": 30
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
          "privacy": "private",
          "endpointId": "e7113236-8b75-417a-add3-b5a5579bcf38",
          "cacheHitRate": 0.7594128691831323,
          "streamCancellation": true,
          "throughput": {
            "p50": 80,
            "p75": 59,
            "p90": 40,
            "p95": 30,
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
          "endpointId": "442ea97f-ad5e-40d5-b9a6-66e9e0417dce",
          "cacheHitRate": 0.8662902065262897,
          "streamCancellation": true,
          "throughput": {
            "p50": 61,
            "p75": 50,
            "p90": 40.5,
            "p95": 35,
            "p99": 21.05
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
          "cacheHitRate": 0.6341628474228949,
          "streamCancellation": true,
          "throughput": {
            "p50": 181,
            "p75": 135,
            "p90": 101,
            "p95": 85,
            "p99": 60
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
          "cacheHitRate": 0.5991158898609353,
          "streamCancellation": true,
          "throughput": {
            "p50": 226,
            "p75": 155,
            "p90": 116,
            "p95": 97,
            "p99": 66.1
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
          "cacheHitRate": 0.6885773524955142,
          "streamCancellation": false,
          "throughput": {
            "p50": 92,
            "p75": 47,
            "p90": 27,
            "p95": 23,
            "p99": 18
          }
        }
      ]
    },
    {
      "id": "moonshotai/kimi-k3",
      "name": "Kimi K3",
      "rank": 25,
      "volume": "594B",
      "endpoints": [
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
          "cacheHitRate": 0.848826740358013,
          "streamCancellation": true,
          "throughput": {
            "p50": 124,
            "p75": 100,
            "p90": 73,
            "p95": 58,
            "p99": 31.4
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
          "cacheHitRate": 0.9087264701623294,
          "streamCancellation": true,
          "throughput": {
            "p50": 120,
            "p75": 91,
            "p90": 55,
            "p95": 32,
            "p99": 19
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
          "cacheHitRate": 0.9252327732657238,
          "streamCancellation": true,
          "throughput": {
            "p50": 117,
            "p75": 90,
            "p90": 61,
            "p95": 40,
            "p99": 20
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
          "cacheHitRate": 0.8118583503579326,
          "streamCancellation": true,
          "throughput": {
            "p50": 80,
            "p75": 70,
            "p90": 57,
            "p95": 44,
            "p99": 24.82
          }
        },
        {
          "provider": "Relace",
          "tag": "relace/fp4",
          "tier": null,
          "rates": [
            0.45,
            0.3,
            3.5
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "d7e7eb39-4ba4-44f2-a447-020dab97a25d",
          "cacheHitRate": 0.8398429744815085,
          "streamCancellation": true,
          "throughput": {
            "p50": 43,
            "p75": 36,
            "p90": 30,
            "p95": 23.25,
            "p99": 14
          }
        },
        {
          "provider": "Makora",
          "tag": "makora/fp4",
          "tier": null,
          "rates": [
            0.8,
            0.3,
            15
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "ef3af8e5-7a36-4eaa-af96-b68ca1dcdb68",
          "cacheHitRate": 0.8557636214745722,
          "streamCancellation": true,
          "throughput": {
            "p50": 78,
            "p75": 58,
            "p90": 45,
            "p95": 36.3,
            "p99": 28.1
          }
        },
        {
          "provider": "InferenceNet",
          "tag": "inference-net/us",
          "tier": null,
          "rates": [
            1.18,
            0.118,
            15.75
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "3795e979-6dc5-4b37-8f21-2cff1eb4b055",
          "cacheHitRate": 0.8884883944720872,
          "streamCancellation": true,
          "throughput": {
            "p50": 94,
            "p75": 71,
            "p90": 50,
            "p95": 35,
            "p99": 17.14
          }
        },
        {
          "provider": "InferenceNet",
          "tag": "inference-net/fp4",
          "tier": null,
          "rates": [
            1.18,
            0.118,
            15.75
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "21fab3d0-2708-427e-b0dd-e37008d23179",
          "cacheHitRate": 0.8664551248310586,
          "streamCancellation": true,
          "throughput": {
            "p50": 95,
            "p75": 74,
            "p90": 53,
            "p95": 37.65,
            "p99": 12.33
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
          "cacheHitRate": 0.8630189930878913,
          "streamCancellation": true,
          "throughput": {
            "p50": 52,
            "p75": 40,
            "p90": 33,
            "p95": 28,
            "p99": 15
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
          "cacheHitRate": 0.07710889701096481,
          "streamCancellation": true,
          "throughput": {
            "p50": 34.5,
            "p75": 28,
            "p90": 20.3,
            "p95": 13,
            "p99": 10.26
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
          "cacheHitRate": 0.9048621713643312,
          "streamCancellation": true,
          "throughput": {
            "p50": 140,
            "p75": 108,
            "p90": 69,
            "p95": 45,
            "p99": 20.3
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
          "cacheHitRate": 0.9082510319434421,
          "streamCancellation": true,
          "throughput": {
            "p50": 133,
            "p75": 99.25,
            "p90": 67.5,
            "p95": 45,
            "p99": 15.45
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
          "cacheHitRate": 0.8047130307005089,
          "streamCancellation": false,
          "throughput": {
            "p50": 87,
            "p75": 65,
            "p90": 48,
            "p95": 39,
            "p99": 25.2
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
          "endpointId": "79318c80-60a5-418a-abbe-2981fc3127e1",
          "cacheHitRate": 0.9122482325348886,
          "streamCancellation": true,
          "throughput": {
            "p50": 92,
            "p75": 76,
            "p90": 63,
            "p95": 56,
            "p99": 37.12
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
          "cacheHitRate": 0.8599460978978599,
          "streamCancellation": true,
          "throughput": {
            "p50": 36,
            "p75": 27,
            "p90": 17.6,
            "p95": 13.8,
            "p99": 7.36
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
          "cacheHitRate": 0.8657814248013793,
          "streamCancellation": true,
          "throughput": {
            "p50": 86,
            "p75": 65,
            "p90": 50,
            "p95": 40,
            "p99": 17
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
          "cacheHitRate": 0.4503427244297927,
          "streamCancellation": false,
          "throughput": {
            "p50": 71,
            "p75": 61,
            "p90": 56,
            "p95": 51.5,
            "p99": 49.7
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
          "cacheHitRate": 0.9287285294936724,
          "streamCancellation": false,
          "throughput": {
            "p50": 121,
            "p75": 96,
            "p90": 74,
            "p95": 64.65,
            "p99": 30.86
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
          "cacheHitRate": 0.49195279799319225,
          "streamCancellation": false,
          "throughput": {
            "p50": 39,
            "p75": 31,
            "p90": 25,
            "p95": 20,
            "p99": 14.73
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
          "cacheHitRate": 0.8586494692238389,
          "streamCancellation": true,
          "throughput": {
            "p50": 77,
            "p75": 58,
            "p90": 36.5,
            "p95": 22.75,
            "p99": 13.05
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
          "cacheHitRate": 0.7477558243779763,
          "streamCancellation": true,
          "throughput": {
            "p50": 53,
            "p75": 39,
            "p90": 24,
            "p95": 17.45,
            "p99": 11.09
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
          "cacheHitRate": 0.8368710508761669,
          "streamCancellation": true,
          "throughput": {
            "p50": 78,
            "p75": 60,
            "p90": 43.7,
            "p95": 38,
            "p99": 29.57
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
          "cacheHitRate": 0.8931195655289038,
          "streamCancellation": true,
          "throughput": {
            "p50": 59,
            "p75": 52,
            "p90": 47,
            "p95": 41,
            "p99": 32.8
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
          "cacheHitRate": 0.8896034597690732,
          "streamCancellation": true,
          "throughput": {
            "p50": 65,
            "p75": 46,
            "p90": 31.1,
            "p95": 27.1,
            "p99": 11.44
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
          "cacheHitRate": 0.7860365985115999,
          "streamCancellation": true,
          "throughput": {
            "p50": 44,
            "p75": 35,
            "p90": 26,
            "p95": 22,
            "p99": 15.56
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
          "cacheHitRate": 0.8671293245688698,
          "streamCancellation": false,
          "throughput": {
            "p50": 91.5,
            "p75": 53.75,
            "p90": 39,
            "p95": 32,
            "p99": 21.75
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
          "cacheHitRate": 0.8144624600007204,
          "streamCancellation": false,
          "throughput": {
            "p50": 53,
            "p75": 46,
            "p90": 38,
            "p95": 34.5,
            "p99": 23.9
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
          "cacheHitRate": 0.05648107461127893,
          "streamCancellation": true,
          "throughput": {
            "p50": 98,
            "p75": 73,
            "p90": 56,
            "p95": 46,
            "p99": 25.38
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
          "cacheHitRate": 0.7286083708648209,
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
          "cacheHitRate": 0.9047680508737127,
          "streamCancellation": true,
          "throughput": {
            "p50": 111,
            "p75": 82,
            "p90": 59,
            "p95": 47,
            "p99": 32
          }
        }
      ]
    },
    {
      "id": "google/gemma-4-26b-a4b-it",
      "name": "Gemma 4 26B A4B",
      "rank": 26,
      "volume": "478B",
      "endpoints": [
        {
          "provider": "Chutes",
          "tag": "chutes/fp4",
          "tier": null,
          "rates": [
            0.032,
            0.00864,
            0.117
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "logs",
          "endpointId": "e8770fd7-efc7-4854-828b-19d94bfb45d9",
          "cacheHitRate": 0.3427149567103078,
          "streamCancellation": true,
          "throughput": {
            "p50": 42,
            "p75": 32,
            "p90": 25,
            "p95": 21,
            "p99": 12.91
          }
        },
        {
          "provider": "Darkbloom",
          "tag": "darkbloom/int4",
          "tier": null,
          "rates": [
            0.032878,
            0.009225,
            0.120553
          ],
          "status": 0,
          "quantization": "int4",
          "privacy": "logs",
          "endpointId": "0e9b72a2-e1eb-45bd-adc5-81f0f31e185f",
          "cacheHitRate": 0.08082524131014103,
          "streamCancellation": false,
          "throughput": {
            "p50": 83,
            "p75": 64,
            "p90": 41,
            "p95": 30,
            "p99": 19
          }
        },
        {
          "provider": "Io Net",
          "tag": "io-net/fp8",
          "tier": null,
          "rates": [
            0.06,
            0.03,
            0.26
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "c8598ff0-05b9-4d36-ac6c-e2e7b848322a",
          "cacheHitRate": 0.1729822097983545,
          "streamCancellation": true,
          "throughput": {
            "p50": 79.5,
            "p75": 62,
            "p90": 51,
            "p95": 44,
            "p99": 31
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
          "cacheHitRate": 0.19362989772464467,
          "streamCancellation": true,
          "throughput": {
            "p50": 151.5,
            "p75": 135.75,
            "p90": 112,
            "p95": 82.05,
            "p99": 56.49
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
            "p50": 63,
            "p75": 49,
            "p90": 38,
            "p95": 33,
            "p99": 21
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
          "cacheHitRate": 0.43269007956947136,
          "streamCancellation": false,
          "throughput": {
            "p50": 117,
            "p75": 95,
            "p90": 77,
            "p95": 67,
            "p99": 48
          }
        },
        {
          "provider": "Makora",
          "tag": "makora",
          "tier": null,
          "rates": [
            0.08,
            0.045,
            0.22
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "a40c0765-b206-48bb-83bd-0be51924144d",
          "cacheHitRate": 0.3424741725234663,
          "streamCancellation": true,
          "throughput": {
            "p50": 190,
            "p75": 130,
            "p90": 96,
            "p95": 84,
            "p99": 65
          }
        },
        {
          "provider": "PrimeIntellect",
          "tag": "primeintellect/bf16",
          "tier": null,
          "rates": [
            0.096,
            0.048,
            0.347
          ],
          "status": 0,
          "quantization": "bf16",
          "privacy": "private",
          "endpointId": "484aa713-3b4b-456a-8586-e666d97114aa",
          "cacheHitRate": 0.0034163278527564083,
          "streamCancellation": false,
          "throughput": {
            "p50": 33,
            "p75": 15,
            "p90": 10,
            "p95": 9,
            "p99": 8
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
          "cacheHitRate": 0.3903391346217216,
          "streamCancellation": true,
          "throughput": {
            "p50": 118,
            "p75": 79,
            "p90": 49,
            "p95": 41,
            "p99": 30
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
          "cacheHitRate": 0.07439164817740045,
          "streamCancellation": true,
          "throughput": {
            "p50": 42,
            "p75": 36,
            "p90": 32,
            "p95": 29,
            "p99": 22.42
          }
        },
        {
          "provider": "Amazon Bedrock",
          "tag": "amazon-bedrock/us-east-2",
          "tier": null,
          "rates": [
            0.13,
            null,
            0.4
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "5d2d5ac5-bf12-4c87-84a2-a3099b575ff1",
          "cacheHitRate": 0.01967650041333135,
          "streamCancellation": false,
          "throughput": {
            "p50": 146,
            "p75": 129,
            "p90": 112,
            "p95": 99,
            "p99": 53.1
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
          "cacheHitRate": 0.2933110592434965,
          "streamCancellation": true,
          "throughput": {
            "p50": 95,
            "p75": 77,
            "p90": 60,
            "p95": 51,
            "p99": 22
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
          "cacheHitRate": 0.27021008799215285,
          "streamCancellation": false,
          "throughput": {
            "p50": 93,
            "p75": 57,
            "p90": 36,
            "p95": 32.4,
            "p99": 24.68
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
          "cacheHitRate": 0.39964857075581284,
          "streamCancellation": false,
          "throughput": {
            "p50": 31,
            "p75": 23,
            "p90": 18,
            "p95": 16,
            "p99": 11
          }
        }
      ]
    },
    {
      "id": "deepseek/deepseek-v4-pro",
      "name": "DeepSeek V4 Pro 0423",
      "rank": 27,
      "volume": "441B",
      "endpoints": [
        {
          "provider": "Relace",
          "tag": "relace/fp4",
          "tier": null,
          "rates": [
            0.57136,
            0.22,
            1.5451
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "2ea81970-3427-4ca6-a707-824832e58904",
          "cacheHitRate": 0.7898696087522337,
          "streamCancellation": true,
          "throughput": {
            "p50": 112,
            "p75": 80,
            "p90": 56,
            "p95": 42,
            "p99": 21
          }
        },
        {
          "provider": "Baidu",
          "tag": "baidu/fp8",
          "tier": null,
          "rates": [
            0.58136,
            0.04816,
            1.16272
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "48f7c1a9-3b0c-4f31-a55b-4650d37e35f3",
          "cacheHitRate": 0.7971669750566078,
          "streamCancellation": true,
          "throughput": {
            "p50": 61,
            "p75": 53,
            "p90": 42,
            "p95": 36,
            "p99": 28
          }
        },
        {
          "provider": "StreamLake",
          "tag": "streamlake/fp8",
          "tier": null,
          "rates": [
            0.599952,
            0.049996,
            1.199904
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "b3598fb1-4093-4373-93ec-4c671abaf943",
          "cacheHitRate": 0.8646198465798806,
          "streamCancellation": true,
          "throughput": {
            "p50": 44,
            "p75": 40,
            "p90": 35,
            "p95": 31,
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
          "cacheHitRate": 0.8767821061763892,
          "streamCancellation": false,
          "throughput": {
            "p50": 44,
            "p75": 35,
            "p90": 30,
            "p95": 27,
            "p99": 22.09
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
          "cacheHitRate": 0.6264454991763305,
          "streamCancellation": true,
          "throughput": {
            "p50": 57,
            "p75": 49,
            "p90": 38.6,
            "p95": 33,
            "p99": 30.36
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
          "cacheHitRate": 0.8192432738012165,
          "streamCancellation": true,
          "throughput": {
            "p50": 67,
            "p75": 50,
            "p90": 37,
            "p95": 31,
            "p99": 19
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
          "cacheHitRate": 0.8614771596229515,
          "streamCancellation": false,
          "throughput": {
            "p50": 39,
            "p75": 35.5,
            "p90": 28,
            "p95": 20,
            "p99": 16.54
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
          "cacheHitRate": 0.8581376239795259,
          "streamCancellation": false,
          "throughput": {
            "p50": 89,
            "p75": 67,
            "p90": 49,
            "p95": 41,
            "p99": 33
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
          "cacheHitRate": 0.8677105728674934,
          "streamCancellation": true,
          "throughput": {
            "p50": 100.5,
            "p75": 68,
            "p90": 49,
            "p95": 41,
            "p99": 29.54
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
          "cacheHitRate": 0.9033475816933698,
          "streamCancellation": true,
          "throughput": {
            "p50": 69,
            "p75": 53,
            "p90": 40,
            "p95": 30,
            "p99": 15
          }
        }
      ]
    },
    {
      "id": "mistralai/mistral-nemo",
      "name": "Mistral Nemo",
      "rank": 28,
      "volume": "398B",
      "endpoints": [
        {
          "provider": "Io Net",
          "tag": "io-net/fp8",
          "tier": null,
          "rates": [
            0.023,
            0.015,
            0.03
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "3a7bd110-77e6-43b7-aa15-c18f1f68feb8",
          "cacheHitRate": 0.3767050936780273,
          "streamCancellation": true,
          "throughput": {
            "p50": 29,
            "p75": 25,
            "p90": 21,
            "p95": 18,
            "p99": 11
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
            "p50": 35,
            "p75": 29.5,
            "p90": 22,
            "p95": 19,
            "p99": 15.6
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
            "p50": 36,
            "p75": 31,
            "p90": 27,
            "p95": 24,
            "p99": 18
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
          "cacheHitRate": 0.654966829186457,
          "streamCancellation": false,
          "throughput": {
            "p50": 58,
            "p75": 42,
            "p90": 29,
            "p95": 22,
            "p99": 7.32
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
          "cacheHitRate": 0.46074596573981896,
          "streamCancellation": true,
          "throughput": {
            "p50": 47,
            "p75": 35,
            "p90": 24,
            "p95": 19,
            "p99": 12
          }
        }
      ]
    },
    {
      "id": "nvidia/nemotron-3.5-lightning:free",
      "name": "Nemotron 3.5 Lightning (free)",
      "rank": 29,
      "volume": "374B",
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
          "cacheHitRate": 0.7985623848328177,
          "streamCancellation": true,
          "throughput": {
            "p50": 111,
            "p75": 81,
            "p90": 53,
            "p95": 38,
            "p99": 16
          }
        }
      ]
    },
    {
      "id": "minimax/minimax-m3",
      "name": "MiniMax M3",
      "rank": 30,
      "volume": "340B",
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
          "cacheHitRate": 0.13840183174307355,
          "streamCancellation": true,
          "throughput": {
            "p50": 31,
            "p75": 29,
            "p90": 27,
            "p95": 26,
            "p99": 25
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
          "cacheHitRate": 0.7984909031550943,
          "streamCancellation": true,
          "throughput": {
            "p50": 137,
            "p75": 93,
            "p90": 67,
            "p95": 55,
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
          "endpointId": "b7674b48-d188-4cd1-96af-e7cf9643d3c8",
          "cacheHitRate": 0.786364576247716,
          "streamCancellation": true,
          "throughput": {
            "p50": 55,
            "p75": 44,
            "p90": 34,
            "p95": 28,
            "p99": 21.98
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
          "cacheHitRate": 0.7903923710014827,
          "streamCancellation": true,
          "throughput": {
            "p50": 87,
            "p75": 61,
            "p90": 42,
            "p95": 35,
            "p99": 21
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
          "cacheHitRate": 0.9919094247774709,
          "streamCancellation": false,
          "throughput": {
            "p50": 35,
            "p75": 29,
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
            0.45,
            0.09,
            1.8
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "03ef79d0-404d-4955-92c8-242957fe371a",
          "cacheHitRate": 0.8587370877836342,
          "streamCancellation": true,
          "throughput": {
            "p50": 86,
            "p75": 68,
            "p90": 54,
            "p95": 48,
            "p99": 42
          }
        }
      ]
    },
    {
      "id": "qwen/qwen3.6-35b-a3b",
      "name": "Qwen3.6 35B A3B",
      "rank": 31,
      "volume": "328B",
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
          "cacheHitRate": 0.1473786514871215,
          "streamCancellation": false,
          "throughput": {
            "p50": 51,
            "p75": 44,
            "p90": 36,
            "p95": 30,
            "p99": 19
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
          "cacheHitRate": 0.1286966265156669,
          "streamCancellation": false,
          "throughput": {
            "p50": 251,
            "p75": 170,
            "p90": 119,
            "p95": 90.7,
            "p99": 61.36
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
          "cacheHitRate": 0.6511658996418475,
          "streamCancellation": false,
          "throughput": {
            "p50": 67,
            "p75": 51,
            "p90": 40,
            "p95": 35,
            "p99": 25.73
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
          "status": -2,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "13884dd2-337d-4b36-a853-606e5eb1049a",
          "cacheHitRate": 0.07918369721884858,
          "streamCancellation": true,
          "throughput": {
            "p50": 169,
            "p75": 140,
            "p90": 95,
            "p95": 68,
            "p99": 38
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
          "cacheHitRate": 0.14321729365986172,
          "streamCancellation": true,
          "throughput": {
            "p50": 61,
            "p75": 44,
            "p90": 35,
            "p95": 30,
            "p99": 23.91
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
          "cacheHitRate": 0.611461081291934,
          "streamCancellation": true,
          "throughput": {
            "p50": 36,
            "p75": 30,
            "p90": 22,
            "p95": 17,
            "p99": 9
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
          "cacheHitRate": 0.9064053090374513,
          "streamCancellation": false,
          "throughput": {
            "p50": 140,
            "p75": 87,
            "p90": 60,
            "p95": 50,
            "p99": 36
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
          "status": -5,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "e7e13863-80ed-4593-8244-13d22d5983b9",
          "cacheHitRate": 0.4953363940708958,
          "streamCancellation": true,
          "throughput": {
            "p50": 37,
            "p75": 29,
            "p90": 22.2,
            "p95": 17.1,
            "p99": 5.08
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
          "status": -5,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "a491b9f8-152a-4bfc-a416-c065ab794417",
          "cacheHitRate": 0.7894037803286947,
          "streamCancellation": false,
          "throughput": {
            "p50": 106,
            "p75": 76.5,
            "p90": 52,
            "p95": 43,
            "p99": 34.2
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
            "p50": 48,
            "p75": 35,
            "p90": 28,
            "p95": 22.75,
            "p99": 15
          }
        }
      ]
    },
    {
      "id": "thinkingmachines/inkling-2-mini",
      "name": "Inkling 2 Mini",
      "rank": 32,
      "volume": "320B",
      "endpoints": [
        {
          "provider": "Chutes",
          "tag": "chutes/fp4",
          "tier": null,
          "rates": [
            0.0241,
            0.0113993,
            0.0965
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "logs",
          "endpointId": "9d9783fc-310e-43aa-a882-4c4455214ca7",
          "cacheHitRate": 0.767287635302255,
          "streamCancellation": true,
          "throughput": {
            "p50": 95.5,
            "p75": 55.25,
            "p90": 31,
            "p95": 24.85,
            "p99": 19.37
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
          "cacheHitRate": 0.25710428441657207,
          "streamCancellation": false,
          "throughput": {
            "p50": 48,
            "p75": 33.5,
            "p90": 22.2,
            "p95": 16.2,
            "p99": 9.84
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
          "cacheHitRate": 0.3721946157497558,
          "streamCancellation": false,
          "throughput": {
            "p50": 139,
            "p75": 110,
            "p90": 85,
            "p95": 73,
            "p99": 52.4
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
          "cacheHitRate": 0.77291271851525,
          "streamCancellation": false,
          "throughput": {
            "p50": 128,
            "p75": 78,
            "p90": 42,
            "p95": 29,
            "p99": 14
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
          "cacheHitRate": 0.7330044295804337,
          "streamCancellation": false,
          "throughput": {
            "p50": 127.5,
            "p75": 98,
            "p90": 74.5,
            "p95": 57.5,
            "p99": 16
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
          "cacheHitRate": 0.8336081868349335,
          "streamCancellation": true,
          "throughput": {
            "p50": 318,
            "p75": 219,
            "p90": 136,
            "p95": 97,
            "p99": 46
          }
        },
        {
          "provider": "Io Net",
          "tag": "io-net/nvfp4",
          "tier": null,
          "rates": [
            0.078,
            0.01235,
            0.2925
          ],
          "status": 0,
          "quantization": "nvfp4",
          "privacy": "private",
          "endpointId": "79706ebb-13e8-4c8e-9a54-8c0d406c0f70",
          "cacheHitRate": 0.8958918070856812,
          "streamCancellation": true,
          "throughput": {
            "p50": 36,
            "p75": 26,
            "p90": 17,
            "p95": 12,
            "p99": 7
          }
        },
        {
          "provider": "Inferact vLLM",
          "tag": "inferact-vllm/openrouter",
          "tier": null,
          "rates": [
            0.15,
            0.015,
            0.5
          ],
          "status": 0,
          "quantization": "nvfp4",
          "privacy": "private",
          "endpointId": "77c18306-0ac8-4f40-97c4-5914263ef617",
          "cacheHitRate": 0.8740303127536286,
          "streamCancellation": false,
          "throughput": {
            "p50": 302,
            "p75": 210,
            "p90": 156,
            "p95": 134.6,
            "p99": 98.32
          }
        },
        {
          "provider": "Inferact vLLM",
          "tag": "inferact-vllm/nvfp4",
          "tier": null,
          "rates": [
            0.15,
            0.015,
            0.5
          ],
          "status": 0,
          "quantization": "nvfp4",
          "privacy": "private",
          "endpointId": "9404df58-eeaf-445a-b2f7-f200e9982338",
          "cacheHitRate": 0.8211851082599352,
          "streamCancellation": false,
          "throughput": {
            "p50": 304,
            "p75": 204.75,
            "p90": 127,
            "p95": 84.1,
            "p99": 68.51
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
          "cacheHitRate": 0.33998116409699525,
          "streamCancellation": false,
          "throughput": {
            "p50": 135,
            "p75": 80,
            "p90": 45,
            "p95": 29.2,
            "p99": 10
          }
        }
      ]
    },
    {
      "id": "deepseek/deepseek-v3.2",
      "name": "DeepSeek V3.2",
      "rank": 33,
      "volume": "311B",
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
          "status": -2,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "b39a588a-b338-43ba-b046-226b9e24afa8",
          "cacheHitRate": 0.5766972580791118,
          "streamCancellation": false,
          "throughput": {
            "p50": 18,
            "p75": 15,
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
          "endpointId": "f270e10b-1d21-4345-9e4e-662ddb5ba441",
          "cacheHitRate": 0.6407495564585176,
          "streamCancellation": true,
          "throughput": {
            "p50": 25,
            "p75": 21,
            "p90": 16,
            "p95": 14,
            "p99": 9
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
          "cacheHitRate": 0.5600603668953176,
          "streamCancellation": true,
          "throughput": {
            "p50": 32,
            "p75": 24,
            "p90": 19,
            "p95": 17,
            "p99": 14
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
          "endpointId": "79268b39-fdd2-49ae-bdfc-ef3af90f0c3c",
          "cacheHitRate": 0.3796499241602294,
          "streamCancellation": true,
          "throughput": {
            "p50": 35,
            "p75": 24,
            "p90": 17,
            "p95": 13,
            "p99": 9
          }
        }
      ]
    },
    {
      "id": "recursive/flint-v1.1:free",
      "name": "Flint 1.1 (free)",
      "rank": 34,
      "volume": "293B",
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
          "cacheHitRate": 0.5828361046249827,
          "streamCancellation": false,
          "throughput": {
            "p50": 23,
            "p75": 19,
            "p90": 15,
            "p95": 12,
            "p99": 8
          }
        }
      ]
    },
    {
      "id": "mistralai/mistral-large-4-0",
      "name": "Mistral Large 4",
      "rank": 35,
      "volume": "162B",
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
          "cacheHitRate": 0.9378400695796727,
          "streamCancellation": false,
          "throughput": {
            "p50": 85.5,
            "p75": 59,
            "p90": 35,
            "p95": 24,
            "p99": 10
          }
        }
      ]
    },
    {
      "id": "nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free",
      "name": "Nemotron 3 Nano Omni (free)",
      "rank": 36,
      "volume": "148B",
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
          "cacheHitRate": 0.7348797762611244,
          "streamCancellation": true,
          "throughput": {
            "p50": 73,
            "p75": 58,
            "p90": 43,
            "p95": 33,
            "p99": 19
          }
        }
      ]
    },
    {
      "id": "openai/gpt-oss-20b",
      "name": "gpt-oss-20b",
      "rank": 37,
      "volume": "117B",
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
          "cacheHitRate": 0.3077300088815211,
          "streamCancellation": false,
          "throughput": {
            "p50": 86,
            "p75": 70,
            "p90": 56,
            "p95": 46,
            "p99": 26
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
          "cacheHitRate": 0.6233799300040052,
          "streamCancellation": true,
          "throughput": {
            "p50": 61,
            "p75": 37,
            "p90": 29,
            "p95": 24,
            "p99": 18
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
          "cacheHitRate": 0.5158550101941681,
          "streamCancellation": true,
          "throughput": {
            "p50": 86,
            "p75": 61,
            "p90": 47,
            "p95": 40,
            "p99": 23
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
          "cacheHitRate": 0.08624909770104812,
          "streamCancellation": true,
          "throughput": {
            "p50": 204,
            "p75": 170,
            "p90": 143,
            "p95": 125,
            "p99": 102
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
          "cacheHitRate": 0.7014174300751638,
          "streamCancellation": true,
          "throughput": {
            "p50": 102,
            "p75": 80,
            "p90": 60,
            "p95": 49,
            "p99": 30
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
          "cacheHitRate": 0.4600722156746619,
          "streamCancellation": true,
          "throughput": {
            "p50": 145,
            "p75": 119,
            "p90": 90,
            "p95": 79.95,
            "p99": 66.56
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
            "p50": 10,
            "p75": 6,
            "p90": 4,
            "p95": 4,
            "p99": 2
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
            "p50": 413.5,
            "p75": 331.75,
            "p90": 251,
            "p95": 218.95,
            "p99": 107.88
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
            "p50": 102,
            "p75": 75,
            "p90": 53,
            "p95": 42,
            "p99": 30
          }
        },
        {
          "provider": "PrimeIntellect",
          "tag": "primeintellect/fp4",
          "tier": null,
          "rates": [
            0.157,
            0.141,
            0.235
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "e51a0e22-c86d-4fce-8344-5989e5d68461",
          "cacheHitRate": 0.7163714716186175,
          "streamCancellation": false,
          "throughput": {
            "p50": 188,
            "p75": 155,
            "p90": 127.8,
            "p95": 114,
            "p99": 97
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
          "cacheHitRate": 0.4662203029491055,
          "streamCancellation": false,
          "throughput": {
            "p50": 552,
            "p75": 343.75,
            "p90": 206,
            "p95": 153.55,
            "p99": 96
          }
        }
      ]
    },
    {
      "id": "inclusionai/ling-3.0-flash",
      "name": "Ling 3.0 Flash",
      "rank": 38,
      "volume": "114B",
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
          "cacheHitRate": 0.3845650418433229,
          "streamCancellation": false,
          "throughput": {
            "p50": 140,
            "p75": 113,
            "p90": 88,
            "p95": 76,
            "p99": 52
          }
        }
      ]
    },
    {
      "id": "nvidia/nemotron-3.5-super-vl",
      "name": "Nemotron 3.5 Super VL",
      "rank": 39,
      "volume": "108B",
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
          "cacheHitRate": 0,
          "streamCancellation": false,
          "throughput": {
            "p50": 13,
            "p75": 10,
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
          "status": -5,
          "quantization": "bf16",
          "privacy": "private",
          "endpointId": "719d0b53-cc58-4aa8-856f-dc7192f78729",
          "cacheHitRate": 0.0026538496211532888,
          "streamCancellation": true,
          "throughput": {
            "p50": 5,
            "p75": 3,
            "p90": 3,
            "p95": 2,
            "p99": 2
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
          "cacheHitRate": 0.8843084056972864,
          "streamCancellation": false,
          "throughput": {
            "p50": 37,
            "p75": 28,
            "p90": 23,
            "p95": 20,
            "p99": 16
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
          "cacheHitRate": 0.8914701423080306,
          "streamCancellation": true,
          "throughput": {
            "p50": 367,
            "p75": 237,
            "p90": 146,
            "p95": 115.2,
            "p99": 72.24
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
          "cacheHitRate": 0.8697410819747119,
          "streamCancellation": false,
          "throughput": {
            "p50": 90,
            "p75": 63,
            "p90": 46,
            "p95": 34,
            "p99": 12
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
          "cacheHitRate": 0.7801714686654267,
          "streamCancellation": true,
          "throughput": {
            "p50": 256,
            "p75": 173,
            "p90": 121,
            "p95": 91.8,
            "p99": 62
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
          "cacheHitRate": 0.7570885324074068,
          "streamCancellation": true,
          "throughput": {
            "p50": 296,
            "p75": 224,
            "p90": 112,
            "p95": 86.3,
            "p99": 58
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
          "cacheHitRate": 0.7890710234717774,
          "streamCancellation": true,
          "throughput": {
            "p50": 306.5,
            "p75": 207,
            "p90": 130,
            "p95": 99,
            "p99": 64.31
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
          "cacheHitRate": 0.7639514385934788,
          "streamCancellation": false,
          "throughput": {
            "p50": 134,
            "p75": 96,
            "p90": 70.5,
            "p95": 59,
            "p99": 37
          }
        }
      ]
    },
    {
      "id": "moonshotai/kimi-k2.6",
      "name": "Kimi K2.6",
      "rank": 40,
      "volume": "85.4B",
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
          "cacheHitRate": 0.6173036528272738,
          "streamCancellation": true,
          "throughput": {
            "p50": 28,
            "p75": 25,
            "p90": 21,
            "p95": 17,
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
          "cacheHitRate": 0.5616411592315207,
          "streamCancellation": true,
          "throughput": {
            "p50": 15,
            "p75": 11,
            "p90": 8.3,
            "p95": 5.3,
            "p99": 1.13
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
          "cacheHitRate": 0.734915194704698,
          "streamCancellation": true,
          "throughput": {
            "p50": 93,
            "p75": 66,
            "p90": 47,
            "p95": 39,
            "p99": 29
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
          "cacheHitRate": 0.6653681294717919,
          "streamCancellation": true,
          "throughput": {
            "p50": 64,
            "p75": 52,
            "p90": 42,
            "p95": 35,
            "p99": 21.38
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
          "cacheHitRate": 0.7776823485379959,
          "streamCancellation": true,
          "throughput": {
            "p50": 18,
            "p75": 14,
            "p90": 12,
            "p95": 11,
            "p99": 9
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
          "cacheHitRate": 0.4391445628353359,
          "streamCancellation": true,
          "throughput": {
            "p50": 115.5,
            "p75": 83,
            "p90": 58,
            "p95": 44.75,
            "p99": 18.85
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
          "cacheHitRate": 0.8670903862766975,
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
          "provider": "Inceptron",
          "tag": "inceptron/int4",
          "tier": null,
          "rates": [
            0.798,
            0.16,
            3.5
          ],
          "status": 0,
          "quantization": "int4",
          "privacy": "private",
          "endpointId": "9bdd7d54-5cfa-4fa8-988b-345ef4b9fd68",
          "cacheHitRate": 0.6878365097745995,
          "streamCancellation": false,
          "throughput": {
            "p50": 90,
            "p75": 68,
            "p90": 51,
            "p95": 38,
            "p99": 23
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
          "cacheHitRate": 0.7560299007997324,
          "streamCancellation": true,
          "throughput": {
            "p50": 32,
            "p75": 27,
            "p90": 22,
            "p95": 18,
            "p99": 13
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
          "cacheHitRate": 0.7000502875523851,
          "streamCancellation": true,
          "throughput": {
            "p50": 14,
            "p75": 11,
            "p90": 9.2,
            "p95": 9,
            "p99": 6.52
          }
        }
      ]
    },
    {
      "id": "nvidia/nemotron-3-ultra-550b-a55b",
      "name": "Nemotron 3 Ultra",
      "rank": 41,
      "volume": "80.2B",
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
          "cacheHitRate": 0.699260858205568,
          "streamCancellation": false,
          "throughput": {
            "p50": 123,
            "p75": 83,
            "p90": 45,
            "p95": 35,
            "p99": 25
          }
        },
        {
          "provider": "Fireworks",
          "tag": "fireworks/spot",
          "tier": null,
          "rates": [
            0.3,
            0.06,
            1.2
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "aa91834c-a945-44ab-84f8-504bdda22b62",
          "cacheHitRate": 0.6342912008024676,
          "streamCancellation": true,
          "throughput": {
            "p50": 204,
            "p75": 168,
            "p90": 111,
            "p95": 103,
            "p99": 55.68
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
          "cacheHitRate": 0,
          "streamCancellation": true,
          "throughput": {
            "p50": 54,
            "p75": 42.75,
            "p90": 10,
            "p95": 7.9,
            "p99": 5.39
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
          "cacheHitRate": 0.24790229226022364,
          "streamCancellation": true,
          "throughput": {
            "p50": 156,
            "p75": 125,
            "p90": 92.8,
            "p95": 82,
            "p99": 54.12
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
          "cacheHitRate": 0.2991331598904039,
          "streamCancellation": true,
          "throughput": {
            "p50": 150.5,
            "p75": 104.75,
            "p90": 84,
            "p95": 75,
            "p99": 54.6
          }
        },
        {
          "provider": "BaseTen",
          "tag": "baseten/fp4",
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
          "cacheHitRate": 0.7306882154194161,
          "streamCancellation": true,
          "throughput": {
            "p50": 173,
            "p75": 150,
            "p90": 133,
            "p95": 123.25,
            "p99": 101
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
          "cacheHitRate": 0.9194940875011173,
          "streamCancellation": true,
          "throughput": {
            "p50": 69,
            "p75": 23,
            "p90": 12,
            "p95": 9,
            "p99": 5
          }
        }
      ]
    },
    {
      "id": "qwen/qwen3.5-9b",
      "name": "Qwen3.5-9B",
      "rank": 42,
      "volume": "73.3B",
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
          "cacheHitRate": 0.5372949326714738,
          "streamCancellation": false,
          "throughput": {
            "p50": 368,
            "p75": 273,
            "p90": 101.4,
            "p95": 35,
            "p99": 26
          }
        },
        {
          "provider": "PrimeIntellect",
          "tag": "primeintellect/bf16",
          "tier": null,
          "rates": [
            0.071,
            0.064,
            0.104
          ],
          "status": 0,
          "quantization": "bf16",
          "privacy": "private",
          "endpointId": "8c3fbe50-de8a-43eb-a1f0-3621a4202f03",
          "cacheHitRate": 0.4460775700646554,
          "streamCancellation": false,
          "throughput": {
            "p50": 190.5,
            "p75": 119,
            "p90": 83,
            "p95": 63,
            "p99": 30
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
          "cacheHitRate": 0.7627550979410415,
          "streamCancellation": false,
          "throughput": {
            "p50": 81,
            "p75": 61,
            "p90": 47.6,
            "p95": 38.2,
            "p99": 24.72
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
          "streamCancellation": true,
          "throughput": {
            "p50": 38,
            "p75": 27,
            "p90": 15,
            "p95": 11,
            "p99": 5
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
            "p50": 24,
            "p75": 15,
            "p90": 9,
            "p95": 8,
            "p99": 4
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
            "p50": 48,
            "p75": 36,
            "p90": 29.1,
            "p95": 25,
            "p99": 14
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
          "cacheHitRate": 0.3043911717011605,
          "streamCancellation": true,
          "throughput": {
            "p50": 123,
            "p75": 99,
            "p90": 71,
            "p95": 54,
            "p99": 36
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
            "p50": 41,
            "p75": 35,
            "p90": 31,
            "p95": 30,
            "p99": 26.48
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
          "cacheHitRate": 0.02912809996293678,
          "streamCancellation": false,
          "throughput": {
            "p50": 137,
            "p75": 109.5,
            "p90": 82.8,
            "p95": 70.9,
            "p99": 44.7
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
          "cacheHitRate": 0.31909234841705414,
          "streamCancellation": true,
          "throughput": {
            "p50": 130,
            "p75": 100,
            "p90": 82.2,
            "p95": 73.6,
            "p99": 41.72
          }
        }
      ]
    },
    {
      "id": "stepfun/step-5",
      "name": "Step 5",
      "rank": 43,
      "volume": "59.6B",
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
          "cacheHitRate": 0.9776971292539606,
          "streamCancellation": true,
          "throughput": {
            "p50": 170,
            "p75": 148.75,
            "p90": 124.3,
            "p95": 106.55,
            "p99": 87.13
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
          "cacheHitRate": 0.8421233979603124,
          "streamCancellation": true,
          "throughput": {
            "p50": 77,
            "p75": 53,
            "p90": 36.8,
            "p95": 28.45,
            "p99": 21.29
          }
        }
      ]
    },
    {
      "id": "meta/muse-spark-open",
      "name": "Muse Spark Open",
      "rank": 44,
      "volume": "57.1B",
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
          "cacheHitRate": 0.8711991484428052,
          "streamCancellation": true,
          "throughput": {
            "p50": 108,
            "p75": 74,
            "p90": 46,
            "p95": 27.05,
            "p99": 5.61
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
          "cacheHitRate": 0.8512502481202963,
          "streamCancellation": true,
          "throughput": {
            "p50": 55,
            "p75": 40,
            "p90": 23.5,
            "p95": 12,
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
          "cacheHitRate": 0.23681890168214698,
          "streamCancellation": false,
          "throughput": {
            "p50": 89,
            "p75": 44,
            "p90": 24,
            "p95": 15,
            "p99": 8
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
          "cacheHitRate": 0.5610040675100341,
          "streamCancellation": true,
          "throughput": {
            "p50": 173,
            "p75": 133.5,
            "p90": 113,
            "p95": 104.1,
            "p99": 92.88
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
          "cacheHitRate": 0.6963689450397378,
          "streamCancellation": true,
          "throughput": {
            "p50": 225,
            "p75": 178,
            "p90": 132.6,
            "p95": 106.8,
            "p99": 86.32
          }
        }
      ]
    },
    {
      "id": "inclusionai/ling-3.1-flash",
      "name": "Ling 3.1 Flash",
      "rank": 45,
      "volume": "46.8B",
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
          "endpointId": "51effe82-cb2a-45b4-9955-4321e6b0e37e",
          "cacheHitRate": 0.6780536739522719,
          "streamCancellation": false,
          "throughput": {
            "p50": 74.5,
            "p75": 56,
            "p90": 41,
            "p95": 36,
            "p99": 25
          }
        }
      ]
    },
    {
      "id": "moonshotai/kimi-k2.7-code",
      "name": "Kimi K2.7 Code",
      "rank": 46,
      "volume": "46.3B",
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
          "cacheHitRate": 0.7744286492527758,
          "streamCancellation": true,
          "throughput": {
            "p50": 67,
            "p75": 41,
            "p90": 22,
            "p95": 18,
            "p99": 13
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
          "cacheHitRate": 0.7181305637468745,
          "streamCancellation": false,
          "throughput": {
            "p50": 50,
            "p75": 35,
            "p90": 24,
            "p95": 17,
            "p99": 7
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
          "cacheHitRate": 0.9232524387354581,
          "streamCancellation": false,
          "throughput": {
            "p50": 21,
            "p75": 14.75,
            "p90": 10,
            "p95": 9.55,
            "p99": 8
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
          "cacheHitRate": 0.8826485109921521,
          "streamCancellation": false,
          "throughput": {
            "p50": 66,
            "p75": 54,
            "p90": 47,
            "p95": 43,
            "p99": 29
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
          "cacheHitRate": 0.9571086702202656,
          "streamCancellation": true,
          "throughput": {
            "p50": 76,
            "p75": 38,
            "p90": 30,
            "p95": 23.15,
            "p99": 17.23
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
          "cacheHitRate": 0.4663758225744278,
          "streamCancellation": true,
          "throughput": {
            "p50": 111,
            "p75": 52,
            "p90": 29,
            "p95": 22,
            "p99": 14
          }
        }
      ]
    },
    {
      "id": "nvidia/nemotron-3.5-lightning",
      "name": "Nemotron 3.5 Lightning",
      "rank": 47,
      "volume": "46B",
      "endpoints": [
        {
          "provider": "Darkbloom",
          "tag": "darkbloom/int4",
          "tier": null,
          "rates": [
            0.02,
            0.01,
            0.096
          ],
          "status": 0,
          "quantization": "int4",
          "privacy": "logs",
          "endpointId": "d3d4388f-dcdf-4fae-aa97-f02d735f6c5d",
          "cacheHitRate": 0.08100998780367208,
          "streamCancellation": false,
          "throughput": {
            "p50": 75,
            "p75": 61,
            "p90": 50,
            "p95": 40,
            "p99": 21
          }
        },
        {
          "provider": "Fireworks",
          "tag": "fireworks/spot",
          "tier": null,
          "rates": [
            0.025,
            0.005,
            0.1
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "314881dc-2355-44f5-ba32-cd891132708c",
          "cacheHitRate": 0.3088700457637934,
          "streamCancellation": true,
          "throughput": {
            "p50": 177,
            "p75": 115.5,
            "p90": 53.3,
            "p95": 35.15,
            "p99": 25
          }
        },
        {
          "provider": "ModelRun",
          "tag": "modelrun/fp4",
          "tier": null,
          "rates": [
            0.03,
            0.006,
            0.15
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "123561a9-0344-4d5b-bc4c-01956fa0b8bd",
          "cacheHitRate": 0.8931924319455837,
          "streamCancellation": true,
          "throughput": {
            "p50": 557,
            "p75": 260,
            "p90": 197.2,
            "p95": 160,
            "p99": 101.22
          }
        },
        {
          "provider": "CoreWeave",
          "tag": "coreweave/bf16",
          "tier": null,
          "rates": [
            0.05,
            0.01,
            0.16
          ],
          "status": 0,
          "quantization": "bf16",
          "privacy": "private",
          "endpointId": "97653104-c300-4849-83c4-0a2ad548447b",
          "cacheHitRate": 0.8886127551518649,
          "streamCancellation": true,
          "throughput": {
            "p50": 227.5,
            "p75": 173.25,
            "p90": 153,
            "p95": 138,
            "p99": 108.25
          }
        },
        {
          "provider": "Fireworks",
          "tag": "fireworks",
          "tier": null,
          "rates": [
            0.05,
            0.01,
            0.2
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "c74a01c1-8589-4809-9cd3-e1019b5b1723",
          "cacheHitRate": 0.3376861216405953,
          "streamCancellation": true,
          "throughput": {
            "p50": 188,
            "p75": 145,
            "p90": 85,
            "p95": 57.5,
            "p99": 35.3
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/fp4",
          "tier": null,
          "rates": [
            0.06,
            0.03,
            0.16
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "9675f992-cf53-4946-a49b-e4f5a3e82584",
          "cacheHitRate": 0.8898335375846806,
          "streamCancellation": true,
          "throughput": {
            "p50": 133,
            "p75": 106,
            "p90": 84,
            "p95": 72,
            "p99": 55
          }
        }
      ]
    },
    {
      "id": "deepseek/deepseek-chat-v3.1",
      "name": "DeepSeek V3.1",
      "rank": 48,
      "volume": "42B",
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
          "cacheHitRate": 0.4667754277626409,
          "streamCancellation": true,
          "throughput": {
            "p50": 23,
            "p75": 18,
            "p90": 13,
            "p95": 11,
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
          "cacheHitRate": 0.4648866592288911,
          "streamCancellation": false,
          "throughput": {
            "p50": 25,
            "p75": 22,
            "p90": 20,
            "p95": 18,
            "p99": 15.24
          }
        }
      ]
    },
    {
      "id": "liquid/lfm-3-1.7b:free",
      "name": "LFM3-1.7B (free)",
      "rank": 49,
      "volume": "40.7B",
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
          "cacheHitRate": 0.39410929964284785,
          "streamCancellation": true,
          "throughput": {
            "p50": 195,
            "p75": 139,
            "p90": 86,
            "p95": 59,
            "p99": 25.64
          }
        }
      ]
    },
    {
      "id": "reflection/beam-1.0-501b-a23b",
      "name": "Beam 1.0 501B A23B",
      "rank": 50,
      "volume": "40.6B",
      "endpoints": [
        {
          "provider": "Reflection",
          "tag": "reflection",
          "tier": null,
          "rates": [
            0.125,
            0.015,
            0.4
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "4ab7217f-7ced-45f3-a757-07e8432beb92",
          "cacheHitRate": 0.16149331160027897,
          "streamCancellation": false,
          "throughput": {
            "p50": 148,
            "p75": 107,
            "p90": 99,
            "p95": 81.8,
            "p99": 67.12
          }
        },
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
          "cacheHitRate": 0.9409436955349034,
          "streamCancellation": false,
          "throughput": {
            "p50": 231,
            "p75": 171,
            "p90": 122,
            "p95": 102,
            "p99": 74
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
          "cacheHitRate": 0.8377830772123994,
          "streamCancellation": true,
          "throughput": {
            "p50": 232.5,
            "p75": 153.75,
            "p90": 82.8,
            "p95": 64.75,
            "p99": 56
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
          "cacheHitRate": 0.41437528045675565,
          "streamCancellation": true,
          "throughput": {
            "p50": 117,
            "p75": 73,
            "p90": 54.5,
            "p95": 45.25,
            "p99": 8.25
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
          "cacheHitRate": 0.3482702244710431,
          "streamCancellation": true,
          "throughput": {
            "p50": 446,
            "p75": 346,
            "p90": 258.1,
            "p95": 198.55,
            "p99": 115.91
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
          "cacheHitRate": 0.8764611696280974,
          "streamCancellation": true,
          "throughput": {
            "p50": 240,
            "p75": 190,
            "p90": 152,
            "p95": 134,
            "p99": 99
          }
        }
      ]
    }
  ],
  "refreshedAt": "2026-12-16T02:01:08.116Z"
};
