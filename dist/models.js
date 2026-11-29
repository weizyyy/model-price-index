window.OPEN_MODEL_DATA = {
  "weekThrough": "2026-11-28",
  "pricingDate": "2026-11-29",
  "models": [
    {
      "id": "deepseek/deepseek-v4.1-flash-1017",
      "name": "DeepSeek V4.1 Flash 1017",
      "rank": 1,
      "volume": "90.6T",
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
          "endpointId": "913e3d9a-dc7e-4e84-b892-35169efa3de3",
          "cacheHitRate": 0.9559852445412744,
          "streamCancellation": true,
          "throughput": {
            "p50": 186,
            "p75": 133,
            "p90": 91,
            "p95": 65,
            "p99": 29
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
          "endpointId": "8f31c510-c6ab-4ce3-9c0d-162d2d78fe02",
          "cacheHitRate": 0.9281941339016209,
          "streamCancellation": true,
          "throughput": {
            "p50": 112,
            "p75": 75,
            "p90": 55,
            "p95": 45,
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
          "endpointId": "a79e9269-183e-4bf8-8d54-6f667d8be0b0",
          "cacheHitRate": 0.9369389818162619,
          "streamCancellation": true,
          "throughput": {
            "p50": 116,
            "p75": 77,
            "p90": 55,
            "p95": 45,
            "p99": 29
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
          "cacheHitRate": 0.8369071997734021,
          "streamCancellation": true,
          "throughput": {
            "p50": 210,
            "p75": 155,
            "p90": 103,
            "p95": 74,
            "p99": 28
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
          "cacheHitRate": 0.8492130751037872,
          "streamCancellation": false,
          "throughput": {
            "p50": 82,
            "p75": 54,
            "p90": 33,
            "p95": 24,
            "p99": 11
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
          "endpointId": "4cec88c1-b7f3-43fc-890a-76e6decc17d4",
          "cacheHitRate": 0.9441881168333508,
          "streamCancellation": true,
          "throughput": {
            "p50": 165,
            "p75": 101,
            "p90": 40,
            "p95": 29,
            "p99": 18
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
          "endpointId": "e9ec4131-d517-4d00-8e5f-6232001de29e",
          "cacheHitRate": 0.8693224244818198,
          "streamCancellation": false,
          "throughput": {
            "p50": 140,
            "p75": 98,
            "p90": 60,
            "p95": 46,
            "p99": 26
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
          "cacheHitRate": 0.9353974339093489,
          "streamCancellation": true,
          "throughput": {
            "p50": 214,
            "p75": 145,
            "p90": 101,
            "p95": 72,
            "p99": 30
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
          "cacheHitRate": 0.9521940597092253,
          "streamCancellation": false,
          "throughput": {
            "p50": 87,
            "p75": 65,
            "p90": 55,
            "p95": 48,
            "p99": 35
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
          "cacheHitRate": 0.9398686501455047,
          "streamCancellation": true,
          "throughput": {
            "p50": 123,
            "p75": 99,
            "p90": 78,
            "p95": 66,
            "p99": 43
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
          "cacheHitRate": 0.9505154944460119,
          "streamCancellation": true,
          "throughput": {
            "p50": 217,
            "p75": 150,
            "p90": 107,
            "p95": 92,
            "p99": 57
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
          "endpointId": "04b524a4-a552-4160-9294-5f0b6afac29c",
          "cacheHitRate": 0.9815331947157407,
          "streamCancellation": false,
          "throughput": {
            "p50": 99,
            "p75": 86,
            "p90": 67,
            "p95": 57,
            "p99": 41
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
          "endpointId": "db9c5571-00d1-4cb9-a8b1-4c99f6e3de87",
          "cacheHitRate": 0.9609840386123898,
          "streamCancellation": true,
          "throughput": {
            "p50": 105,
            "p75": 70,
            "p90": 46,
            "p95": 34,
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
          "endpointId": "fab84a92-0dba-4e03-a334-79d7c9c233c6",
          "cacheHitRate": 0.9724005470175653,
          "streamCancellation": true,
          "throughput": {
            "p50": 70,
            "p75": 43,
            "p90": 27,
            "p95": 19,
            "p99": 10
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
          "endpointId": "a74ca7c9-69a5-461d-ad10-93e3c04267b9",
          "cacheHitRate": 0.9053336518995125,
          "streamCancellation": true,
          "throughput": {
            "p50": 131,
            "p75": 105,
            "p90": 85,
            "p95": 72,
            "p99": 43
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
          "endpointId": "4231aea9-73af-4a2f-bd14-660b1d8b13b2",
          "cacheHitRate": 0.9320404987258949,
          "streamCancellation": true,
          "throughput": {
            "p50": 138,
            "p75": 100,
            "p90": 74,
            "p95": 62,
            "p99": 36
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
          "endpointId": "c26e4e2a-a739-4930-b69e-c454c9d4ae21",
          "cacheHitRate": 0.9749504909029003,
          "streamCancellation": true,
          "throughput": {
            "p50": 112,
            "p75": 69,
            "p90": 41,
            "p95": 30,
            "p99": 17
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
          "cacheHitRate": 0.8973315050167039,
          "streamCancellation": true,
          "throughput": {
            "p50": 118,
            "p75": 88,
            "p90": 61,
            "p95": 46,
            "p99": 24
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
          "cacheHitRate": 0.9659543289353179,
          "streamCancellation": true,
          "throughput": {
            "p50": 55,
            "p75": 30,
            "p90": 18,
            "p95": 14,
            "p99": 8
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
          "cacheHitRate": 0.9303361072164639,
          "streamCancellation": true,
          "throughput": {
            "p50": 131,
            "p75": 88,
            "p90": 68,
            "p95": 59,
            "p99": 40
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
          "endpointId": "5aeb824f-5c97-4fc2-8a13-d1ccb8efefa1",
          "cacheHitRate": 0.9442286464090538,
          "streamCancellation": false,
          "throughput": {
            "p50": 98.5,
            "p75": 59,
            "p90": 35,
            "p95": 23,
            "p99": 11.61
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
          "cacheHitRate": 0.955821101500511,
          "streamCancellation": true,
          "throughput": {
            "p50": 138,
            "p75": 111,
            "p90": 83,
            "p95": 66,
            "p99": 36.91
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
          "cacheHitRate": 0.9350850543658185,
          "streamCancellation": false,
          "throughput": {
            "p50": 110,
            "p75": 82,
            "p90": 56,
            "p95": 42,
            "p99": 21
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
          "cacheHitRate": 0.9413509507563378,
          "streamCancellation": true,
          "throughput": {
            "p50": 150,
            "p75": 101,
            "p90": 69,
            "p95": 54,
            "p99": 35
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
          "cacheHitRate": 0.41262956435721937,
          "streamCancellation": true,
          "throughput": {
            "p50": 131,
            "p75": 105,
            "p90": 81,
            "p95": 68,
            "p99": 47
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
          "cacheHitRate": 0.9138836783528316,
          "streamCancellation": true,
          "throughput": {
            "p50": 123,
            "p75": 101,
            "p90": 69,
            "p95": 55,
            "p99": 31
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
          "cacheHitRate": 0.9055765685585764,
          "streamCancellation": false,
          "throughput": {
            "p50": 33,
            "p75": 24,
            "p90": 20,
            "p95": 18,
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
          "endpointId": "60635952-47c7-4106-b40c-2b08c4c92dfd",
          "cacheHitRate": 0.9829089551026736,
          "streamCancellation": true,
          "throughput": {
            "p50": 164,
            "p75": 118,
            "p90": 75,
            "p95": 58,
            "p99": 36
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
          "cacheHitRate": 0.9123653350485114,
          "streamCancellation": true,
          "throughput": {
            "p50": 166,
            "p75": 112,
            "p90": 78,
            "p95": 60,
            "p99": 32.14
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
          "cacheHitRate": 0.9470599090041373,
          "streamCancellation": true,
          "throughput": {
            "p50": 163,
            "p75": 110,
            "p90": 86,
            "p95": 71,
            "p99": 31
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
          "endpointId": "a2e0601b-7262-49a7-b60b-3f2a4eb336ab",
          "cacheHitRate": 0.9385237847382504,
          "streamCancellation": false,
          "throughput": {
            "p50": 273,
            "p75": 191,
            "p90": 126,
            "p95": 101,
            "p99": 56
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
          "cacheHitRate": 0.95333546954789,
          "streamCancellation": false,
          "throughput": {
            "p50": 116,
            "p75": 87,
            "p90": 65,
            "p95": 54,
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
          "endpointId": "79433609-9bff-4ceb-b5c4-59b9884749ca",
          "cacheHitRate": 0.9410185247728717,
          "streamCancellation": true,
          "throughput": {
            "p50": 192,
            "p75": 136,
            "p90": 89,
            "p95": 72,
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
          "endpointId": "2b9b6bb4-dec5-474f-bfc9-7ade62a8f0a4",
          "cacheHitRate": 0.946294755305198,
          "streamCancellation": false,
          "throughput": {
            "p50": 179,
            "p75": 107,
            "p90": 55,
            "p95": 36,
            "p99": 21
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
          "cacheHitRate": 0.9579633396312373,
          "streamCancellation": true,
          "throughput": {
            "p50": 196,
            "p75": 121,
            "p90": 73,
            "p95": 60,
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
          "cacheHitRate": 0.9277276334910827,
          "streamCancellation": true,
          "throughput": {
            "p50": 197,
            "p75": 133,
            "p90": 92,
            "p95": 71,
            "p99": 29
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
          "cacheHitRate": 0.41830047533702175,
          "streamCancellation": true,
          "throughput": {
            "p50": 72,
            "p75": 45,
            "p90": 28,
            "p95": 20,
            "p99": 6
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
          "cacheHitRate": 0.9008025473252396,
          "streamCancellation": false,
          "throughput": {
            "p50": 119,
            "p75": 84,
            "p90": 62,
            "p95": 47,
            "p99": 29.4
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
          "cacheHitRate": 0.9263351110792564,
          "streamCancellation": true,
          "throughput": {
            "p50": 163,
            "p75": 119,
            "p90": 87,
            "p95": 68,
            "p99": 36.24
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
          "cacheHitRate": 0.9317902808156229,
          "streamCancellation": false,
          "throughput": {
            "p50": 161,
            "p75": 128,
            "p90": 103,
            "p95": 91,
            "p99": 71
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
          "cacheHitRate": 0.9363870832768528,
          "streamCancellation": false,
          "throughput": {
            "p50": 122,
            "p75": 98,
            "p90": 73,
            "p95": 63,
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
          "endpointId": "c4dbf623-9590-4e94-8979-ea518f81acd6",
          "cacheHitRate": 0.930245817987682,
          "streamCancellation": true,
          "throughput": {
            "p50": 259,
            "p75": 219,
            "p90": 148,
            "p95": 115,
            "p99": 80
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
          "cacheHitRate": 0.711026542917588,
          "streamCancellation": true,
          "throughput": {
            "p50": 40,
            "p75": 26,
            "p90": 16,
            "p95": 12,
            "p99": 7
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
          "cacheHitRate": 0.9534838810545342,
          "streamCancellation": true,
          "throughput": {
            "p50": 138.5,
            "p75": 101,
            "p90": 68,
            "p95": 54,
            "p99": 36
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
          "cacheHitRate": 0.9568403085305207,
          "streamCancellation": false,
          "throughput": {
            "p50": 191,
            "p75": 110,
            "p90": 54,
            "p95": 35,
            "p99": 16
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
          "endpointId": "92b83e0c-2db1-40d0-b69a-b36b555c8592",
          "cacheHitRate": 0.8974315178161788,
          "streamCancellation": true,
          "throughput": {
            "p50": 188,
            "p75": 125,
            "p90": 91,
            "p95": 71,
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
          "endpointId": "34cd16bf-a525-40b2-beeb-5f1809202c06",
          "cacheHitRate": 0.944752376653556,
          "streamCancellation": true,
          "throughput": {
            "p50": 205,
            "p75": 149,
            "p90": 99,
            "p95": 71,
            "p99": 30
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
          "cacheHitRate": 0.9104614510025938,
          "streamCancellation": true,
          "throughput": {
            "p50": 153.5,
            "p75": 100,
            "p90": 61,
            "p95": 46,
            "p99": 25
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
          "cacheHitRate": 0.953198855359045,
          "streamCancellation": true,
          "throughput": {
            "p50": 146,
            "p75": 116,
            "p90": 87,
            "p95": 70,
            "p99": 44.96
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
          "cacheHitRate": 0.8291479418733281,
          "streamCancellation": true,
          "throughput": {
            "p50": 105,
            "p75": 71,
            "p90": 44,
            "p95": 32,
            "p99": 19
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
          "cacheHitRate": 0.9393203435165358,
          "streamCancellation": true,
          "throughput": {
            "p50": 190,
            "p75": 114,
            "p90": 70,
            "p95": 55,
            "p99": 37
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
          "cacheHitRate": 0.8688780443293918,
          "streamCancellation": true,
          "throughput": {
            "p50": 146,
            "p75": 94,
            "p90": 59.8,
            "p95": 50,
            "p99": 35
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
          "cacheHitRate": 0.853661327667088,
          "streamCancellation": true,
          "throughput": {
            "p50": 273,
            "p75": 135,
            "p90": 66,
            "p95": 43,
            "p99": 22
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
          "cacheHitRate": 0.8294051824096189,
          "streamCancellation": true,
          "throughput": {
            "p50": 294,
            "p75": 229,
            "p90": 172,
            "p95": 136,
            "p99": 74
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
          "cacheHitRate": 0.8842817124805933,
          "streamCancellation": true,
          "throughput": {
            "p50": 731,
            "p75": 492.75,
            "p90": 300,
            "p95": 213,
            "p99": 114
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
          "endpointId": "2f8f2f15-11ce-434c-8eb4-71a04592aedc",
          "cacheHitRate": 0.9446425296864581,
          "streamCancellation": true,
          "throughput": {
            "p50": 541,
            "p75": 308,
            "p90": 175.1,
            "p95": 127,
            "p99": 74
          }
        }
      ]
    },
    {
      "id": "tencent/hy4-flash",
      "name": "Hy4 flash",
      "rank": 2,
      "volume": "30.8T",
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
          "endpointId": "4c4fe13b-7088-4ba9-b038-4c7b9c2ced07",
          "cacheHitRate": 0.9546196236987967,
          "streamCancellation": false,
          "throughput": {
            "p50": 64,
            "p75": 34,
            "p90": 20,
            "p95": 15,
            "p99": 8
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
          "cacheHitRate": 0.7153981221860732,
          "streamCancellation": true,
          "throughput": {
            "p50": 192,
            "p75": 168,
            "p90": 141,
            "p95": 121.55,
            "p99": 76.91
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
          "cacheHitRate": 0.9398084407470471,
          "streamCancellation": true,
          "throughput": {
            "p50": 80,
            "p75": 53,
            "p90": 34,
            "p95": 26,
            "p99": 11
          }
        }
      ]
    },
    {
      "id": "deepseek/deepseek-v4.1-flash",
      "name": "DeepSeek V4.1 Flash",
      "rank": 3,
      "volume": "13.8T",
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
          "endpointId": "6cadd6c2-cfae-47ac-8997-c79825bd9047",
          "cacheHitRate": 0.8912400615402374,
          "streamCancellation": true,
          "throughput": {
            "p50": 102,
            "p75": 65,
            "p90": 45,
            "p95": 37,
            "p99": 26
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
          "endpointId": "e60ec254-043a-4595-845a-8ffaa1de3d9a",
          "cacheHitRate": 0.9037992614345142,
          "streamCancellation": true,
          "throughput": {
            "p50": 213,
            "p75": 159,
            "p90": 116,
            "p95": 92,
            "p99": 50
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
          "endpointId": "014281e2-a692-4f9a-9ee5-9ba5d6a0d53f",
          "cacheHitRate": 0.9020954340471996,
          "streamCancellation": true,
          "throughput": {
            "p50": 177,
            "p75": 130,
            "p90": 72,
            "p95": 47,
            "p99": 21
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
          "endpointId": "48c67b50-c4c5-485a-9fea-14a9b3a4dd5a",
          "cacheHitRate": 0.8398611861805265,
          "streamCancellation": true,
          "throughput": {
            "p50": 98,
            "p75": 61,
            "p90": 39,
            "p95": 31.15,
            "p99": 18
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
          "cacheHitRate": 0.9137494239060746,
          "streamCancellation": true,
          "throughput": {
            "p50": 158.5,
            "p75": 119,
            "p90": 100,
            "p95": 88,
            "p99": 65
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
          "cacheHitRate": 0.8937331859843655,
          "streamCancellation": true,
          "throughput": {
            "p50": 187,
            "p75": 146,
            "p90": 105,
            "p95": 88,
            "p99": 59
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
          "cacheHitRate": 0.9583101711059707,
          "streamCancellation": true,
          "throughput": {
            "p50": 103,
            "p75": 78.75,
            "p90": 58,
            "p95": 46,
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
          "endpointId": "797ea984-bdf0-4c1d-b89a-1175bcc01896",
          "cacheHitRate": 0.9841895029390251,
          "streamCancellation": false,
          "throughput": {
            "p50": 196,
            "p75": 134,
            "p90": 77,
            "p95": 49,
            "p99": 35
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
          "cacheHitRate": 0.9158398969276736,
          "streamCancellation": true,
          "throughput": {
            "p50": 139,
            "p75": 99,
            "p90": 71,
            "p95": 56,
            "p99": 35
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
          "cacheHitRate": 0.8081030147501023,
          "streamCancellation": true,
          "throughput": {
            "p50": 127,
            "p75": 97,
            "p90": 74,
            "p95": 61,
            "p99": 32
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
          "cacheHitRate": 0.8435258034244897,
          "streamCancellation": true,
          "throughput": {
            "p50": 251,
            "p75": 167,
            "p90": 113,
            "p95": 92,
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
          "cacheHitRate": 0.8759330348212401,
          "streamCancellation": true,
          "throughput": {
            "p50": 120,
            "p75": 86,
            "p90": 64,
            "p95": 53,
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
          "endpointId": "9d3384b1-4e9b-41f7-965d-a3055890b5c6",
          "cacheHitRate": 0.8312030081467187,
          "streamCancellation": true,
          "throughput": {
            "p50": 76,
            "p75": 67,
            "p90": 50,
            "p95": 41.8,
            "p99": 22.16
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
          "cacheHitRate": 0.856368011419301,
          "streamCancellation": true,
          "throughput": {
            "p50": 142,
            "p75": 108,
            "p90": 75,
            "p95": 60,
            "p99": 39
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
          "cacheHitRate": 0.49700048317059137,
          "streamCancellation": true,
          "throughput": {
            "p50": 94,
            "p75": 85,
            "p90": 64,
            "p95": 52,
            "p99": 32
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
          "cacheHitRate": 0.9286417555797499,
          "streamCancellation": false,
          "throughput": {
            "p50": 127,
            "p75": 86,
            "p90": 59,
            "p95": 48.1,
            "p99": 26.22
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
          "endpointId": "df2351f0-e115-4409-8c89-f52be95b1f86",
          "cacheHitRate": 0.9339553365516795,
          "streamCancellation": true,
          "throughput": {
            "p50": 182,
            "p75": 142,
            "p90": 115,
            "p95": 96,
            "p99": 59.66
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
          "endpointId": "3b102278-13e5-425c-8c4f-7a1915b67f69",
          "cacheHitRate": 0.8998988022002311,
          "streamCancellation": true,
          "throughput": {
            "p50": 215,
            "p75": 164,
            "p90": 120,
            "p95": 99,
            "p99": 66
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
          "cacheHitRate": 0.9335053707927677,
          "streamCancellation": true,
          "throughput": {
            "p50": 164,
            "p75": 130,
            "p90": 94,
            "p95": 77,
            "p99": 50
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
          "cacheHitRate": 0.8799872362653668,
          "streamCancellation": true,
          "throughput": {
            "p50": 161,
            "p75": 123,
            "p90": 90,
            "p95": 76,
            "p99": 52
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
          "cacheHitRate": 0.813645565261943,
          "streamCancellation": true,
          "throughput": {
            "p50": 101,
            "p75": 87,
            "p90": 73,
            "p95": 60,
            "p99": 44.71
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
          "cacheHitRate": 0.7347247236458876,
          "streamCancellation": true,
          "throughput": {
            "p50": 57.5,
            "p75": 46,
            "p90": 37.3,
            "p95": 31,
            "p99": 16.93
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
          "cacheHitRate": 0.9374266370009411,
          "streamCancellation": true,
          "throughput": {
            "p50": 205,
            "p75": 139,
            "p90": 93,
            "p95": 72,
            "p99": 44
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
          "endpointId": "03c4c285-6134-4d21-b12f-ed5e8fb066a0",
          "cacheHitRate": 0.846340776800307,
          "streamCancellation": false,
          "throughput": {
            "p50": 176,
            "p75": 119,
            "p90": 79,
            "p95": 61,
            "p99": 31.91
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
          "cacheHitRate": 0.9115883438972897,
          "streamCancellation": true,
          "throughput": {
            "p50": 185,
            "p75": 136,
            "p90": 91,
            "p95": 68,
            "p99": 40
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
          "cacheHitRate": 0.6563681388468297,
          "streamCancellation": true,
          "throughput": {
            "p50": 95,
            "p75": 74,
            "p90": 53,
            "p95": 39,
            "p99": 10.41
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
          "cacheHitRate": 0.5206109886399868,
          "streamCancellation": false,
          "throughput": {
            "p50": 115,
            "p75": 81,
            "p90": 51,
            "p95": 36,
            "p99": 10.58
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
          "cacheHitRate": 0.8845057453610998,
          "streamCancellation": true,
          "throughput": {
            "p50": 227,
            "p75": 163,
            "p90": 122,
            "p95": 95.9,
            "p99": 46.98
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
          "cacheHitRate": 0.8620925776959777,
          "streamCancellation": true,
          "throughput": {
            "p50": 283,
            "p75": 203,
            "p90": 160,
            "p95": 125,
            "p99": 58.91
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
          "cacheHitRate": 0.8627012799868992,
          "streamCancellation": false,
          "throughput": {
            "p50": 43,
            "p75": 37,
            "p90": 31,
            "p95": 24,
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
          "cacheHitRate": 0.10334029708234028,
          "streamCancellation": true,
          "throughput": {
            "p50": 160.5,
            "p75": 127.25,
            "p90": 106,
            "p95": 96.1,
            "p99": 81.71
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
          "cacheHitRate": 0.9420664877900485,
          "streamCancellation": true,
          "throughput": {
            "p50": 232,
            "p75": 171,
            "p90": 120,
            "p95": 96,
            "p99": 54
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
          "cacheHitRate": 0.8886524984485382,
          "streamCancellation": true,
          "throughput": {
            "p50": 207,
            "p75": 150,
            "p90": 110,
            "p95": 84,
            "p99": 37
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
          "cacheHitRate": 0.8142982085124715,
          "streamCancellation": true,
          "throughput": {
            "p50": 158,
            "p75": 126,
            "p90": 91.4,
            "p95": 73,
            "p99": 44.2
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
          "cacheHitRate": 0.916445369095655,
          "streamCancellation": true,
          "throughput": {
            "p50": 206,
            "p75": 150,
            "p90": 101,
            "p95": 75,
            "p99": 43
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
          "cacheHitRate": 0.9169707861923234,
          "streamCancellation": true,
          "throughput": {
            "p50": 263,
            "p75": 192,
            "p90": 156,
            "p95": 121,
            "p99": 66.91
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
          "cacheHitRate": 0.7515622964550972,
          "streamCancellation": true,
          "throughput": {
            "p50": 239,
            "p75": 193,
            "p90": 146,
            "p95": 126,
            "p99": 72.2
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
          "cacheHitRate": 0.885345922350615,
          "streamCancellation": true,
          "throughput": {
            "p50": 231,
            "p75": 150,
            "p90": 103,
            "p95": 80,
            "p99": 41.36
          }
        }
      ]
    },
    {
      "id": "z-ai/glm-5.3-flash",
      "name": "GLM 5.3 Flash",
      "rank": 4,
      "volume": "12.2T",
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
          "cacheHitRate": 0.8285945087048667,
          "streamCancellation": true,
          "throughput": {
            "p50": 91,
            "p75": 63,
            "p90": 42,
            "p95": 33,
            "p99": 20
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
          "cacheHitRate": 0.8825847049909288,
          "streamCancellation": false,
          "throughput": {
            "p50": 71,
            "p75": 55,
            "p90": 40,
            "p95": 32,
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
          "endpointId": "bd0939a3-6374-4d3c-ac5c-4669252d7527",
          "cacheHitRate": 0.9332081565438632,
          "streamCancellation": true,
          "throughput": {
            "p50": 136,
            "p75": 92,
            "p90": 47,
            "p95": 30,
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
          "endpointId": "f4829435-d932-4798-8489-21d56770f093",
          "cacheHitRate": 0.8573333438621276,
          "streamCancellation": true,
          "throughput": {
            "p50": 115,
            "p75": 86,
            "p90": 63,
            "p95": 48,
            "p99": 22
          }
        },
        {
          "provider": "Morph",
          "tag": "morph/fp8",
          "tier": null,
          "rates": [
            0.063,
            0.032,
            0.182
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "96bd1f63-870f-4b8b-a0ce-5eb7ff7c63f3",
          "cacheHitRate": 0.7843588242891254,
          "streamCancellation": true,
          "throughput": {
            "p50": 87,
            "p75": 64,
            "p90": 48,
            "p95": 39.55,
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
          "endpointId": "c8bb7e4d-e5de-49a9-8e41-65e52ddcc7f4",
          "cacheHitRate": 0.3898419548750107,
          "streamCancellation": false,
          "throughput": {
            "p50": 30,
            "p75": 20,
            "p90": 13,
            "p95": 10,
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
          "cacheHitRate": 0.8451527240213105,
          "streamCancellation": true,
          "throughput": {
            "p50": 152,
            "p75": 108,
            "p90": 72,
            "p95": 51,
            "p99": 19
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
          "cacheHitRate": 0.9324110735261399,
          "streamCancellation": true,
          "throughput": {
            "p50": 114,
            "p75": 100,
            "p90": 85,
            "p95": 60,
            "p99": 35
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
          "cacheHitRate": 0.7267227410932243,
          "streamCancellation": true,
          "throughput": {
            "p50": 56,
            "p75": 43,
            "p90": 33,
            "p95": 28,
            "p99": 17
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
          "cacheHitRate": 0.6602325143003364,
          "streamCancellation": true,
          "throughput": {
            "p50": 79,
            "p75": 44,
            "p90": 25,
            "p95": 19,
            "p99": 8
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
          "cacheHitRate": 0.2230216703549596,
          "streamCancellation": true,
          "throughput": {
            "p50": 67,
            "p75": 50,
            "p90": 37,
            "p95": 28,
            "p99": 14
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
          "cacheHitRate": 0.9265956966682989,
          "streamCancellation": true,
          "throughput": {
            "p50": 101,
            "p75": 73,
            "p90": 50,
            "p95": 34,
            "p99": 22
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
          "cacheHitRate": 0.4431033400152109,
          "streamCancellation": false,
          "throughput": {
            "p50": 41,
            "p75": 39,
            "p90": 37,
            "p95": 35,
            "p99": 26.76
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
          "cacheHitRate": 0.9152131174519589,
          "streamCancellation": true,
          "throughput": {
            "p50": 183,
            "p75": 107,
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
          "endpointId": "565f1577-f737-412c-9690-0a414ba8fb84",
          "cacheHitRate": 0.7035257325259996,
          "streamCancellation": true,
          "throughput": {
            "p50": 97,
            "p75": 75,
            "p90": 56,
            "p95": 46,
            "p99": 30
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
          "cacheHitRate": 0.9043488703905357,
          "streamCancellation": true,
          "throughput": {
            "p50": 102,
            "p75": 80,
            "p90": 59,
            "p95": 48,
            "p99": 32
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
          "cacheHitRate": 0.9188906967225591,
          "streamCancellation": true,
          "throughput": {
            "p50": 116,
            "p75": 73,
            "p90": 46,
            "p95": 29,
            "p99": 8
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
          "cacheHitRate": 0.8445908720454275,
          "streamCancellation": true,
          "throughput": {
            "p50": 141,
            "p75": 89,
            "p90": 43,
            "p95": 31,
            "p99": 18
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
          "cacheHitRate": 0.911493598278015,
          "streamCancellation": true,
          "throughput": {
            "p50": 127,
            "p75": 67,
            "p90": 43,
            "p95": 31,
            "p99": 14.91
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
          "cacheHitRate": 0.9351085192183572,
          "streamCancellation": false,
          "throughput": {
            "p50": 127,
            "p75": 90,
            "p90": 56,
            "p95": 33,
            "p99": 12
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
          "cacheHitRate": 0.8036440781663345,
          "streamCancellation": true,
          "throughput": {
            "p50": 101,
            "p75": 80.5,
            "p90": 60,
            "p95": 51,
            "p99": 34.98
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
          "endpointId": "81b2ef52-3735-4d9a-a8d1-b8017e67cef4",
          "cacheHitRate": 0.9076511375705109,
          "streamCancellation": true,
          "throughput": {
            "p50": 215,
            "p75": 165,
            "p90": 122.1,
            "p95": 98,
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
          "endpointId": "7a8e74c9-df09-4a74-9d9b-3c7263c86cdc",
          "cacheHitRate": 0.9030851238666114,
          "streamCancellation": true,
          "throughput": {
            "p50": 140,
            "p75": 97,
            "p90": 69,
            "p95": 55,
            "p99": 29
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
          "endpointId": "ab94d8f1-6d0e-4f86-9951-c8bbf2b5a562",
          "cacheHitRate": 0.8381750285670807,
          "streamCancellation": false,
          "throughput": {
            "p50": 108,
            "p75": 80,
            "p90": 57,
            "p95": 43,
            "p99": 20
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
          "cacheHitRate": 0.07045343654670323,
          "streamCancellation": true,
          "throughput": {
            "p50": 46,
            "p75": 40,
            "p90": 31,
            "p95": 25,
            "p99": 17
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
          "cacheHitRate": 0.6699982286367951,
          "streamCancellation": false,
          "throughput": {
            "p50": 152,
            "p75": 82,
            "p90": 45,
            "p95": 29,
            "p99": 12.3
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
          "cacheHitRate": 0.6670100893877488,
          "streamCancellation": false,
          "throughput": {
            "p50": 83,
            "p75": 63,
            "p90": 49,
            "p95": 41,
            "p99": 19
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
          "cacheHitRate": 0.16369283107635474,
          "streamCancellation": false,
          "throughput": {
            "p50": 12,
            "p75": 7,
            "p90": 5,
            "p95": 5,
            "p99": 4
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
          "cacheHitRate": 0.9045133421332076,
          "streamCancellation": true,
          "throughput": {
            "p50": 120,
            "p75": 93,
            "p90": 70,
            "p95": 53,
            "p99": 17.91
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
          "cacheHitRate": 0.9187522902097333,
          "streamCancellation": true,
          "throughput": {
            "p50": 131,
            "p75": 95,
            "p90": 61,
            "p95": 42,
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
          "cacheHitRate": 0.8071996790259868,
          "streamCancellation": true,
          "throughput": {
            "p50": 96,
            "p75": 78.75,
            "p90": 53,
            "p95": 36,
            "p99": 15.62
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
          "cacheHitRate": 0.8272195801394109,
          "streamCancellation": true,
          "throughput": {
            "p50": 181,
            "p75": 146,
            "p90": 118,
            "p95": 95,
            "p99": 46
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
          "cacheHitRate": 0.7914971874329485,
          "streamCancellation": true,
          "throughput": {
            "p50": 179,
            "p75": 120,
            "p90": 72,
            "p95": 47,
            "p99": 22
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
          "cacheHitRate": 0.07121922216681821,
          "streamCancellation": true,
          "throughput": {
            "p50": 99,
            "p75": 77,
            "p90": 58,
            "p95": 49,
            "p99": 36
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
          "cacheHitRate": 0.9429143337969412,
          "streamCancellation": true,
          "throughput": {
            "p50": 93,
            "p75": 69.25,
            "p90": 51.5,
            "p95": 42.25,
            "p99": 31.1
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
          "status": -2,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "8e9fe48b-2f91-41c3-a8a7-e4a93a8c4ff0",
          "cacheHitRate": 0.2989626362057768,
          "streamCancellation": true,
          "throughput": {
            "p50": 43,
            "p75": 31,
            "p90": 21,
            "p95": 18,
            "p99": 11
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
          "cacheHitRate": 0.8185715045067621,
          "streamCancellation": true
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
          "cacheHitRate": 0.13377463691871785,
          "streamCancellation": true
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
          "cacheHitRate": 0.8795471801071972,
          "streamCancellation": true,
          "throughput": {
            "p50": 182,
            "p75": 106,
            "p90": 67,
            "p95": 53,
            "p99": 35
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
          "cacheHitRate": 0.17545031987395865,
          "streamCancellation": true,
          "throughput": {
            "p50": 26,
            "p75": 18,
            "p90": 13,
            "p95": 9.1,
            "p99": 7.82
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
          "cacheHitRate": 0.8089733642692819,
          "streamCancellation": true,
          "throughput": {
            "p50": 100,
            "p75": 70,
            "p90": 50,
            "p95": 40,
            "p99": 26.91
          }
        }
      ]
    },
    {
      "id": "minimax/minimax-m3.1-flash",
      "name": "MiniMax M3.1 Flash",
      "rank": 5,
      "volume": "4.76T",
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
          "cacheHitRate": 0.9117763646982158,
          "streamCancellation": false,
          "throughput": {
            "p50": 161.5,
            "p75": 98,
            "p90": 64,
            "p95": 51,
            "p99": 36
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
          "cacheHitRate": 0.9384627310171924,
          "streamCancellation": true,
          "throughput": {
            "p50": 229,
            "p75": 174,
            "p90": 125.1,
            "p95": 101,
            "p99": 43.22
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
          "cacheHitRate": 0.6581096400464121,
          "streamCancellation": true,
          "throughput": {
            "p50": 127,
            "p75": 99,
            "p90": 85,
            "p95": 78,
            "p99": 56.7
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
          "cacheHitRate": 0.6553090009983422,
          "streamCancellation": true,
          "throughput": {
            "p50": 61,
            "p75": 44,
            "p90": 31,
            "p95": 23,
            "p99": 13.7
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
          "cacheHitRate": 0.9144939351671998,
          "streamCancellation": true,
          "throughput": {
            "p50": 198,
            "p75": 130,
            "p90": 61.6,
            "p95": 41.6,
            "p99": 17.56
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
          "cacheHitRate": 0.8618160585619551,
          "streamCancellation": false,
          "throughput": {
            "p50": 141,
            "p75": 103.75,
            "p90": 64.7,
            "p95": 44,
            "p99": 34.47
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
          "cacheHitRate": 0.5328153111580717,
          "streamCancellation": false,
          "throughput": {
            "p50": 125.5,
            "p75": 25.75,
            "p90": 19,
            "p95": 17,
            "p99": 15.67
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
          "cacheHitRate": 0.9258274325634771,
          "streamCancellation": true,
          "throughput": {
            "p50": 169,
            "p75": 114,
            "p90": 73,
            "p95": 65.3,
            "p99": 58.66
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
          "cacheHitRate": 0.9728653812220087,
          "streamCancellation": true,
          "throughput": {
            "p50": 221,
            "p75": 150,
            "p90": 94,
            "p95": 68,
            "p99": 38.14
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
          "cacheHitRate": 0.736252051845311,
          "streamCancellation": true,
          "throughput": {
            "p50": 71,
            "p75": 52,
            "p90": 37,
            "p95": 27,
            "p99": 11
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
          "cacheHitRate": 0.928353340112978,
          "streamCancellation": true,
          "throughput": {
            "p50": 206,
            "p75": 137,
            "p90": 77,
            "p95": 49.8,
            "p99": 6.12
          }
        }
      ]
    },
    {
      "id": "moonshotai/kimi-k3.1-pro",
      "name": "Kimi K3.1 Pro",
      "rank": 6,
      "volume": "4.69T",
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
          "cacheHitRate": 0.9164889148913247,
          "streamCancellation": true,
          "throughput": {
            "p50": 93,
            "p75": 60,
            "p90": 34,
            "p95": 21,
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
          "endpointId": "9dc2f681-3df0-4f3c-b8f4-5fb564629c5b",
          "cacheHitRate": 0.9440950697698689,
          "streamCancellation": true,
          "throughput": {
            "p50": 108,
            "p75": 76,
            "p90": 51,
            "p95": 37,
            "p99": 20.91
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
          "endpointId": "c0a8a518-6ee4-4160-9f15-5f7c4dff633f",
          "cacheHitRate": 0.9400491938060258,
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
          "endpointId": "40360a75-4e6f-4d46-ba10-9540881c35a4",
          "cacheHitRate": 0.8581917192926005,
          "streamCancellation": false,
          "throughput": {
            "p50": 66,
            "p75": 43,
            "p90": 26,
            "p95": 17,
            "p99": 6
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
          "cacheHitRate": 0.9104196095368626,
          "streamCancellation": true,
          "throughput": {
            "p50": 64,
            "p75": 47,
            "p90": 32,
            "p95": 23.5,
            "p99": 14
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
          "cacheHitRate": 0.9457513373621544,
          "streamCancellation": false,
          "throughput": {
            "p50": 65,
            "p75": 45,
            "p90": 35,
            "p95": 27,
            "p99": 11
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
          "endpointId": "68e8eb89-66c8-46e2-9159-20668b9b6b09",
          "cacheHitRate": 0.9199976622082567,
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
          "endpointId": "1160e104-612a-4807-9219-81401c7c5ae0",
          "cacheHitRate": 0.8423380261225676,
          "streamCancellation": true,
          "throughput": {
            "p50": 55.5,
            "p75": 39.75,
            "p90": 29,
            "p95": 23,
            "p99": 11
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
          "cacheHitRate": 0.9254695294698324,
          "streamCancellation": true,
          "throughput": {
            "p50": 115,
            "p75": 84,
            "p90": 51,
            "p95": 36,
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
          "endpointId": "ceab21e5-5131-48d2-8fd6-9edb3a069383",
          "cacheHitRate": 0.9118965324754744,
          "streamCancellation": true,
          "throughput": {
            "p50": 96,
            "p75": 67,
            "p90": 40,
            "p95": 24,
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
          "endpointId": "bed5b2b6-f15f-42c3-ab5f-6c1d2a8e0aaf",
          "cacheHitRate": 0.91664439409341,
          "streamCancellation": true,
          "throughput": {
            "p50": 95,
            "p75": 66,
            "p90": 36,
            "p95": 20,
            "p99": 4.15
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
          "cacheHitRate": 0.9172699830784448,
          "streamCancellation": true,
          "throughput": {
            "p50": 59,
            "p75": 44,
            "p90": 34,
            "p95": 29,
            "p99": 14.24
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
          "cacheHitRate": 0.9522222141493312,
          "streamCancellation": true,
          "throughput": {
            "p50": 82,
            "p75": 59,
            "p90": 42,
            "p95": 33,
            "p99": 21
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
          "cacheHitRate": 0.9090906109810738,
          "streamCancellation": true,
          "throughput": {
            "p50": 71,
            "p75": 56,
            "p90": 45,
            "p95": 35.8,
            "p99": 18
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
          "cacheHitRate": 0.8518739973057833,
          "streamCancellation": true,
          "throughput": {
            "p50": 101,
            "p75": 65,
            "p90": 45,
            "p95": 34,
            "p99": 19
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
          "cacheHitRate": 0.8880590939190128,
          "streamCancellation": false,
          "throughput": {
            "p50": 116,
            "p75": 91,
            "p90": 69,
            "p95": 55,
            "p99": 26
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
          "endpointId": "5887e06d-10f1-424b-b440-496442340075",
          "cacheHitRate": 0.909863822966617,
          "streamCancellation": false,
          "throughput": {
            "p50": 91,
            "p75": 65,
            "p90": 49.5,
            "p95": 46,
            "p99": 32.9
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
          "cacheHitRate": 0.9533461822928835,
          "streamCancellation": false,
          "throughput": {
            "p50": 85,
            "p75": 68,
            "p90": 45.2,
            "p95": 39.2,
            "p99": 27.11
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
          "cacheHitRate": 0.9298691589589437,
          "streamCancellation": true,
          "throughput": {
            "p50": 44,
            "p75": 36,
            "p90": 29,
            "p95": 20,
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
          "endpointId": "ebc840ab-8c6a-4b8f-96cd-82b3fb2694c9",
          "cacheHitRate": 0.9226277197096655,
          "streamCancellation": false,
          "throughput": {
            "p50": 91,
            "p75": 52,
            "p90": 35,
            "p95": 27.8,
            "p99": 10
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
          "cacheHitRate": 0.9081053638698702,
          "streamCancellation": true,
          "throughput": {
            "p50": 78,
            "p75": 52.5,
            "p90": 37,
            "p95": 29,
            "p99": 15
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
          "cacheHitRate": 0.9195943261633075,
          "streamCancellation": true,
          "throughput": {
            "p50": 124,
            "p75": 84,
            "p90": 46,
            "p95": 33,
            "p99": 18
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
          "cacheHitRate": 0.9290923245206086,
          "streamCancellation": true,
          "throughput": {
            "p50": 45,
            "p75": 40,
            "p90": 33,
            "p95": 30,
            "p99": 19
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
          "cacheHitRate": 0.8696989146996885,
          "streamCancellation": true,
          "throughput": {
            "p50": 31,
            "p75": 23,
            "p90": 17.6,
            "p95": 13,
            "p99": 9
          }
        },
        {
          "provider": "Io Net",
          "tag": "io-net/fp4",
          "tier": null,
          "rates": [
            2.28,
            0.247,
            11.4
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "712e92eb-deda-4b89-9124-128af11f1f9b",
          "cacheHitRate": 0.9169986068182888,
          "streamCancellation": true,
          "throughput": {
            "p50": 83,
            "p75": 56,
            "p90": 40,
            "p95": 32,
            "p99": 22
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
          "cacheHitRate": 0.7152342710921651,
          "streamCancellation": false,
          "throughput": {
            "p50": 33,
            "p75": 23,
            "p90": 17,
            "p95": 15,
            "p99": 11.15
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
          "cacheHitRate": 0.925833945965508,
          "streamCancellation": true,
          "throughput": {
            "p50": 78,
            "p75": 65,
            "p90": 51.6,
            "p95": 43,
            "p99": 25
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
          "cacheHitRate": 0.944657502065206,
          "streamCancellation": true,
          "throughput": {
            "p50": 117,
            "p75": 89,
            "p90": 58,
            "p95": 37.9,
            "p99": 12.58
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
          "cacheHitRate": 0.9362932666685932,
          "streamCancellation": true,
          "throughput": {
            "p50": 107,
            "p75": 76,
            "p90": 46,
            "p95": 27,
            "p99": 9.8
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
          "cacheHitRate": 0.9287841452944429,
          "streamCancellation": false,
          "throughput": {
            "p50": 46,
            "p75": 29,
            "p90": 19,
            "p95": 16,
            "p99": 4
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
          "cacheHitRate": 0.8722521953423485,
          "streamCancellation": true,
          "throughput": {
            "p50": 62,
            "p75": 42,
            "p90": 27.6,
            "p95": 22,
            "p99": 13.8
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
          "cacheHitRate": 0.9693726554940061,
          "streamCancellation": false,
          "throughput": {
            "p50": 78,
            "p75": 52,
            "p90": 33,
            "p95": 21,
            "p99": 6.38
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
          "cacheHitRate": 0.9393427699743893,
          "streamCancellation": false,
          "throughput": {
            "p50": 55,
            "p75": 32,
            "p90": 19,
            "p95": 13.55,
            "p99": 9.11
          }
        }
      ]
    },
    {
      "id": "nvidia/nemotron-3-ultra-550b-a55b:free",
      "name": "Nemotron 3 Ultra (free)",
      "rank": 7,
      "volume": "4.31T",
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
          "cacheHitRate": 0.8971142149678001,
          "streamCancellation": true,
          "throughput": {
            "p50": 58,
            "p75": 41,
            "p90": 28,
            "p95": 22,
            "p99": 10
          }
        }
      ]
    },
    {
      "id": "z-ai/glm-5.3",
      "name": "GLM 5.3",
      "rank": 8,
      "volume": "4.29T",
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
          "endpointId": "a809e106-5f12-4333-ab6b-64d1e4f1d76a",
          "cacheHitRate": 0.9207426005664889,
          "streamCancellation": true,
          "throughput": {
            "p50": 108,
            "p75": 82,
            "p90": 63,
            "p95": 53,
            "p99": 33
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
          "endpointId": "f9ad8b7a-d7b2-430d-a4e3-ae523c91c6a5",
          "cacheHitRate": 0.9127659814447014,
          "streamCancellation": true,
          "throughput": {
            "p50": 105,
            "p75": 78,
            "p90": 65,
            "p95": 58,
            "p99": 46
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
          "cacheHitRate": 0.9113168094893668,
          "streamCancellation": true,
          "throughput": {
            "p50": 78,
            "p75": 58,
            "p90": 43,
            "p95": 34,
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
            3.6
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "11786268-f727-4553-928a-5b0d8033b513",
          "cacheHitRate": 0.9521758217959392,
          "streamCancellation": true,
          "throughput": {
            "p50": 82,
            "p75": 63,
            "p90": 48,
            "p95": 38,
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
          "cacheHitRate": 0.9293156766115462,
          "streamCancellation": true,
          "throughput": {
            "p50": 91,
            "p75": 74,
            "p90": 59,
            "p95": 50,
            "p99": 34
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
          "cacheHitRate": 0.7776045103105169,
          "streamCancellation": true,
          "throughput": {
            "p50": 100,
            "p75": 72,
            "p90": 52,
            "p95": 45,
            "p99": 30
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
          "cacheHitRate": 0.7735698908093284,
          "streamCancellation": true,
          "throughput": {
            "p50": 85.5,
            "p75": 61.25,
            "p90": 44.7,
            "p95": 34.85,
            "p99": 23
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
          "cacheHitRate": 0.9247855862232816,
          "streamCancellation": true,
          "throughput": {
            "p50": 85,
            "p75": 68,
            "p90": 52,
            "p95": 41,
            "p99": 28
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
          "cacheHitRate": 0.9573837474491312,
          "streamCancellation": true,
          "throughput": {
            "p50": 80,
            "p75": 50,
            "p90": 33,
            "p95": 25,
            "p99": 15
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
          "cacheHitRate": 0.9564224350279645,
          "streamCancellation": false,
          "throughput": {
            "p50": 140,
            "p75": 112,
            "p90": 84,
            "p95": 67,
            "p99": 43.99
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
          "cacheHitRate": 0.771032050057992,
          "streamCancellation": true,
          "throughput": {
            "p50": 76,
            "p75": 58,
            "p90": 44.6,
            "p95": 32.8,
            "p99": 12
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
          "cacheHitRate": 0.9805163796871068,
          "streamCancellation": false,
          "throughput": {
            "p50": 73,
            "p75": 62,
            "p90": 55,
            "p95": 52,
            "p99": 45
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
          "cacheHitRate": 0.8881327828174034,
          "streamCancellation": false,
          "throughput": {
            "p50": 104,
            "p75": 72,
            "p90": 53,
            "p95": 38,
            "p99": 20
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
          "endpointId": "dfbc5aac-4913-4e88-94c1-94af625aadf9",
          "cacheHitRate": 0.9304109584844308,
          "streamCancellation": true,
          "throughput": {
            "p50": 71,
            "p75": 58,
            "p90": 50,
            "p95": 44,
            "p99": 27.69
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
          "cacheHitRate": 0.9102369972863262,
          "streamCancellation": false,
          "throughput": {
            "p50": 59,
            "p75": 51,
            "p90": 41,
            "p95": 36.2,
            "p99": 18.88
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
          "cacheHitRate": 0.9743468832728159,
          "streamCancellation": true,
          "throughput": {
            "p50": 17,
            "p75": 6,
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
          "endpointId": "eea1d0f0-237b-4394-8900-e315d9af363e",
          "cacheHitRate": 0.8859678728876482,
          "streamCancellation": true,
          "throughput": {
            "p50": 88,
            "p75": 68,
            "p90": 52,
            "p95": 46,
            "p99": 26.05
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
          "status": -5,
          "quantization": "nvfp4",
          "privacy": "private",
          "endpointId": "134f37a4-eff5-4253-a848-c47799458db7",
          "cacheHitRate": 0.8675183643829796,
          "streamCancellation": true,
          "throughput": {
            "p50": 25,
            "p75": 14,
            "p90": 9,
            "p95": 4,
            "p99": 3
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
          "cacheHitRate": 0.17181220454860416,
          "streamCancellation": false,
          "throughput": {
            "p50": 76,
            "p75": 58,
            "p90": 45,
            "p95": 38,
            "p99": 18.91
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
          "cacheHitRate": 0.9233152882325071,
          "streamCancellation": true,
          "throughput": {
            "p50": 109,
            "p75": 81,
            "p90": 62,
            "p95": 51,
            "p99": 30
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
          "endpointId": "fcd269ed-cf26-4492-a7de-57bb66d6b3ea",
          "cacheHitRate": 0.9516766569817505,
          "streamCancellation": false,
          "throughput": {
            "p50": 100,
            "p75": 70,
            "p90": 41,
            "p95": 23,
            "p99": 9
          }
        },
        {
          "provider": "Morph",
          "tag": "morph/fp8",
          "tier": null,
          "rates": [
            1.014,
            0.205,
            4.732
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "dd64dfe2-61e9-437b-bc86-c0755f48d630",
          "cacheHitRate": 0.9034586085246821,
          "streamCancellation": true,
          "throughput": {
            "p50": 82,
            "p75": 62,
            "p90": 44,
            "p95": 34,
            "p99": 20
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
            0.208,
            3.52
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "508f732f-12b5-4398-a704-9fcd1b855fd5",
          "cacheHitRate": 0.8881233439167533,
          "streamCancellation": false,
          "throughput": {
            "p50": 94,
            "p75": 80,
            "p90": 68,
            "p95": 59,
            "p99": 46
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
          "endpointId": "d99be598-65f7-4ff0-9c18-92be7290f06e",
          "cacheHitRate": 0.4669798755153074,
          "streamCancellation": true,
          "throughput": {
            "p50": 48,
            "p75": 39,
            "p90": 32,
            "p95": 27,
            "p99": 18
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
          "cacheHitRate": 0.7345074063401363,
          "streamCancellation": false,
          "throughput": {
            "p50": 54,
            "p75": 42,
            "p90": 35,
            "p95": 32,
            "p99": 23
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
          "cacheHitRate": 0.8278838025737129,
          "streamCancellation": true,
          "throughput": {
            "p50": 64,
            "p75": 57,
            "p90": 49,
            "p95": 43.25,
            "p99": 36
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
          "cacheHitRate": 0.5943221902377847,
          "streamCancellation": true,
          "throughput": {
            "p50": 102,
            "p75": 87,
            "p90": 74,
            "p95": 62.25,
            "p99": 40.45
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
          "endpointId": "07c1449f-f75e-41c9-8a0b-7276fbf332cc",
          "cacheHitRate": 0.9284745254632756,
          "streamCancellation": false,
          "throughput": {
            "p50": 112,
            "p75": 90,
            "p90": 72,
            "p95": 57,
            "p99": 29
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
          "cacheHitRate": 0.8435471959877572,
          "streamCancellation": true,
          "throughput": {
            "p50": 71,
            "p75": 51,
            "p90": 33,
            "p95": 22,
            "p99": 7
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
          "cacheHitRate": 0.8190027838294237,
          "streamCancellation": false,
          "throughput": {
            "p50": 42,
            "p75": 24,
            "p90": 12,
            "p95": 8,
            "p99": 4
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
          "cacheHitRate": 0.8873296611289486,
          "streamCancellation": false,
          "throughput": {
            "p50": 104,
            "p75": 71,
            "p90": 48,
            "p95": 33,
            "p99": 16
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
          "cacheHitRate": 0.8985934657155484,
          "streamCancellation": true,
          "throughput": {
            "p50": 104,
            "p75": 77,
            "p90": 55.7,
            "p95": 41,
            "p99": 27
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
          "cacheHitRate": 0.6839591053172016,
          "streamCancellation": true,
          "throughput": {
            "p50": 199,
            "p75": 128,
            "p90": 62,
            "p95": 35,
            "p99": 12.6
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
          "cacheHitRate": 0.9719814339163025,
          "streamCancellation": true,
          "throughput": {
            "p50": 129.5,
            "p75": 91,
            "p90": 77,
            "p95": 69,
            "p99": 39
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
          "cacheHitRate": 0.7792078887174567,
          "streamCancellation": true,
          "throughput": {
            "p50": 119,
            "p75": 91,
            "p90": 73,
            "p95": 61,
            "p99": 27.4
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
          "cacheHitRate": 0.9746285363432352,
          "streamCancellation": true,
          "throughput": {
            "p50": 112,
            "p75": 93,
            "p90": 79,
            "p95": 71,
            "p99": 54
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
          "cacheHitRate": 0.9210452819052465,
          "streamCancellation": true,
          "throughput": {
            "p50": 111,
            "p75": 73,
            "p90": 56,
            "p95": 45,
            "p99": 30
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
          "cacheHitRate": 0.9315777820980261,
          "streamCancellation": true,
          "throughput": {
            "p50": 90,
            "p75": 61,
            "p90": 47,
            "p95": 40.25,
            "p99": 28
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
          "cacheHitRate": 0.9132514555154138,
          "streamCancellation": true,
          "throughput": {
            "p50": 58,
            "p75": 42,
            "p90": 31,
            "p95": 27,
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
          "cacheHitRate": 0.9097599158084352,
          "streamCancellation": true,
          "throughput": {
            "p50": 110,
            "p75": 86,
            "p90": 68,
            "p95": 57,
            "p99": 25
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
          "endpointId": "8d1d52b9-bf8e-4537-965e-46eba83fd1de",
          "cacheHitRate": 0.646015448174553,
          "streamCancellation": false,
          "throughput": {
            "p50": 86,
            "p75": 72,
            "p90": 44.8,
            "p95": 38.4,
            "p99": 27.8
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
          "cacheHitRate": 0.9852762200110496,
          "streamCancellation": false,
          "throughput": {
            "p50": 82,
            "p75": 37,
            "p90": 21.4,
            "p95": 16,
            "p99": 11.88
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
          "cacheHitRate": 0.8344053318961385,
          "streamCancellation": false,
          "throughput": {
            "p50": 82,
            "p75": 56.5,
            "p90": 44.8,
            "p95": 36,
            "p99": 24.74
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
          "cacheHitRate": 0.8794414988714162,
          "streamCancellation": true,
          "throughput": {
            "p50": 133,
            "p75": 97,
            "p90": 82,
            "p95": 76,
            "p99": 67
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
          "cacheHitRate": 0.9347455571123664,
          "streamCancellation": true,
          "throughput": {
            "p50": 121.5,
            "p75": 75.25,
            "p90": 49,
            "p95": 36.85,
            "p99": 21.77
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
          "cacheHitRate": 0.7899589966696826,
          "streamCancellation": true,
          "throughput": {
            "p50": 98,
            "p75": 82,
            "p90": 66,
            "p95": 63,
            "p99": 51.3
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
          "cacheHitRate": 0.6174123495541366,
          "streamCancellation": true,
          "throughput": {
            "p50": 118.5,
            "p75": 52.75,
            "p90": 28.7,
            "p95": 21.35,
            "p99": 14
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
          "cacheHitRate": 0.7385952365196327,
          "streamCancellation": true,
          "throughput": {
            "p50": 208,
            "p75": 101,
            "p90": 59,
            "p95": 46.9,
            "p99": 25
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
          "cacheHitRate": 0.8130131577949047,
          "streamCancellation": true,
          "throughput": {
            "p50": 199,
            "p75": 111.75,
            "p90": 60,
            "p95": 47.95,
            "p99": 23.77
          }
        }
      ]
    },
    {
      "id": "baidu/ernie-5.5-flash-preview:free",
      "name": "ERNIE-5.5-Flash-Preview (free)",
      "rank": 9,
      "volume": "3.05T",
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
          "cacheHitRate": 0.9075447021399338,
          "streamCancellation": true,
          "throughput": {
            "p50": 113,
            "p75": 60,
            "p90": 36,
            "p95": 28,
            "p99": 16
          }
        }
      ]
    },
    {
      "id": "deepseek/deepseek-v4-flash-0731",
      "name": "DeepSeek V4 Flash 0731",
      "rank": 10,
      "volume": "2.73T",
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
          "endpointId": "223c54e7-4db1-4098-980f-47741e7637ab",
          "cacheHitRate": 0.8226930275810923,
          "streamCancellation": true,
          "throughput": {
            "p50": 136,
            "p75": 91,
            "p90": 71,
            "p95": 61,
            "p99": 40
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
          "endpointId": "7ff39bf4-2128-455b-b2b5-42e48371865e",
          "cacheHitRate": 0.5852630545823959,
          "streamCancellation": true,
          "throughput": {
            "p50": 135.5,
            "p75": 110,
            "p90": 90,
            "p95": 79,
            "p99": 58.91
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
          "endpointId": "c1980fff-0a72-4bce-8d62-a7d3fc582200",
          "cacheHitRate": 0.44250561124025767,
          "streamCancellation": true,
          "throughput": {
            "p50": 86,
            "p75": 73,
            "p90": 60,
            "p95": 51,
            "p99": 34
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
          "cacheHitRate": 0.6210113990972659,
          "streamCancellation": true,
          "throughput": {
            "p50": 182,
            "p75": 128,
            "p90": 81,
            "p95": 60,
            "p99": 32.91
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
          "cacheHitRate": 0.8908260720392297,
          "streamCancellation": true,
          "throughput": {
            "p50": 61,
            "p75": 46,
            "p90": 35,
            "p95": 29,
            "p99": 17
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
          "cacheHitRate": 0.6365046147353728,
          "streamCancellation": true,
          "throughput": {
            "p50": 157,
            "p75": 120,
            "p90": 83,
            "p95": 70,
            "p99": 48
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
          "endpointId": "8c159387-cf23-4595-970c-589478abda17",
          "cacheHitRate": 0.7608712652002487,
          "streamCancellation": true,
          "throughput": {
            "p50": 149,
            "p75": 114,
            "p90": 87,
            "p95": 69,
            "p99": 45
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
          "cacheHitRate": 0.8580192438614331,
          "streamCancellation": true,
          "throughput": {
            "p50": 133,
            "p75": 122,
            "p90": 107,
            "p95": 94,
            "p99": 66.91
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
          "cacheHitRate": 0.5201796333900653,
          "streamCancellation": true,
          "throughput": {
            "p50": 186,
            "p75": 151,
            "p90": 112,
            "p95": 97,
            "p99": 75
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
          "cacheHitRate": 0.48710992651170715,
          "streamCancellation": true,
          "throughput": {
            "p50": 187,
            "p75": 127.5,
            "p90": 85,
            "p95": 67,
            "p99": 43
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
          "cacheHitRate": 0.46087527250093613,
          "streamCancellation": true,
          "throughput": {
            "p50": 183,
            "p75": 114.25,
            "p90": 71.7,
            "p95": 56,
            "p99": 37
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
          "cacheHitRate": 0.727808237989193,
          "streamCancellation": true,
          "throughput": {
            "p50": 176,
            "p75": 128,
            "p90": 93,
            "p95": 78,
            "p99": 49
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
          "cacheHitRate": 0.5807192441103382,
          "streamCancellation": true,
          "throughput": {
            "p50": 78,
            "p75": 69,
            "p90": 60,
            "p95": 50,
            "p99": 38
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
          "cacheHitRate": 0.8699741756310608,
          "streamCancellation": false,
          "throughput": {
            "p50": 152,
            "p75": 102,
            "p90": 64.5,
            "p95": 39.25,
            "p99": 20.9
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
          "cacheHitRate": 0.8228380177878843,
          "streamCancellation": false,
          "throughput": {
            "p50": 155,
            "p75": 103,
            "p90": 66,
            "p95": 51,
            "p99": 30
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
          "cacheHitRate": 0.2823706516542596,
          "streamCancellation": true,
          "throughput": {
            "p50": 94,
            "p75": 70,
            "p90": 44,
            "p95": 32,
            "p99": 17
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
          "cacheHitRate": 0.6739215239702998,
          "streamCancellation": true,
          "throughput": {
            "p50": 51,
            "p75": 44,
            "p90": 38,
            "p95": 36,
            "p99": 26.51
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
          "cacheHitRate": 0.6561329113940214,
          "streamCancellation": true,
          "throughput": {
            "p50": 47.5,
            "p75": 37,
            "p90": 30.7,
            "p95": 29,
            "p99": 26.97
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
          "cacheHitRate": 0.6744906906699081,
          "streamCancellation": true,
          "throughput": {
            "p50": 108,
            "p75": 79,
            "p90": 57,
            "p95": 45,
            "p99": 27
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
          "status": -2,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "e48f3cc5-cecd-4095-99e2-297f51f36d7b",
          "cacheHitRate": 0.6334149052493919,
          "streamCancellation": false,
          "throughput": {
            "p50": 30,
            "p75": 21,
            "p90": 14,
            "p95": 13,
            "p99": 8.6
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
          "cacheHitRate": 0.9206079061232663,
          "streamCancellation": false,
          "throughput": {
            "p50": 112,
            "p75": 85.5,
            "p90": 60.6,
            "p95": 51.4,
            "p99": 41.08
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
          "cacheHitRate": 0.48745941178828656,
          "streamCancellation": false,
          "throughput": {
            "p50": 90.5,
            "p75": 65,
            "p90": 44,
            "p95": 33.15,
            "p99": 20.23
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
          "cacheHitRate": 0.4447334672397277,
          "streamCancellation": true,
          "throughput": {
            "p50": 65,
            "p75": 55,
            "p90": 47,
            "p95": 42,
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
          "endpointId": "0e109a51-3bc0-4d63-bb6f-5ef2583dad5a",
          "cacheHitRate": 0.2879806573579284,
          "streamCancellation": true,
          "throughput": {
            "p50": 30,
            "p75": 25,
            "p90": 20,
            "p95": 18.2,
            "p99": 10.28
          }
        }
      ]
    },
    {
      "id": "nvidia/nemotron-3.5-super-vl:free",
      "name": "Nemotron 3.5 Super VL (free)",
      "rank": 11,
      "volume": "2.64T",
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
          "cacheHitRate": 0.8815982201385769,
          "streamCancellation": true,
          "throughput": {
            "p50": 125,
            "p75": 82,
            "p90": 50,
            "p95": 36,
            "p99": 18
          }
        }
      ]
    },
    {
      "id": "deepseek/deepseek-v4-flash",
      "name": "DeepSeek V4 Flash 0423",
      "rank": 12,
      "volume": "1.87T",
      "endpoints": [
        {
          "provider": "Relace",
          "tag": "relace/fp4",
          "tier": null,
          "rates": [
            0.0224,
            0.0224,
            0.45
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "f967eede-84b1-45f9-8c98-50f4feb2d8a8",
          "cacheHitRate": 0.7341358304999983,
          "streamCancellation": true,
          "throughput": {
            "p50": 63,
            "p75": 51,
            "p90": 43,
            "p95": 39,
            "p99": 31
          }
        },
        {
          "provider": "Baidu",
          "tag": "baidu/fp8",
          "tier": null,
          "rates": [
            0.02366,
            0.004732,
            0.04732
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "fa22fe84-7ea9-49b0-a8eb-4d87ede9de31",
          "cacheHitRate": 0.6387334844661209,
          "streamCancellation": true,
          "throughput": {
            "p50": 87,
            "p75": 72,
            "p90": 56,
            "p95": 48,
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
          "endpointId": "13515b01-fed6-4afb-a382-ca3b4d7d7b8b",
          "cacheHitRate": 0.6623140001304991,
          "streamCancellation": true,
          "throughput": {
            "p50": 54,
            "p75": 42,
            "p90": 33,
            "p95": 28,
            "p99": 20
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
          "endpointId": "6c87821c-5d00-4143-99dd-0aeeacf04b74",
          "cacheHitRate": 0.6327348013725351,
          "streamCancellation": true,
          "throughput": {
            "p50": 63,
            "p75": 49,
            "p90": 37,
            "p95": 28,
            "p99": 10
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
          "cacheHitRate": 0.829185474889191,
          "streamCancellation": true,
          "throughput": {
            "p50": 52,
            "p75": 33,
            "p90": 22.4,
            "p95": 17.7,
            "p99": 13.34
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
          "cacheHitRate": 0.5782407372997099,
          "streamCancellation": true,
          "throughput": {
            "p50": 96,
            "p75": 47,
            "p90": 27,
            "p95": 21,
            "p99": 14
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
          "cacheHitRate": 0.721017672018003,
          "streamCancellation": true,
          "throughput": {
            "p50": 139,
            "p75": 100,
            "p90": 72,
            "p95": 58,
            "p99": 37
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
          "cacheHitRate": 0.6323228373998496,
          "streamCancellation": false,
          "throughput": {
            "p50": 119,
            "p75": 108,
            "p90": 94,
            "p95": 74,
            "p99": 46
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
          "cacheHitRate": 0.466400903698011,
          "streamCancellation": true,
          "throughput": {
            "p50": 78.5,
            "p75": 40,
            "p90": 24,
            "p95": 19,
            "p99": 13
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
          "cacheHitRate": 0.32330831395333076,
          "streamCancellation": true,
          "throughput": {
            "p50": 57,
            "p75": 33,
            "p90": 21,
            "p95": 16,
            "p99": 11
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
          "cacheHitRate": 0.34591756163016574,
          "streamCancellation": true,
          "throughput": {
            "p50": 61,
            "p75": 41,
            "p90": 31,
            "p95": 26.5,
            "p99": 15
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
          "cacheHitRate": 0.39793877316692816,
          "streamCancellation": true,
          "throughput": {
            "p50": 115.5,
            "p75": 84,
            "p90": 58,
            "p95": 45,
            "p99": 24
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
          "cacheHitRate": 0.1990575132497199,
          "streamCancellation": true,
          "throughput": {
            "p50": 71,
            "p75": 41,
            "p90": 27,
            "p95": 22.45,
            "p99": 19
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
          "status": -5,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "f371f6c3-f895-4fed-be39-7549dec64dbd",
          "cacheHitRate": 0.6788958248407557,
          "streamCancellation": true,
          "throughput": {
            "p50": 17,
            "p75": 10,
            "p90": 7,
            "p95": 6,
            "p99": 5
          }
        }
      ]
    },
    {
      "id": "tencent/hy4",
      "name": "Hy4",
      "rank": 13,
      "volume": "1.49T",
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
          "cacheHitRate": 0.9630071364627086,
          "streamCancellation": false,
          "throughput": {
            "p50": 57,
            "p75": 32,
            "p90": 18,
            "p95": 14,
            "p99": 7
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
          "cacheHitRate": 0.9644957529472151,
          "streamCancellation": true,
          "throughput": {
            "p50": 58,
            "p75": 46,
            "p90": 32,
            "p95": 21,
            "p99": 14.28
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
          "cacheHitRate": 0.9734143418872956,
          "streamCancellation": true,
          "throughput": {
            "p50": 89,
            "p75": 66,
            "p90": 43,
            "p95": 34,
            "p99": 15
          }
        }
      ]
    },
    {
      "id": "xiaomi/mimo-v2.6-flash",
      "name": "MiMo-V2.6-Flash",
      "rank": 14,
      "volume": "1.49T",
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
          "cacheHitRate": 0.05300296465887549,
          "streamCancellation": false,
          "throughput": {
            "p50": 22,
            "p75": 13,
            "p90": 8,
            "p95": 6,
            "p99": 3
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
          "cacheHitRate": 0.8499146520950464,
          "streamCancellation": true,
          "throughput": {
            "p50": 90,
            "p75": 47,
            "p90": 15,
            "p95": 8,
            "p99": 4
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
          "cacheHitRate": 0.7287127079978263,
          "streamCancellation": true,
          "throughput": {
            "p50": 123,
            "p75": 71,
            "p90": 32,
            "p95": 20,
            "p99": 8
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
          "cacheHitRate": 0.9363279865876047,
          "streamCancellation": true,
          "throughput": {
            "p50": 58,
            "p75": 36,
            "p90": 21,
            "p95": 15,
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
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "8f1a1d4b-adc8-465f-860a-4dc2aad88765",
          "cacheHitRate": 0.8873883867444614,
          "streamCancellation": true,
          "throughput": {
            "p50": 84,
            "p75": 47,
            "p90": 23,
            "p95": 15,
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
          "cacheHitRate": 0.9329493220285896,
          "streamCancellation": false,
          "throughput": {
            "p50": 36,
            "p75": 28,
            "p90": 21,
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
          "endpointId": "db2974fc-c652-453b-a8b2-35e2d63de966",
          "cacheHitRate": 0.3228493597976357,
          "streamCancellation": true,
          "throughput": {
            "p50": 179,
            "p75": 97,
            "p90": 56,
            "p95": 33.3,
            "p99": 12.64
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
          "cacheHitRate": 0.7087607222221644,
          "streamCancellation": false,
          "throughput": {
            "p50": 35,
            "p75": 31.25,
            "p90": 29,
            "p95": 28,
            "p99": 14.76
          }
        }
      ]
    },
    {
      "id": "qwen/qwen3.8-flash",
      "name": "Qwen3.8 Flash",
      "rank": 15,
      "volume": "929B",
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
          "cacheHitRate": 0.8866870079564255,
          "streamCancellation": false,
          "throughput": {
            "p50": 66,
            "p75": 48,
            "p90": 34,
            "p95": 24,
            "p99": 12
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
          "cacheHitRate": 0.9106717850816204,
          "streamCancellation": false,
          "throughput": {
            "p50": 79,
            "p75": 62,
            "p90": 47,
            "p95": 39,
            "p99": 23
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
          "endpointId": "8662cb53-8652-42d5-bb80-e47e590163b8",
          "cacheHitRate": 0.8087967077160052,
          "streamCancellation": true,
          "throughput": {
            "p50": 28,
            "p75": 24,
            "p90": 19,
            "p95": 15,
            "p99": 5
          }
        }
      ]
    },
    {
      "id": "z-ai/glm-5.2",
      "name": "GLM 5.2",
      "rank": 16,
      "volume": "926B",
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
          "cacheHitRate": 0.6617419544471611,
          "streamCancellation": true,
          "throughput": {
            "p50": 106,
            "p75": 82,
            "p90": 64,
            "p95": 54.8,
            "p99": 39.56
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
          "endpointId": "109db0e9-3511-468c-9a73-a8128eed7137",
          "cacheHitRate": 0.9092878032788427,
          "streamCancellation": true,
          "throughput": {
            "p50": 163,
            "p75": 123,
            "p90": 86.1,
            "p95": 63,
            "p99": 29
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
          "cacheHitRate": 0.835227882016236,
          "streamCancellation": true,
          "throughput": {
            "p50": 57,
            "p75": 52,
            "p90": 44,
            "p95": 37,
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
          "cacheHitRate": 0.8983838699965428,
          "streamCancellation": true,
          "throughput": {
            "p50": 149,
            "p75": 122.5,
            "p90": 98.2,
            "p95": 80.5,
            "p99": 37.28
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
          "cacheHitRate": 0.9059745416006251,
          "streamCancellation": true,
          "throughput": {
            "p50": 53,
            "p75": 43,
            "p90": 32,
            "p95": 25,
            "p99": 15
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
          "cacheHitRate": 0.5654491130885317,
          "streamCancellation": true,
          "throughput": {
            "p50": 53,
            "p75": 38.25,
            "p90": 27,
            "p95": 19.1,
            "p99": 14.43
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
          "cacheHitRate": 0.521966711518458,
          "streamCancellation": true,
          "throughput": {
            "p50": 52,
            "p75": 35,
            "p90": 21,
            "p95": 15.95,
            "p99": 8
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
          "cacheHitRate": 0.7222677011293511,
          "streamCancellation": true,
          "throughput": {
            "p50": 219,
            "p75": 169,
            "p90": 118,
            "p95": 82,
            "p99": 54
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
          "endpointId": "1a04bc11-2f37-41df-9b63-b0bd605a32df",
          "cacheHitRate": 0.4467331341906533,
          "streamCancellation": true,
          "throughput": {
            "p50": 88,
            "p75": 69,
            "p90": 57,
            "p95": 46.2,
            "p99": 31.24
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
          "cacheHitRate": 0.8200014620967376,
          "streamCancellation": false,
          "throughput": {
            "p50": 73,
            "p75": 67,
            "p90": 61,
            "p95": 58,
            "p99": 48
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
          "cacheHitRate": 0.7500140428062338,
          "streamCancellation": true,
          "throughput": {
            "p50": 96,
            "p75": 74,
            "p90": 55,
            "p95": 41.25,
            "p99": 21.45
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
          "cacheHitRate": 0.7993667980715338,
          "streamCancellation": true,
          "throughput": {
            "p50": 96,
            "p75": 88.75,
            "p90": 81,
            "p95": 73,
            "p99": 53.64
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
          "cacheHitRate": 0.05267303786261132,
          "streamCancellation": true,
          "throughput": {
            "p50": 35.5,
            "p75": 23,
            "p90": 12,
            "p95": 9.85,
            "p99": 6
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
          "cacheHitRate": 0.5063082248498639,
          "streamCancellation": true,
          "throughput": {
            "p50": 59,
            "p75": 36.75,
            "p90": 18.5,
            "p95": 13,
            "p99": 7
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
          "cacheHitRate": 0.8840998946789792,
          "streamCancellation": false,
          "throughput": {
            "p50": 58,
            "p75": 33.75,
            "p90": 27.1,
            "p95": 25.05,
            "p99": 21.61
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
          "cacheHitRate": 0.5715725934770377,
          "streamCancellation": false,
          "throughput": {
            "p50": 57,
            "p75": 50,
            "p90": 40,
            "p95": 34.6,
            "p99": 25.92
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
          "cacheHitRate": 0.5479616218924814,
          "streamCancellation": false,
          "throughput": {
            "p50": 84,
            "p75": 66,
            "p90": 49,
            "p95": 37,
            "p99": 8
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
          "endpointId": "5210e748-21d8-4569-a11f-92fa86f9499a",
          "cacheHitRate": 0.7789387259803797,
          "streamCancellation": false,
          "throughput": {
            "p50": 130,
            "p75": 93.25,
            "p90": 75.9,
            "p95": 60.95,
            "p99": 24.84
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
          "cacheHitRate": 0.8253792768697418,
          "streamCancellation": true,
          "throughput": {
            "p50": 74,
            "p75": 54,
            "p90": 36.2,
            "p95": 30,
            "p99": 18.92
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
          "cacheHitRate": 0.8417862401896841,
          "streamCancellation": true,
          "throughput": {
            "p50": 148,
            "p75": 120,
            "p90": 97,
            "p95": 83,
            "p99": 62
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
          "cacheHitRate": 0.6019445571323144,
          "streamCancellation": true,
          "throughput": {
            "p50": 76,
            "p75": 57,
            "p90": 42,
            "p95": 35,
            "p99": 23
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
          "cacheHitRate": 0.4341331878919869,
          "streamCancellation": true,
          "throughput": {
            "p50": 88,
            "p75": 71,
            "p90": 48.9,
            "p95": 39,
            "p99": 27.17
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
          "cacheHitRate": 0.4786961821309782,
          "streamCancellation": true,
          "throughput": {
            "p50": 115,
            "p75": 82,
            "p90": 65,
            "p95": 58.7,
            "p99": 28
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
          "cacheHitRate": 0.8086350249466312,
          "streamCancellation": true,
          "throughput": {
            "p50": 170.5,
            "p75": 139.25,
            "p90": 114,
            "p95": 100.25,
            "p99": 66.95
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
          "cacheHitRate": 0.9316695434456487,
          "streamCancellation": true,
          "throughput": {
            "p50": 46,
            "p75": 39,
            "p90": 31,
            "p95": 25.25,
            "p99": 16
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
          "endpointId": "f1f2235c-fe8d-485e-b3b2-64b9c0665af1",
          "cacheHitRate": 0.5403866927463612,
          "streamCancellation": false,
          "throughput": {
            "p50": 169,
            "p75": 115,
            "p90": 68,
            "p95": 47,
            "p99": 21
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
          "cacheHitRate": 0.8608704513956786,
          "streamCancellation": true,
          "throughput": {
            "p50": 324,
            "p75": 225,
            "p90": 129.7,
            "p95": 90.45,
            "p99": 55.01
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
          "cacheHitRate": 0.8468520775896432,
          "streamCancellation": true,
          "throughput": {
            "p50": 310,
            "p75": 208,
            "p90": 136,
            "p95": 113.75,
            "p99": 59.9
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
          "cacheHitRate": 0.26084342633364466,
          "streamCancellation": false,
          "throughput": {
            "p50": 120,
            "p75": 84,
            "p90": 45.6,
            "p95": 36,
            "p99": 23
          }
        }
      ]
    },
    {
      "id": "moonshotai/kimi-k3",
      "name": "Kimi K3",
      "rank": 17,
      "volume": "781B",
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
          "cacheHitRate": 0.9035119063732935,
          "streamCancellation": true,
          "throughput": {
            "p50": 114,
            "p75": 86,
            "p90": 61,
            "p95": 49,
            "p99": 32.86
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
          "cacheHitRate": 0.9265028553660336,
          "streamCancellation": true,
          "throughput": {
            "p50": 125,
            "p75": 106,
            "p90": 89,
            "p95": 78,
            "p99": 30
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
          "cacheHitRate": 0.9645253089139794,
          "streamCancellation": true,
          "throughput": {
            "p50": 128,
            "p75": 108,
            "p90": 90.7,
            "p95": 81,
            "p99": 47.34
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
          "cacheHitRate": 0.9375195986336409,
          "streamCancellation": true,
          "throughput": {
            "p50": 109,
            "p75": 91,
            "p90": 74,
            "p95": 64,
            "p99": 40.58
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
          "cacheHitRate": 0.9598596223992065,
          "streamCancellation": true,
          "throughput": {
            "p50": 106,
            "p75": 87,
            "p90": 72,
            "p95": 57,
            "p99": 42.17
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
          "cacheHitRate": 0.8013613592345967,
          "streamCancellation": false,
          "throughput": {
            "p50": 86,
            "p75": 63,
            "p90": 45,
            "p95": 35,
            "p99": 11.55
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
          "cacheHitRate": 0.9519050851113601,
          "streamCancellation": true,
          "throughput": {
            "p50": 131,
            "p75": 109,
            "p90": 89,
            "p95": 70,
            "p99": 31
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
          "cacheHitRate": 0.9547517613205161,
          "streamCancellation": true,
          "throughput": {
            "p50": 126,
            "p75": 100,
            "p90": 75,
            "p95": 67,
            "p99": 35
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
          "cacheHitRate": 0.9438974008341505,
          "streamCancellation": true,
          "throughput": {
            "p50": 122,
            "p75": 100,
            "p90": 78,
            "p95": 62,
            "p99": 34.44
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
          "cacheHitRate": 0.931034021751486,
          "streamCancellation": true,
          "throughput": {
            "p50": 79,
            "p75": 44,
            "p90": 29,
            "p95": 20,
            "p99": 8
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
          "cacheHitRate": 0.2155740409891098,
          "streamCancellation": true,
          "throughput": {
            "p50": 25.5,
            "p75": 20,
            "p90": 18,
            "p95": 17.85,
            "p99": 16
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
          "cacheHitRate": 0.3118978830122841,
          "streamCancellation": true,
          "throughput": {
            "p50": 33,
            "p75": 25,
            "p90": 19,
            "p95": 16,
            "p99": 10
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
          "cacheHitRate": 0.7828787915946477,
          "streamCancellation": true,
          "throughput": {
            "p50": 99,
            "p75": 82,
            "p90": 52.2,
            "p95": 38.6,
            "p99": 25.36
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
          "endpointId": "83aa329b-9ce3-4977-8b06-c0a1b6c7e05e",
          "cacheHitRate": 0.16309570336620258,
          "streamCancellation": false,
          "throughput": {
            "p50": 80.5,
            "p75": 47,
            "p90": 17,
            "p95": 12,
            "p99": 8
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
          "cacheHitRate": 0.18976668544994985,
          "streamCancellation": false,
          "throughput": {
            "p50": 265,
            "p75": 224,
            "p90": 163.4,
            "p95": 138,
            "p99": 85.04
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
          "cacheHitRate": 0.9265158334098966,
          "streamCancellation": false,
          "throughput": {
            "p50": 117,
            "p75": 71,
            "p90": 42,
            "p95": 32,
            "p99": 19.87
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
          "cacheHitRate": 0.287027719724529,
          "streamCancellation": true,
          "throughput": {
            "p50": 59,
            "p75": 49,
            "p90": 42,
            "p95": 37,
            "p99": 31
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
          "cacheHitRate": 0.8674662663720822,
          "streamCancellation": true,
          "throughput": {
            "p50": 103,
            "p75": 88,
            "p90": 69.8,
            "p95": 57,
            "p99": 43.24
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
          "cacheHitRate": 0.6851585305008111,
          "streamCancellation": true,
          "throughput": {
            "p50": 44,
            "p75": 36.25,
            "p90": 31,
            "p95": 28,
            "p99": 24.53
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
          "cacheHitRate": 0.9433417516416075,
          "streamCancellation": true,
          "throughput": {
            "p50": 37,
            "p75": 33,
            "p90": 28,
            "p95": 23,
            "p99": 14.04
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
          "cacheHitRate": 0.8659317460863156,
          "streamCancellation": true,
          "throughput": {
            "p50": 162,
            "p75": 119,
            "p90": 86.4,
            "p95": 63.35,
            "p99": 38.16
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
          "cacheHitRate": 0.842677613877801,
          "streamCancellation": true,
          "throughput": {
            "p50": 29,
            "p75": 25,
            "p90": 21,
            "p95": 18,
            "p99": 16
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
          "cacheHitRate": 0.9332907082018956,
          "streamCancellation": false,
          "throughput": {
            "p50": 119,
            "p75": 57.75,
            "p90": 34.7,
            "p95": 21.35,
            "p99": 13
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
          "cacheHitRate": 0.662979566686285,
          "streamCancellation": false,
          "throughput": {
            "p50": 32,
            "p75": 26,
            "p90": 17.8,
            "p95": 15,
            "p99": 12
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
          "cacheHitRate": 0.092303564241313,
          "streamCancellation": true,
          "throughput": {
            "p50": 86,
            "p75": 65,
            "p90": 53.7,
            "p95": 47.35,
            "p99": 42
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
          "cacheHitRate": 0.9414821766397539,
          "streamCancellation": true,
          "throughput": {
            "p50": 61,
            "p75": 45,
            "p90": 30,
            "p95": 22,
            "p99": 12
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
          "cacheHitRate": 0.7927327221471392,
          "streamCancellation": true,
          "throughput": {
            "p50": 122,
            "p75": 87,
            "p90": 71.5,
            "p95": 61.5,
            "p99": 32.1
          }
        }
      ]
    },
    {
      "id": "deepseek/deepseek-v4-pro-0813",
      "name": "DeepSeek V4 Pro 0813",
      "rank": 18,
      "volume": "744B",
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
          "endpointId": "7c95abfd-8b25-4b0e-9593-133c65327763",
          "cacheHitRate": 0.7319839659414871,
          "streamCancellation": true,
          "throughput": {
            "p50": 116,
            "p75": 96,
            "p90": 78,
            "p95": 63,
            "p99": 37.91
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
          "endpointId": "ad29d296-177b-42da-8d62-dd507d9ec1be",
          "cacheHitRate": 0.8153888783775552,
          "streamCancellation": true,
          "throughput": {
            "p50": 96,
            "p75": 74,
            "p90": 60,
            "p95": 50,
            "p99": 28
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
          "endpointId": "9469918e-687e-4536-ad5e-cff40023919c",
          "cacheHitRate": 0.7042309459107915,
          "streamCancellation": true,
          "throughput": {
            "p50": 97,
            "p75": 83,
            "p90": 72,
            "p95": 66,
            "p99": 47.46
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
          "endpointId": "a040a5d7-5f1a-416e-bc79-f4b86d692ba5",
          "cacheHitRate": 0.6988907293786468,
          "streamCancellation": true,
          "throughput": {
            "p50": 49,
            "p75": 43,
            "p90": 32,
            "p95": 28,
            "p99": 23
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
          "cacheHitRate": 0.7465128312644345,
          "streamCancellation": true,
          "throughput": {
            "p50": 32,
            "p75": 26,
            "p90": 23,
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
          "endpointId": "3b1b0465-08e5-4144-9b29-24eb9e7d572d",
          "cacheHitRate": 0.8769669726843654,
          "streamCancellation": true,
          "throughput": {
            "p50": 59,
            "p75": 43,
            "p90": 32,
            "p95": 28,
            "p99": 24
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
          "endpointId": "14acca78-ab55-4cb7-9886-89b36739b35f",
          "cacheHitRate": 0.5181781359244604,
          "streamCancellation": true,
          "throughput": {
            "p50": 42,
            "p75": 33,
            "p90": 27,
            "p95": 21,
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
          "endpointId": "8c1a21b1-037c-4f76-a5b4-63929a2c1af5",
          "cacheHitRate": 0.9261766442306266,
          "streamCancellation": false,
          "throughput": {
            "p50": 91,
            "p75": 50.75,
            "p90": 30.6,
            "p95": 19.2,
            "p99": 13.47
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
          "cacheHitRate": 0.9748625850230944,
          "streamCancellation": false,
          "throughput": {
            "p50": 40,
            "p75": 35,
            "p90": 27,
            "p95": 22,
            "p99": 18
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
          "cacheHitRate": 0.6065017681051107,
          "streamCancellation": true,
          "throughput": {
            "p50": 57.5,
            "p75": 50,
            "p90": 44,
            "p95": 41,
            "p99": 35.85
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
          "cacheHitRate": 0.8019718707461109,
          "streamCancellation": true,
          "throughput": {
            "p50": 55,
            "p75": 36,
            "p90": 22,
            "p95": 17,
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
          "status": -5,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "15560c07-2edc-40a6-b5ee-30819e66728a",
          "streamCancellation": true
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
          "cacheHitRate": 0.24982244064092202,
          "streamCancellation": true,
          "throughput": {
            "p50": 74,
            "p75": 59,
            "p90": 48,
            "p95": 44,
            "p99": 34.63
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
          "cacheHitRate": 0.8399610694373332,
          "streamCancellation": false,
          "throughput": {
            "p50": 44,
            "p75": 36,
            "p90": 24,
            "p95": 20,
            "p99": 15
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
          "cacheHitRate": 0.8926451587945393,
          "streamCancellation": false,
          "throughput": {
            "p50": 69,
            "p75": 54,
            "p90": 40.7,
            "p95": 31,
            "p99": 12.34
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
          "cacheHitRate": 0.7241076250604099,
          "streamCancellation": true,
          "throughput": {
            "p50": 63,
            "p75": 56,
            "p90": 48.1,
            "p95": 41.05,
            "p99": 26.87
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
          "cacheHitRate": 0.550354652136706,
          "streamCancellation": true,
          "throughput": {
            "p50": 84,
            "p75": 67,
            "p90": 52,
            "p95": 43,
            "p99": 25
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
          "cacheHitRate": 0.6394220370122183,
          "streamCancellation": true,
          "throughput": {
            "p50": 82,
            "p75": 67,
            "p90": 60,
            "p95": 56,
            "p99": 42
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
          "cacheHitRate": 0.3483451428686375,
          "streamCancellation": false,
          "throughput": {
            "p50": 40,
            "p75": 28,
            "p90": 24,
            "p95": 22,
            "p99": 17.24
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
          "cacheHitRate": 0.7718504020564707,
          "streamCancellation": true,
          "throughput": {
            "p50": 66,
            "p75": 45,
            "p90": 28,
            "p95": 17,
            "p99": 3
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
          "cacheHitRate": 0.8545515920084061,
          "streamCancellation": true,
          "throughput": {
            "p50": 45,
            "p75": 31,
            "p90": 23,
            "p95": 20,
            "p99": 13.2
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
          "cacheHitRate": 0.8902855744963704,
          "streamCancellation": true,
          "throughput": {
            "p50": 83,
            "p75": 69,
            "p90": 54.2,
            "p95": 42.5,
            "p99": 32.34
          }
        }
      ]
    },
    {
      "id": "google/gemma-4-26b-a4b-it",
      "name": "Gemma 4 26B A4B",
      "rank": 19,
      "volume": "736B",
      "endpoints": [
        {
          "provider": "PrimeIntellect",
          "tag": "primeintellect/flex",
          "tier": "flex",
          "rates": [
            0.045,
            0.022,
            0.161
          ],
          "status": 0,
          "quantization": "bf16",
          "privacy": "private",
          "endpointId": "d3ca3fc3-c859-4c86-8751-8b39349e85d5",
          "cacheHitRate": 0.2806574233592647,
          "streamCancellation": false,
          "throughput": {
            "p50": 114,
            "p75": 88,
            "p90": 65.4,
            "p95": 53.2,
            "p99": 30.72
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
          "endpointId": "0e9b72a2-e1eb-45bd-adc5-81f0f31e185f",
          "cacheHitRate": 0.05250000716162421,
          "streamCancellation": false,
          "throughput": {
            "p50": 69,
            "p75": 56,
            "p90": 38,
            "p95": 29,
            "p99": 20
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
          "endpointId": "c8598ff0-05b9-4d36-ac6c-e2e7b848322a",
          "cacheHitRate": 0.11761715390089028,
          "streamCancellation": true,
          "throughput": {
            "p50": 94,
            "p75": 68,
            "p90": 52,
            "p95": 44,
            "p99": 27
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
          "cacheHitRate": 0.2219582756571518,
          "streamCancellation": false,
          "throughput": {
            "p50": 144,
            "p75": 109,
            "p90": 82,
            "p95": 71,
            "p99": 55.91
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
          "cacheHitRate": 0.2040633808722614,
          "streamCancellation": true,
          "throughput": {
            "p50": 127,
            "p75": 95,
            "p90": 69.5,
            "p95": 52.25,
            "p99": 34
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
            "p50": 62,
            "p75": 50,
            "p90": 40,
            "p95": 34.55,
            "p99": 23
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
          "endpointId": "a40c0765-b206-48bb-83bd-0be51924144d",
          "cacheHitRate": 0.1561516205506141,
          "streamCancellation": true,
          "throughput": {
            "p50": 137,
            "p75": 90,
            "p90": 68,
            "p95": 60,
            "p99": 48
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
          "cacheHitRate": 0.32368903015306566,
          "streamCancellation": true,
          "throughput": {
            "p50": 134,
            "p75": 106,
            "p90": 78,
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
          "endpointId": "e2a16fa6-1f65-413e-9ecb-93901089ddb1",
          "cacheHitRate": 0.06597379588591365,
          "streamCancellation": true,
          "throughput": {
            "p50": 56,
            "p75": 50,
            "p90": 43,
            "p95": 38,
            "p99": 30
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
          "cacheHitRate": 0.01774169769871301,
          "streamCancellation": false,
          "throughput": {
            "p50": 97,
            "p75": 60,
            "p90": 26,
            "p95": 15,
            "p99": 5.91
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
          "cacheHitRate": 0.08912374360551818,
          "streamCancellation": true,
          "throughput": {
            "p50": 72,
            "p75": 49.5,
            "p90": 38.4,
            "p95": 29.7,
            "p99": 23.08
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
          "cacheHitRate": 0.22103668256447137,
          "streamCancellation": true,
          "throughput": {
            "p50": 81,
            "p75": 68,
            "p90": 56,
            "p95": 47,
            "p99": 26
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
          "cacheHitRate": 0.17907387333823963,
          "streamCancellation": false,
          "throughput": {
            "p50": 75.5,
            "p75": 44.25,
            "p90": 34,
            "p95": 31.3,
            "p99": 24.26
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
          "cacheHitRate": 0.5794665610069303,
          "streamCancellation": false,
          "throughput": {
            "p50": 41,
            "p75": 31,
            "p90": 25,
            "p95": 22,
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
          "endpointId": "eac29777-0f72-443c-82a3-98f8fba63016",
          "cacheHitRate": 0.11701812697413495,
          "streamCancellation": false,
          "throughput": {
            "p50": 111,
            "p75": 81.25,
            "p90": 57,
            "p95": 32.25,
            "p99": 8.7
          }
        }
      ]
    },
    {
      "id": "qwen/qwen3.8-27b",
      "name": "Qwen3.8 27B",
      "rank": 20,
      "volume": "734B",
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
          "cacheHitRate": 0.5418431813405357,
          "streamCancellation": false,
          "throughput": {
            "p50": 44,
            "p75": 35,
            "p90": 24,
            "p95": 12,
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
          "endpointId": "864c5d5b-af7f-4dda-a797-eb7d1e566f2f",
          "cacheHitRate": 0.7150548788097584,
          "streamCancellation": true,
          "throughput": {
            "p50": 38,
            "p75": 31,
            "p90": 25,
            "p95": 19,
            "p99": 5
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
          "cacheHitRate": 0.8715816251788573,
          "streamCancellation": true,
          "throughput": {
            "p50": 52,
            "p75": 38,
            "p90": 28,
            "p95": 22.5,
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
          "endpointId": "360e373e-d445-4de9-ae30-e33d6198715b",
          "cacheHitRate": 0.6792673060738497,
          "streamCancellation": true,
          "throughput": {
            "p50": 61,
            "p75": 50,
            "p90": 28,
            "p95": 6,
            "p99": 4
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
          "cacheHitRate": 0.9401776818961695,
          "streamCancellation": true,
          "throughput": {
            "p50": 126,
            "p75": 91,
            "p90": 62.2,
            "p95": 45.2,
            "p99": 21.52
          }
        },
        {
          "provider": "PrimeIntellect",
          "tag": "primeintellect/flex",
          "tier": "flex",
          "rates": [
            0.044,
            0.037,
            1.445
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "3b527ad0-c5e2-4b70-a913-8774d5b1a887",
          "cacheHitRate": 0.6757403658109612,
          "streamCancellation": false,
          "throughput": {
            "p50": 205,
            "p75": 167,
            "p90": 137,
            "p95": 112.45,
            "p99": 50.46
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
          "cacheHitRate": 0.706499861349873,
          "streamCancellation": true,
          "throughput": {
            "p50": 375.5,
            "p75": 162,
            "p90": 106,
            "p95": 91,
            "p99": 68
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
          "cacheHitRate": 0.8399116404738886,
          "streamCancellation": false,
          "throughput": {
            "p50": 134,
            "p75": 116,
            "p90": 97,
            "p95": 85,
            "p99": 61.8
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
          "cacheHitRate": 0.6954862966539732,
          "streamCancellation": false,
          "throughput": {
            "p50": 119,
            "p75": 75,
            "p90": 62,
            "p95": 57.75,
            "p99": 42.15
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
          "cacheHitRate": 0.11427746693444027,
          "streamCancellation": true,
          "throughput": {
            "p50": 78,
            "p75": 70,
            "p90": 56,
            "p95": 53.15,
            "p99": 46.83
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
          "cacheHitRate": 0.7217405212765768,
          "streamCancellation": false,
          "throughput": {
            "p50": 108,
            "p75": 86,
            "p90": 63,
            "p95": 49,
            "p99": 31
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
          "cacheHitRate": 0.682558112049852,
          "streamCancellation": true,
          "throughput": {
            "p50": 52,
            "p75": 47,
            "p90": 41,
            "p95": 37,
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
          "cacheHitRate": 0.10795889417193652,
          "streamCancellation": true,
          "throughput": {
            "p50": 71,
            "p75": 63.5,
            "p90": 51.8,
            "p95": 47.2,
            "p99": 38.32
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
          "endpointId": "20f01041-8f57-482c-adc3-3f3e5feff1cd",
          "cacheHitRate": 0.7360806458004747,
          "streamCancellation": true,
          "throughput": {
            "p50": 176.5,
            "p75": 142.25,
            "p90": 118.3,
            "p95": 99,
            "p99": 59.23
          }
        },
        {
          "provider": "PrimeIntellect",
          "tag": "primeintellect/fp8",
          "tier": null,
          "rates": [
            0.221,
            0.046,
            2.022
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "a5d87341-6ae9-4c73-94c3-447f3c3b6373",
          "cacheHitRate": 0.05444701582382013,
          "streamCancellation": false,
          "throughput": {
            "p50": 150,
            "p75": 88,
            "p90": 57,
            "p95": 40,
            "p99": 11.69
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
          "cacheHitRate": 0.38113611659110563,
          "streamCancellation": true,
          "throughput": {
            "p50": 37,
            "p75": 33,
            "p90": 28,
            "p95": 25,
            "p99": 15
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
          "cacheHitRate": 0.29638604418189907,
          "streamCancellation": true,
          "throughput": {
            "p50": 89,
            "p75": 58.25,
            "p90": 32,
            "p95": 27,
            "p99": 17.33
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
          "cacheHitRate": 0.7436830133126655,
          "streamCancellation": true,
          "throughput": {
            "p50": 95,
            "p75": 73,
            "p90": 55,
            "p95": 45.25,
            "p99": 25.15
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
          "cacheHitRate": 0.016809182015676064,
          "streamCancellation": false,
          "throughput": {
            "p50": 22,
            "p75": 16,
            "p90": 6,
            "p95": 4,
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
          "cacheHitRate": 0.811728857108438,
          "streamCancellation": false,
          "throughput": {
            "p50": 68,
            "p75": 49,
            "p90": 33.3,
            "p95": 21,
            "p99": 11.63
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
          "cacheHitRate": 0.9458450038417954,
          "streamCancellation": false,
          "throughput": {
            "p50": 190,
            "p75": 141,
            "p90": 98,
            "p95": 79,
            "p99": 43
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
          "cacheHitRate": 0.15141907367593913,
          "streamCancellation": false,
          "throughput": {
            "p50": 162,
            "p75": 111,
            "p90": 72,
            "p95": 53,
            "p99": 23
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
            "p50": 32.5,
            "p75": 23,
            "p90": 15.9,
            "p95": 11.45,
            "p99": 8.09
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
          "endpointId": "15086968-df2f-4d69-86bb-c74c31644bb6",
          "cacheHitRate": 0.2666961863932751,
          "streamCancellation": true,
          "throughput": {
            "p50": 236,
            "p75": 150,
            "p90": 82.4,
            "p95": 58,
            "p99": 34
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
          "cacheHitRate": 0.4376337056927776,
          "streamCancellation": true,
          "throughput": {
            "p50": 1726,
            "p75": 706.5,
            "p90": 341.8,
            "p95": 168.6,
            "p99": 105.54
          }
        }
      ]
    },
    {
      "id": "xiaomi/mimo-v2.6-pro",
      "name": "MiMo-V2.6-Pro",
      "rank": 21,
      "volume": "732B",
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
          "cacheHitRate": 0.5649740370312961,
          "streamCancellation": true,
          "throughput": {
            "p50": 46,
            "p75": 32,
            "p90": 22,
            "p95": 18,
            "p99": 10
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
          "cacheHitRate": 0.8969864191969508,
          "streamCancellation": false,
          "throughput": {
            "p50": 36,
            "p75": 30,
            "p90": 23,
            "p95": 19,
            "p99": 11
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
          "cacheHitRate": 0.942169347448152,
          "streamCancellation": false,
          "throughput": {
            "p50": 121,
            "p75": 87,
            "p90": 56,
            "p95": 40,
            "p99": 21
          }
        }
      ]
    },
    {
      "id": "thinkingmachines/inkling-2-small",
      "name": "Inkling 2 Small",
      "rank": 22,
      "volume": "678B",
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
          "cacheHitRate": 0.979426948339767,
          "streamCancellation": false,
          "throughput": {
            "p50": 125,
            "p75": 90,
            "p90": 67,
            "p95": 55,
            "p99": 43.14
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
          "cacheHitRate": 0.9654653989158083,
          "streamCancellation": false,
          "throughput": {
            "p50": 123,
            "p75": 86,
            "p90": 55,
            "p95": 41,
            "p99": 23.2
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
          "cacheHitRate": 0.968202409201908,
          "streamCancellation": true,
          "throughput": {
            "p50": 119,
            "p75": 71,
            "p90": 38.9,
            "p95": 28,
            "p99": 13.99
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
          "status": -2,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "20d97dcb-e388-4982-898f-6093d42edc1b",
          "cacheHitRate": 0.9749145751406164,
          "streamCancellation": false,
          "throughput": {
            "p50": 144,
            "p75": 112,
            "p90": 89.6,
            "p95": 71.8,
            "p99": 48.76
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
          "cacheHitRate": 0.9333349370616705,
          "streamCancellation": true,
          "throughput": {
            "p50": 156,
            "p75": 117,
            "p90": 82,
            "p95": 57,
            "p99": 21.24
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
          "cacheHitRate": 0.9630187601014043,
          "streamCancellation": false,
          "throughput": {
            "p50": 14.5,
            "p75": 5,
            "p90": 4,
            "p95": 3,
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
          "cacheHitRate": 0.9185610581422862,
          "streamCancellation": true,
          "throughput": {
            "p50": 169,
            "p75": 112,
            "p90": 72.1,
            "p95": 49.05,
            "p99": 11.81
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
          "endpointId": "08ab65a7-9311-4af8-91c9-572b78619d03",
          "cacheHitRate": 0.9721378655469518,
          "streamCancellation": true,
          "throughput": {
            "p50": 208,
            "p75": 126.25,
            "p90": 65.9,
            "p95": 46,
            "p99": 26.09
          }
        }
      ]
    },
    {
      "id": "deepseek/deepseek-v4-pro",
      "name": "DeepSeek V4 Pro 0423",
      "rank": 23,
      "volume": "674B",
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
          "endpointId": "48f7c1a9-3b0c-4f31-a55b-4650d37e35f3",
          "cacheHitRate": 0.8507995953151848,
          "streamCancellation": true,
          "throughput": {
            "p50": 58,
            "p75": 50,
            "p90": 39,
            "p95": 34,
            "p99": 27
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
          "endpointId": "b3598fb1-4093-4373-93ec-4c671abaf943",
          "cacheHitRate": 0.8547077053475063,
          "streamCancellation": true,
          "throughput": {
            "p50": 42,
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
          "endpointId": "2ea81970-3427-4ca6-a707-824832e58904",
          "cacheHitRate": 0.8334740280996374,
          "streamCancellation": true,
          "throughput": {
            "p50": 81,
            "p75": 41,
            "p90": 24,
            "p95": 19,
            "p99": 11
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
          "cacheHitRate": 0.6053260881430694,
          "streamCancellation": false,
          "throughput": {
            "p50": 40,
            "p75": 35,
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
          "endpointId": "704e044d-eeb4-468d-902d-ac25b913bdb9",
          "cacheHitRate": 0.7972736457934386,
          "streamCancellation": true,
          "throughput": {
            "p50": 43,
            "p75": 32,
            "p90": 26,
            "p95": 21.2,
            "p99": 14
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
          "cacheHitRate": 0.6534549438648868,
          "streamCancellation": true,
          "throughput": {
            "p50": 59,
            "p75": 49,
            "p90": 41,
            "p95": 36,
            "p99": 30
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
          "cacheHitRate": 0.6826359560630633,
          "streamCancellation": true,
          "throughput": {
            "p50": 56,
            "p75": 45,
            "p90": 36,
            "p95": 31,
            "p99": 15.36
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
          "cacheHitRate": 0.7184786903892348,
          "streamCancellation": false,
          "throughput": {
            "p50": 40,
            "p75": 35,
            "p90": 29,
            "p95": 26,
            "p99": 19.61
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
          "cacheHitRate": 0.8795796823406533,
          "streamCancellation": false,
          "throughput": {
            "p50": 38,
            "p75": 36,
            "p90": 32.2,
            "p95": 29,
            "p99": 25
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
          "cacheHitRate": 0.3656263904722003,
          "streamCancellation": true,
          "throughput": {
            "p50": 60,
            "p75": 48,
            "p90": 35,
            "p95": 28.45,
            "p99": 16.18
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
          "cacheHitRate": 0.837578045251288,
          "streamCancellation": true,
          "throughput": {
            "p50": 70,
            "p75": 49,
            "p90": 37,
            "p95": 31,
            "p99": 16.01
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
          "cacheHitRate": 0.8036960319815128,
          "streamCancellation": true,
          "throughput": {
            "p50": 50,
            "p75": 39,
            "p90": 32,
            "p95": 23,
            "p99": 11.54
          }
        }
      ]
    },
    {
      "id": "nvidia/nemotron-3.5-lightning:free",
      "name": "Nemotron 3.5 Lightning (free)",
      "rank": 24,
      "volume": "631B",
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
          "cacheHitRate": 0.8038550413138383,
          "streamCancellation": true,
          "throughput": {
            "p50": 98,
            "p75": 66,
            "p90": 41,
            "p95": 28,
            "p99": 7
          }
        }
      ]
    },
    {
      "id": "google/gemma-4-31b-it",
      "name": "Gemma 4 31B",
      "rank": 25,
      "volume": "625B",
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
          "endpointId": "3e3da00f-bda9-4758-9b95-0743c3b8c727",
          "cacheHitRate": 0.2189407779541858,
          "streamCancellation": false,
          "throughput": {
            "p50": 123.5,
            "p75": 80,
            "p90": 40,
            "p95": 25,
            "p99": 9.91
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
          "cacheHitRate": 0.5258176268141002,
          "streamCancellation": true,
          "throughput": {
            "p50": 65,
            "p75": 51,
            "p90": 38,
            "p95": 29,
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
          "cacheHitRate": 0.40653468667479337,
          "streamCancellation": true,
          "throughput": {
            "p50": 45,
            "p75": 37,
            "p90": 28,
            "p95": 23,
            "p99": 16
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
          "cacheHitRate": 0.6723920617702991,
          "streamCancellation": true,
          "throughput": {
            "p50": 23,
            "p75": 20,
            "p90": 16,
            "p95": 12,
            "p99": 6.46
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
          "cacheHitRate": 0.4166716020560082,
          "streamCancellation": false,
          "throughput": {
            "p50": 93,
            "p75": 72,
            "p90": 52,
            "p95": 41,
            "p99": 20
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
          "cacheHitRate": 0.4515925817433988,
          "streamCancellation": true,
          "throughput": {
            "p50": 61,
            "p75": 49,
            "p90": 38,
            "p95": 31,
            "p99": 14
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
          "endpointId": "443b1870-80be-434d-81f5-919b8d44d17e",
          "cacheHitRate": 0.39754718366212477,
          "streamCancellation": true,
          "throughput": {
            "p50": 52,
            "p75": 38,
            "p90": 28,
            "p95": 22,
            "p99": 15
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
          "cacheHitRate": 0.14938434152345564,
          "streamCancellation": true,
          "throughput": {
            "p50": 90,
            "p75": 64,
            "p90": 44,
            "p95": 33,
            "p99": 19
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
          "cacheHitRate": 0.30420611212207904,
          "streamCancellation": true,
          "throughput": {
            "p50": 44,
            "p75": 35,
            "p90": 26,
            "p95": 20,
            "p99": 13
          }
        },
        {
          "provider": "PrimeIntellect",
          "tag": "primeintellect/fp8",
          "tier": null,
          "rates": [
            0.154,
            0.077,
            0.258
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "ea26af86-c836-47ea-a693-ec01e27aa096",
          "cacheHitRate": 0.24927079046263537,
          "streamCancellation": false,
          "throughput": {
            "p50": 38,
            "p75": 23,
            "p90": 13,
            "p95": 11,
            "p99": 6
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
            "p50": 33,
            "p75": 25,
            "p90": 15,
            "p95": 13,
            "p99": 11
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
            "p50": 27,
            "p75": 15,
            "p90": 12,
            "p95": 10,
            "p99": 6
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
            "p50": 17,
            "p75": 12,
            "p90": 9,
            "p95": 7,
            "p99": 5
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
          "cacheHitRate": 0.4472257218091248,
          "streamCancellation": true,
          "throughput": {
            "p50": 137,
            "p75": 94,
            "p90": 72,
            "p95": 63,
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
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "ad20736d-3f92-4cff-8034-294555a8f6a6",
          "cacheHitRate": 0,
          "streamCancellation": false,
          "throughput": {
            "p50": 173,
            "p75": 117.75,
            "p90": 80.3,
            "p95": 58.15,
            "p99": 34.98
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
          "cacheHitRate": 0.5484758077811954,
          "streamCancellation": true,
          "throughput": {
            "p50": 240,
            "p75": 197,
            "p90": 161,
            "p95": 128,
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
          "status": -5,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "5cbbae78-c69d-4a66-94b4-159975f8634c",
          "cacheHitRate": 0.351035803233376,
          "streamCancellation": false,
          "throughput": {
            "p50": 58,
            "p75": 55,
            "p90": 47,
            "p95": 32.5,
            "p99": 14.5
          }
        }
      ]
    },
    {
      "id": "qwen/qwen3.6-35b-a3b",
      "name": "Qwen3.6 35B A3B",
      "rank": 26,
      "volume": "592B",
      "endpoints": [
        {
          "provider": "PrimeIntellect",
          "tag": "primeintellect/flex",
          "tier": "flex",
          "rates": [
            0.05,
            0.045,
            0.376
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "3c1cf9fa-ff00-42ec-8ee8-01b7d47f1b91",
          "cacheHitRate": 0.17745267632086195,
          "streamCancellation": false,
          "throughput": {
            "p50": 285,
            "p75": 144.5,
            "p90": 86.6,
            "p95": 62,
            "p99": 31.06
          }
        },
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
          "cacheHitRate": 0.1272598470521927,
          "streamCancellation": false,
          "throughput": {
            "p50": 45,
            "p75": 38,
            "p90": 32,
            "p95": 29,
            "p99": 19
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
          "cacheHitRate": 0.6917294818629358,
          "streamCancellation": true,
          "throughput": {
            "p50": 135,
            "p75": 94,
            "p90": 67,
            "p95": 57,
            "p99": 47.36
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
          "cacheHitRate": 0.4334927289284429,
          "streamCancellation": false,
          "throughput": {
            "p50": 125,
            "p75": 90.5,
            "p90": 68,
            "p95": 59,
            "p99": 35.36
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
          "cacheHitRate": 0.39568407240604964,
          "streamCancellation": true,
          "throughput": {
            "p50": 127,
            "p75": 118,
            "p90": 102,
            "p95": 81,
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
          "endpointId": "4b2c2cec-2b41-42d0-adf6-131c28558141",
          "cacheHitRate": 0.07757279717453312,
          "streamCancellation": true,
          "throughput": {
            "p50": 71,
            "p75": 64,
            "p90": 57,
            "p95": 52,
            "p99": 38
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
          "cacheHitRate": 0.2437684110459263,
          "streamCancellation": true,
          "throughput": {
            "p50": 151,
            "p75": 114,
            "p90": 78,
            "p95": 54,
            "p99": 32.68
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
          "cacheHitRate": 0.5469309053462491,
          "streamCancellation": true,
          "throughput": {
            "p50": 146,
            "p75": 121,
            "p90": 84.9,
            "p95": 56.9,
            "p99": 38.96
          }
        },
        {
          "provider": "PrimeIntellect",
          "tag": "primeintellect/fp8",
          "tier": null,
          "rates": [
            0.116,
            0.105,
            0.872
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "1c5860b5-80d6-41c5-aea6-70a8bdb7b694",
          "cacheHitRate": 0.37685573551286605,
          "streamCancellation": false,
          "throughput": {
            "p50": 231,
            "p75": 158,
            "p90": 105,
            "p95": 81.9,
            "p99": 50.98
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
          "cacheHitRate": 0.35847792945268153,
          "streamCancellation": true,
          "throughput": {
            "p50": 184.5,
            "p75": 152.75,
            "p90": 122.6,
            "p95": 96.45,
            "p99": 40.29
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
          "cacheHitRate": 0.33063571431868977,
          "streamCancellation": false,
          "throughput": {
            "p50": 391,
            "p75": 277.25,
            "p90": 165.6,
            "p95": 131.65,
            "p99": 84.3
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
            "p50": 30,
            "p75": 12,
            "p90": 4,
            "p95": 3,
            "p99": 3
          }
        }
      ]
    },
    {
      "id": "thinkingmachines/inkling-2-mini",
      "name": "Inkling 2 Mini",
      "rank": 27,
      "volume": "562B",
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
          "endpointId": "38496bf2-cd9b-44a3-a49d-fdc850780cef",
          "cacheHitRate": 0.7492882440037387,
          "streamCancellation": false,
          "throughput": {
            "p50": 43,
            "p75": 29,
            "p90": 21,
            "p95": 16,
            "p99": 7.94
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
          "cacheHitRate": 0.9077799763612844,
          "streamCancellation": false,
          "throughput": {
            "p50": 50,
            "p75": 33.5,
            "p90": 25,
            "p95": 22,
            "p99": 18.38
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
          "cacheHitRate": 0.9402068791874115,
          "streamCancellation": false,
          "throughput": {
            "p50": 128,
            "p75": 90,
            "p90": 65,
            "p95": 51.55,
            "p99": 22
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
          "cacheHitRate": 0.7786843243282858,
          "streamCancellation": true,
          "throughput": {
            "p50": 352,
            "p75": 253,
            "p90": 176.4,
            "p95": 120,
            "p99": 75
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
          "endpointId": "79706ebb-13e8-4c8e-9a54-8c0d406c0f70",
          "cacheHitRate": 0.9166570361833899,
          "streamCancellation": true,
          "throughput": {
            "p50": 69.5,
            "p75": 51,
            "p90": 29,
            "p95": 14,
            "p99": 4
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
          "cacheHitRate": 0.8945349489979779,
          "streamCancellation": false,
          "throughput": {
            "p50": 246,
            "p75": 164,
            "p90": 94,
            "p95": 64.65,
            "p99": 41.73
          }
        }
      ]
    },
    {
      "id": "mistralai/mistral-nemo",
      "name": "Mistral Nemo",
      "rank": 28,
      "volume": "431B",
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
          "endpointId": "3a7bd110-77e6-43b7-aa15-c18f1f68feb8",
          "cacheHitRate": 0.48487217292007945,
          "streamCancellation": true,
          "throughput": {
            "p50": 56,
            "p75": 46,
            "p90": 38,
            "p95": 33,
            "p99": 20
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
            "p50": 34,
            "p75": 29,
            "p90": 22,
            "p95": 15.8,
            "p99": 13.16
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
            "p50": 33,
            "p75": 29,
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
          "cacheHitRate": 0.5176918910296425,
          "streamCancellation": false,
          "throughput": {
            "p50": 42,
            "p75": 35,
            "p90": 26,
            "p95": 17,
            "p99": 8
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
          "status": -5,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "0e9c6d0e-d8d9-4bdb-a33c-e54a7d3dfb4e",
          "cacheHitRate": 0.1373372344824524,
          "streamCancellation": true,
          "throughput": {
            "p50": 20,
            "p75": 16,
            "p90": 12,
            "p95": 9.75,
            "p99": 3.75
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
          "cacheHitRate": 0.7619661125022692,
          "streamCancellation": false,
          "throughput": {
            "p50": 98,
            "p75": 78,
            "p90": 60,
            "p95": 49.2,
            "p99": 21
          }
        }
      ]
    },
    {
      "id": "minimax/minimax-m3",
      "name": "MiniMax M3",
      "rank": 29,
      "volume": "425B",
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
          "cacheHitRate": 0.8416437454535604,
          "streamCancellation": true,
          "throughput": {
            "p50": 31,
            "p75": 19.75,
            "p90": 8,
            "p95": 4.75,
            "p99": 3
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
          "cacheHitRate": 0.8445220734407166,
          "streamCancellation": true,
          "throughput": {
            "p50": 175,
            "p75": 114,
            "p90": 79,
            "p95": 63,
            "p99": 40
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
          "cacheHitRate": 0.5634499728558883,
          "streamCancellation": true,
          "throughput": {
            "p50": 47,
            "p75": 39,
            "p90": 25,
            "p95": 14,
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
          "endpointId": "54f0ed93-658b-4143-ba10-65f20bf0da95",
          "cacheHitRate": 0.8261618759425476,
          "streamCancellation": true,
          "throughput": {
            "p50": 41,
            "p75": 28,
            "p90": 12,
            "p95": 7,
            "p99": 2.75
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
          "cacheHitRate": 0.8092207456285655,
          "streamCancellation": true,
          "throughput": {
            "p50": 129,
            "p75": 94,
            "p90": 61.2,
            "p95": 46,
            "p99": 26.24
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
          "cacheHitRate": 0.749658798222279,
          "streamCancellation": true,
          "throughput": {
            "p50": 135,
            "p75": 107,
            "p90": 83,
            "p95": 54.25,
            "p99": 26.15
          }
        }
      ]
    },
    {
      "id": "openai/gpt-oss-120b",
      "name": "gpt-oss-120b",
      "rank": 30,
      "volume": "383B",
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
          "cacheHitRate": 0.2419376167313474,
          "streamCancellation": true,
          "throughput": {
            "p50": 28,
            "p75": 22,
            "p90": 18,
            "p95": 15,
            "p99": 9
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
          "cacheHitRate": 0.8901695634507543,
          "streamCancellation": true,
          "throughput": {
            "p50": 13,
            "p75": 12,
            "p90": 11,
            "p95": 11,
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
          "cacheHitRate": 0.11285203760244587,
          "streamCancellation": true,
          "throughput": {
            "p50": 65,
            "p75": 55,
            "p90": 47,
            "p95": 42,
            "p99": 34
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
          "cacheHitRate": 0.16882199303898004,
          "streamCancellation": true,
          "throughput": {
            "p50": 45,
            "p75": 40,
            "p90": 34,
            "p95": 30,
            "p99": 24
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
          "cacheHitRate": 0.3789176466154704,
          "streamCancellation": true,
          "throughput": {
            "p50": 39,
            "p75": 31,
            "p90": 24,
            "p95": 21.55,
            "p99": 17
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
          "cacheHitRate": 0.49297195085003365,
          "streamCancellation": true,
          "throughput": {
            "p50": 210,
            "p75": 177,
            "p90": 151,
            "p95": 135,
            "p99": 101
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
          "cacheHitRate": 0.6083310061489668,
          "streamCancellation": true,
          "throughput": {
            "p50": 57,
            "p75": 51,
            "p90": 44,
            "p95": 39,
            "p99": 30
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
          "cacheHitRate": 0.21207225785901873,
          "streamCancellation": true,
          "throughput": {
            "p50": 89,
            "p75": 74.75,
            "p90": 61,
            "p95": 55.75,
            "p99": 42.75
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
          "cacheHitRate": 0.4924397952568857,
          "streamCancellation": false,
          "throughput": {
            "p50": 223,
            "p75": 194,
            "p90": 162.1,
            "p95": 139,
            "p99": 97.91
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
          "cacheHitRate": 0.5103730186457024,
          "streamCancellation": true,
          "throughput": {
            "p50": 212,
            "p75": 181,
            "p90": 152,
            "p95": 135,
            "p99": 103.58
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
          "cacheHitRate": 0.5580116393547155,
          "streamCancellation": true,
          "throughput": {
            "p50": 209,
            "p75": 179,
            "p90": 151,
            "p95": 135,
            "p99": 107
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
          "cacheHitRate": 0.43540720402679695,
          "streamCancellation": true,
          "throughput": {
            "p50": 164.5,
            "p75": 127,
            "p90": 97,
            "p95": 86,
            "p99": 67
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
            "p50": 223.5,
            "p75": 161.5,
            "p90": 72.8,
            "p95": 40.45,
            "p99": 22.69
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
            "p50": 178,
            "p75": 141,
            "p90": 112,
            "p95": 98.8,
            "p99": 74.49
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
          "cacheHitRate": 0.900164485103632,
          "streamCancellation": false,
          "throughput": {
            "p50": 238.5,
            "p75": 207,
            "p90": 176,
            "p95": 144,
            "p99": 106.57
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
            "p50": 295.5,
            "p75": 223.25,
            "p90": 179,
            "p95": 135.65,
            "p99": 80.86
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
            "p50": 59,
            "p75": 42.5,
            "p90": 30.1,
            "p95": 29.55,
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
          "endpointId": "c7cc0654-cfe3-4531-bd8a-68cd162ba020",
          "cacheHitRate": 0.4803817336169633,
          "streamCancellation": true,
          "throughput": {
            "p50": 134,
            "p75": 126,
            "p90": 116.4,
            "p95": 112.6,
            "p99": 104.4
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
          "endpointId": "900c5273-4931-4e9f-bb52-57935dd154b4",
          "cacheHitRate": 0.3764293577551996,
          "streamCancellation": false,
          "throughput": {
            "p50": 379,
            "p75": 311,
            "p90": 232,
            "p95": 179,
            "p99": 99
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
          "cacheHitRate": 0.40989204842335397,
          "streamCancellation": true,
          "throughput": {
            "p50": 167,
            "p75": 146,
            "p90": 119.2,
            "p95": 104.5,
            "p99": 79.34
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
          "cacheHitRate": 0.5781795134409898,
          "streamCancellation": false,
          "throughput": {
            "p50": 152,
            "p75": 128,
            "p90": 103,
            "p95": 92.05,
            "p99": 34.71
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
          "cacheHitRate": 0.5338446062018524,
          "streamCancellation": true,
          "throughput": {
            "p50": 972.5,
            "p75": 717.75,
            "p90": 505.1,
            "p95": 374.55,
            "p99": 199
          }
        }
      ]
    },
    {
      "id": "deepseek/deepseek-v3.2",
      "name": "DeepSeek V3.2",
      "rank": 31,
      "volume": "296B",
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
          "cacheHitRate": 0.6201469576517927,
          "streamCancellation": false,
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
          "endpointId": "25415f3d-51aa-4d10-b465-dafe06e06d26",
          "cacheHitRate": 0.5592947173485711,
          "streamCancellation": true,
          "throughput": {
            "p50": 29,
            "p75": 24,
            "p90": 20,
            "p95": 17,
            "p99": 12.18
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
          "cacheHitRate": 0.7252131875082476,
          "streamCancellation": true,
          "throughput": {
            "p50": 30,
            "p75": 25,
            "p90": 20,
            "p95": 18,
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
          "cacheHitRate": 0.6626486283115258,
          "streamCancellation": true,
          "throughput": {
            "p50": 39,
            "p75": 32,
            "p90": 26,
            "p95": 23,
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
          "endpointId": "79268b39-fdd2-49ae-bdfc-ef3af90f0c3c",
          "cacheHitRate": 0.5004630342942379,
          "streamCancellation": true,
          "throughput": {
            "p50": 50,
            "p75": 35,
            "p90": 19,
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
      "volume": "193B",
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
          "cacheHitRate": 0.5997557018475091,
          "streamCancellation": false,
          "throughput": {
            "p50": 43,
            "p75": 33,
            "p90": 24,
            "p95": 19,
            "p99": 13
          }
        }
      ]
    },
    {
      "id": "nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free",
      "name": "Nemotron 3 Nano Omni (free)",
      "rank": 33,
      "volume": "188B",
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
          "cacheHitRate": 0.7470295204290076,
          "streamCancellation": true,
          "throughput": {
            "p50": 98,
            "p75": 69,
            "p90": 45,
            "p95": 33,
            "p99": 10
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
          "endpointId": "e5149726-1456-4cba-8f55-2fd44345af51",
          "cacheHitRate": 0.27183296437219023,
          "streamCancellation": false,
          "throughput": {
            "p50": 84,
            "p75": 59,
            "p90": 35,
            "p95": 23,
            "p99": 10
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
          "cacheHitRate": 0.5097942530565012,
          "streamCancellation": true,
          "throughput": {
            "p50": 80,
            "p75": 59,
            "p90": 41,
            "p95": 33,
            "p99": 22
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
          "cacheHitRate": 0.38130599139968874,
          "streamCancellation": true,
          "throughput": {
            "p50": 108,
            "p75": 90,
            "p90": 79,
            "p95": 61,
            "p99": 32.04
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
          "cacheHitRate": 0.15033662038917553,
          "streamCancellation": true,
          "throughput": {
            "p50": 240,
            "p75": 208,
            "p90": 180,
            "p95": 162,
            "p99": 113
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
          "cacheHitRate": 0.35748122471603433,
          "streamCancellation": true,
          "throughput": {
            "p50": 89,
            "p75": 69,
            "p90": 48,
            "p95": 31,
            "p99": 13.05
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
          "cacheHitRate": 0.36806985352482197,
          "streamCancellation": true,
          "throughput": {
            "p50": 70,
            "p75": 50,
            "p90": 36,
            "p95": 30,
            "p99": 21.99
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
            "p50": 67,
            "p75": 48.5,
            "p90": 33.4,
            "p95": 30.1,
            "p99": 13.44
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
            "p50": 185,
            "p75": 148,
            "p90": 119,
            "p95": 105,
            "p99": 75.69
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
            "p50": 303,
            "p75": 239,
            "p90": 182,
            "p95": 156,
            "p99": 105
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
          "endpointId": "60654a45-42cc-48ee-8b1d-47bd44d0ecb0",
          "cacheHitRate": 0.30605904518752913,
          "streamCancellation": false,
          "throughput": {
            "p50": 421,
            "p75": 275,
            "p90": 186,
            "p95": 144,
            "p99": 93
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
          "cacheHitRate": 0.41473354384971667,
          "streamCancellation": false,
          "throughput": {
            "p50": 209,
            "p75": 162,
            "p90": 124,
            "p95": 103,
            "p99": 48
          }
        }
      ]
    },
    {
      "id": "mistralai/mistral-large-4-0",
      "name": "Mistral Large 4",
      "rank": 35,
      "volume": "128B",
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
          "cacheHitRate": 0.9591054481244514,
          "streamCancellation": false,
          "throughput": {
            "p50": 92,
            "p75": 70,
            "p90": 47,
            "p95": 33,
            "p99": 13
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
          "endpointId": "844b115f-0b70-4262-a75f-4b8ae3e6ba2b",
          "cacheHitRate": 0.9274126316732972,
          "streamCancellation": false,
          "throughput": {
            "p50": 80,
            "p75": 47,
            "p90": 22.6,
            "p95": 16,
            "p99": 5
          }
        }
      ]
    },
    {
      "id": "dots-studio/dots-3-note-preview:free",
      "name": "Dots3-Note Preview (free)",
      "rank": 36,
      "volume": "126B",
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
          "endpointId": "28ebd5d9-ead0-4950-b885-42cc91eac251",
          "cacheHitRate": 0.5227991185175869,
          "streamCancellation": false,
          "throughput": {
            "p50": 101,
            "p75": 85,
            "p90": 68,
            "p95": 57,
            "p99": 39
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
          "cacheHitRate": 0.45032430823973496,
          "streamCancellation": true,
          "throughput": {
            "p50": 123,
            "p75": 85,
            "p90": 61,
            "p95": 49.55,
            "p99": 36
          }
        }
      ]
    },
    {
      "id": "nvidia/nemotron-3.5-super-vl",
      "name": "Nemotron 3.5 Super VL",
      "rank": 38,
      "volume": "113B",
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
          "cacheHitRate": 0.2663347328224466,
          "streamCancellation": false,
          "throughput": {
            "p50": 8,
            "p75": 6,
            "p90": 4,
            "p95": 4,
            "p99": 2.98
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
          "cacheHitRate": 0.6888652370247205,
          "streamCancellation": true,
          "throughput": {
            "p50": 166,
            "p75": 105,
            "p90": 79,
            "p95": 65,
            "p99": 50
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
          "cacheHitRate": 0.8716521518146703,
          "streamCancellation": false,
          "throughput": {
            "p50": 88.5,
            "p75": 52.5,
            "p90": 40.1,
            "p95": 34.15,
            "p99": 15.11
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
          "cacheHitRate": 0.8330484759693597,
          "streamCancellation": false,
          "throughput": {
            "p50": 106,
            "p75": 81.5,
            "p90": 65,
            "p95": 53.9,
            "p99": 11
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
          "cacheHitRate": 0.9452785637026112,
          "streamCancellation": true,
          "throughput": {
            "p50": 250,
            "p75": 142,
            "p90": 98,
            "p95": 81,
            "p99": 52.59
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
          "streamCancellation": false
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
          "cacheHitRate": 0.7610353753521443,
          "streamCancellation": true,
          "throughput": {
            "p50": 200,
            "p75": 113,
            "p90": 81,
            "p95": 68,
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
          "endpointId": "53e78594-2a96-4584-bc98-584e0508e436",
          "cacheHitRate": 0.8976859307003465,
          "streamCancellation": true,
          "throughput": {
            "p50": 192,
            "p75": 117,
            "p90": 83,
            "p95": 70,
            "p99": 52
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
          "cacheHitRate": 0.8039961916714323,
          "streamCancellation": true,
          "throughput": {
            "p50": 462,
            "p75": 327,
            "p90": 196.6,
            "p95": 162.4,
            "p99": 151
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
          "cacheHitRate": 0.7664669818827664,
          "streamCancellation": true,
          "throughput": {
            "p50": 317,
            "p75": 207.5,
            "p90": 170,
            "p95": 142.15,
            "p99": 118.3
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
          "cacheHitRate": 0.9057904045194181,
          "streamCancellation": false,
          "throughput": {
            "p50": 224,
            "p75": 143,
            "p90": 75,
            "p95": 52,
            "p99": 32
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
          "endpointId": "e8814018-a4b1-47b7-b428-0ee09ed36de6",
          "cacheHitRate": 0.21671811540991365,
          "streamCancellation": true,
          "throughput": {
            "p50": 82,
            "p75": 61,
            "p90": 47,
            "p95": 37,
            "p99": 20
          }
        }
      ]
    },
    {
      "id": "moonshotai/kimi-k2.6",
      "name": "Kimi K2.6",
      "rank": 39,
      "volume": "72.1B",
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
          "cacheHitRate": 0.4572064396982153,
          "streamCancellation": true,
          "throughput": {
            "p50": 41,
            "p75": 31,
            "p90": 23,
            "p95": 20.25,
            "p99": 12.55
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
          "cacheHitRate": 0.5001234945012183,
          "streamCancellation": true,
          "throughput": {
            "p50": 42,
            "p75": 38,
            "p90": 33.2,
            "p95": 30,
            "p99": 26.62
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
          "endpointId": "225a0c22-0d82-4616-9171-261ee03beabc",
          "cacheHitRate": 0.04474604343762339,
          "streamCancellation": true,
          "throughput": {
            "p50": 37,
            "p75": 32,
            "p90": 27,
            "p95": 22,
            "p99": 9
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
          "cacheHitRate": 0.30614888881506824,
          "streamCancellation": true,
          "throughput": {
            "p50": 89,
            "p75": 55.25,
            "p90": 28,
            "p95": 23.5,
            "p99": 18.25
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
          "endpointId": "9bdd7d54-5cfa-4fa8-988b-345ef4b9fd68",
          "cacheHitRate": 0.6011078278910047,
          "streamCancellation": false,
          "throughput": {
            "p50": 101.5,
            "p75": 79,
            "p90": 64,
            "p95": 57,
            "p99": 42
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
          "cacheHitRate": 0.6323149593425011,
          "streamCancellation": true,
          "throughput": {
            "p50": 117,
            "p75": 70,
            "p90": 49,
            "p95": 34,
            "p99": 18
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
          "cacheHitRate": 0.65966593398277,
          "streamCancellation": true,
          "throughput": {
            "p50": 63,
            "p75": 52,
            "p90": 44,
            "p95": 39,
            "p99": 28.4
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
          "cacheHitRate": 0.7889391679967952,
          "streamCancellation": true,
          "throughput": {
            "p50": 72,
            "p75": 56,
            "p90": 32.2,
            "p95": 24,
            "p99": 15.82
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
          "cacheHitRate": 0.5857390590316547,
          "streamCancellation": true,
          "throughput": {
            "p50": 91,
            "p75": 68,
            "p90": 52,
            "p95": 46,
            "p99": 32.4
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
          "cacheHitRate": 0.3976613402220079,
          "streamCancellation": true,
          "throughput": {
            "p50": 42,
            "p75": 32,
            "p90": 23.4,
            "p95": 19.8,
            "p99": 9.82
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
          "cacheHitRate": 0.7459830092232804,
          "streamCancellation": false,
          "throughput": {
            "p50": 22,
            "p75": 17,
            "p90": 15,
            "p95": 14,
            "p99": 10.34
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
          "cacheHitRate": 0.6999034438295315,
          "streamCancellation": true,
          "throughput": {
            "p50": 36,
            "p75": 28,
            "p90": 21,
            "p95": 18,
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
          "cacheHitRate": 0.7459665905412147,
          "streamCancellation": true,
          "throughput": {
            "p50": 63,
            "p75": 36,
            "p90": 26,
            "p95": 22.8,
            "p99": 19.88
          }
        }
      ]
    },
    {
      "id": "liquid/lfm-3-1.7b:free",
      "name": "LFM3-1.7B (free)",
      "rank": 40,
      "volume": "65.8B",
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
          "cacheHitRate": 0.5274347931370087,
          "streamCancellation": true,
          "throughput": {
            "p50": 220,
            "p75": 154,
            "p90": 97,
            "p95": 65,
            "p99": 31
          }
        }
      ]
    },
    {
      "id": "deepseek/deepseek-v4-flash-vision-exp",
      "name": "DeepSeek V4 Flash Vision Exp",
      "rank": 41,
      "volume": "54.7B",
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
          "cacheHitRate": 0,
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
          "cacheHitRate": 0.8782214018843897,
          "streamCancellation": true,
          "throughput": {
            "p50": 74,
            "p75": 49,
            "p90": 33,
            "p95": 26,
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
          "cacheHitRate": 0.4477483202782015,
          "streamCancellation": true,
          "throughput": {
            "p50": 73,
            "p75": 50,
            "p90": 34,
            "p95": 27.6,
            "p99": 11
          }
        }
      ]
    },
    {
      "id": "meta/muse-spark-open",
      "name": "Muse Spark Open",
      "rank": 42,
      "volume": "53.7B",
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
          "cacheHitRate": 0.9440566966093471,
          "streamCancellation": true,
          "throughput": {
            "p50": 226,
            "p75": 155,
            "p90": 111,
            "p95": 91,
            "p99": 74.86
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
          "cacheHitRate": 0.8948234838050827,
          "streamCancellation": true,
          "throughput": {
            "p50": 158,
            "p75": 111.25,
            "p90": 59,
            "p95": 42,
            "p99": 25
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
          "cacheHitRate": 0.8647069644633182,
          "streamCancellation": false,
          "throughput": {
            "p50": 154,
            "p75": 109,
            "p90": 63.7,
            "p95": 45.05,
            "p99": 33.47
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
          "cacheHitRate": 0.9270081355348082,
          "streamCancellation": true,
          "throughput": {
            "p50": 208,
            "p75": 178.25,
            "p90": 127.3,
            "p95": 107.1,
            "p99": 84.55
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
          "cacheHitRate": 0.8524438869618653,
          "streamCancellation": true,
          "throughput": {
            "p50": 253,
            "p75": 203,
            "p90": 163,
            "p95": 142.15,
            "p99": 104
          }
        }
      ]
    },
    {
      "id": "moonshotai/kimi-k2.7-code",
      "name": "Kimi K2.7 Code",
      "rank": 43,
      "volume": "53B",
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
          "cacheHitRate": 0.7861800138538978,
          "streamCancellation": true,
          "throughput": {
            "p50": 124,
            "p75": 93,
            "p90": 72,
            "p95": 59,
            "p99": 42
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
          "endpointId": "7371d3a6-b4b2-4175-9efa-7f75319aa509",
          "cacheHitRate": 0.7407566977472543,
          "streamCancellation": false,
          "throughput": {
            "p50": 64,
            "p75": 50,
            "p90": 39,
            "p95": 29,
            "p99": 11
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
          "endpointId": "097b43e0-9746-4c41-8606-0636206ec985",
          "cacheHitRate": 0.39081361720519975,
          "streamCancellation": true,
          "throughput": {
            "p50": 78,
            "p75": 57,
            "p90": 30,
            "p95": 20,
            "p99": 12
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
          "cacheHitRate": 0.9103795080022251,
          "streamCancellation": false,
          "throughput": {
            "p50": 21,
            "p75": 19,
            "p90": 17,
            "p95": 16,
            "p99": 12.2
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
          "cacheHitRate": 0.7847847375095393,
          "streamCancellation": false,
          "throughput": {
            "p50": 83,
            "p75": 78,
            "p90": 58,
            "p95": 46,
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
          "cacheHitRate": 0.7345690971238006,
          "streamCancellation": true,
          "throughput": {
            "p50": 82,
            "p75": 58,
            "p90": 34,
            "p95": 24,
            "p99": 14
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
          "cacheHitRate": 0.7360057542786782,
          "streamCancellation": true,
          "throughput": {
            "p50": 107,
            "p75": 56,
            "p90": 29,
            "p95": 21,
            "p99": 12
          }
        }
      ]
    },
    {
      "id": "deepseek/deepseek-chat-v3.1",
      "name": "DeepSeek V3.1",
      "rank": 44,
      "volume": "52.3B",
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
          "cacheHitRate": 0.42825809882598914,
          "streamCancellation": true,
          "throughput": {
            "p50": 34,
            "p75": 27,
            "p90": 22,
            "p95": 19,
            "p99": 13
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
          "cacheHitRate": 0.6712262302316638,
          "streamCancellation": false,
          "throughput": {
            "p50": 19,
            "p75": 16.75,
            "p90": 13,
            "p95": 10.05,
            "p99": 5.67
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
          "cacheHitRate": 0.6352974594367548,
          "streamCancellation": true,
          "throughput": {
            "p50": 89,
            "p75": 78,
            "p90": 66,
            "p95": 55,
            "p99": 33.41
          }
        }
      ]
    },
    {
      "id": "qwen/qwen3.5-397b-a17b",
      "name": "Qwen3.5 397B A17B",
      "rank": 45,
      "volume": "47.6B",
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
          "cacheHitRate": 0.7222274881268398,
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
            "p50": 45,
            "p75": 41,
            "p90": 37,
            "p95": 33,
            "p99": 31.85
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
          "cacheHitRate": 0.7325687474826891,
          "streamCancellation": true,
          "throughput": {
            "p50": 44,
            "p75": 40,
            "p90": 34,
            "p95": 30,
            "p99": 19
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
          "cacheHitRate": 0.6593246363542632,
          "streamCancellation": true,
          "throughput": {
            "p50": 87,
            "p75": 72,
            "p90": 55,
            "p95": 43,
            "p99": 27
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
          "cacheHitRate": 0.01509653993453572,
          "streamCancellation": true,
          "throughput": {
            "p50": 45,
            "p75": 26,
            "p90": 17,
            "p95": 12,
            "p99": 7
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
          "cacheHitRate": 0.7529308173979268,
          "streamCancellation": true,
          "throughput": {
            "p50": 45,
            "p75": 40,
            "p90": 30.7,
            "p95": 24.85,
            "p99": 14.17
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
          "cacheHitRate": 0.8323081570893848,
          "streamCancellation": true,
          "throughput": {
            "p50": 44,
            "p75": 40,
            "p90": 35,
            "p95": 34.45,
            "p99": 28.69
          }
        }
      ]
    },
    {
      "id": "qwen/qwen3-235b-a22b-2507",
      "name": "Qwen3 235B A22B Instruct 2507",
      "rank": 46,
      "volume": "47.5B",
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
            "p50": 21,
            "p75": 16,
            "p90": 12,
            "p95": 10,
            "p99": 5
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
            "p50": 21,
            "p75": 18,
            "p90": 16,
            "p95": 14,
            "p99": 11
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
            "p50": 24,
            "p75": 19,
            "p90": 16,
            "p95": 15,
            "p99": 12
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
          "cacheHitRate": 0.5145421888346452,
          "streamCancellation": true,
          "throughput": {
            "p50": 40,
            "p75": 33,
            "p90": 27,
            "p95": 23,
            "p99": 15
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
          "cacheHitRate": 0.4436827897379498,
          "streamCancellation": true,
          "throughput": {
            "p50": 22,
            "p75": 19,
            "p90": 16,
            "p95": 15,
            "p99": 12
          }
        }
      ]
    },
    {
      "id": "tencent/hy4-preview",
      "name": "Hy4 preview",
      "rank": 47,
      "volume": "45.4B",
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
          "cacheHitRate": 0.9688285123103669,
          "streamCancellation": false,
          "throughput": {
            "p50": 61,
            "p75": 53.5,
            "p90": 41.8,
            "p95": 38.7,
            "p99": 32.32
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
          "cacheHitRate": 0.955954528462294,
          "streamCancellation": false,
          "throughput": {
            "p50": 35,
            "p75": 27,
            "p90": 21,
            "p95": 14.7,
            "p99": 4.88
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
          "endpointId": "1c7c7972-2dff-4e2d-b784-81236dab6007",
          "cacheHitRate": 0.9332726822375423,
          "streamCancellation": true,
          "throughput": {
            "p50": 65,
            "p75": 54,
            "p90": 46,
            "p95": 35.75,
            "p99": 28.5
          }
        }
      ]
    },
    {
      "id": "inclusionai/ling-3.1-flash",
      "name": "Ling 3.1 Flash",
      "rank": 48,
      "volume": "44.1B",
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
          "cacheHitRate": 0.9026350833860711,
          "streamCancellation": false,
          "throughput": {
            "p50": 75.5,
            "p75": 54,
            "p90": 41,
            "p95": 33.75,
            "p99": 20.75
          }
        }
      ]
    },
    {
      "id": "qwen/qwen3.5-9b",
      "name": "Qwen3.5-9B",
      "rank": 49,
      "volume": "41B",
      "endpoints": [
        {
          "provider": "PrimeIntellect",
          "tag": "primeintellect/flex",
          "tier": "flex",
          "rates": [
            0.038,
            0.035,
            0.057
          ],
          "status": 0,
          "quantization": "bf16",
          "privacy": "private",
          "endpointId": "ce2f31de-296c-48f7-bb11-cd4cf51abc12",
          "cacheHitRate": 0,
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
          "endpointId": "a764e0ee-804a-42cf-960e-5b0bb0b43edc",
          "cacheHitRate": 0,
          "streamCancellation": true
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
          "endpointId": "a805a3bd-3eec-4311-b47c-d3d75bbff5c3",
          "cacheHitRate": 0.3785155121520692,
          "streamCancellation": false,
          "throughput": {
            "p50": 63.5,
            "p75": 56.75,
            "p90": 47,
            "p95": 35.95,
            "p99": 14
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
          "cacheHitRate": 0.7603845595014952,
          "streamCancellation": false,
          "throughput": {
            "p50": 91,
            "p75": 53,
            "p90": 31,
            "p95": 21,
            "p99": 11.06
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
          "cacheHitRate": 0.019751707782317267,
          "streamCancellation": false,
          "throughput": {
            "p50": 38,
            "p75": 27,
            "p90": 20,
            "p95": 17,
            "p99": 11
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
            "p50": 49,
            "p75": 42,
            "p90": 35,
            "p95": 30,
            "p99": 23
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
          "cacheHitRate": 0.19640697725375222,
          "streamCancellation": true,
          "throughput": {
            "p50": 96,
            "p75": 71,
            "p90": 55,
            "p95": 29.9,
            "p99": 21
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
            "p50": 51,
            "p75": 45,
            "p90": 39,
            "p95": 36,
            "p99": 30.44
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
          "cacheHitRate": 0.04549289291871316,
          "streamCancellation": false,
          "throughput": {
            "p50": 123,
            "p75": 112,
            "p90": 95,
            "p95": 82.25,
            "p99": 47.12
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
          "cacheHitRate": 0.8109095066746744,
          "streamCancellation": true,
          "throughput": {
            "p50": 115,
            "p75": 98,
            "p90": 79,
            "p95": 74,
            "p99": 64.04
          }
        }
      ]
    },
    {
      "id": "z-ai/glm-5",
      "name": "GLM 5",
      "rank": 50,
      "volume": "39.6B",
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
          "cacheHitRate": 0.4894390291219285,
          "streamCancellation": true,
          "throughput": {
            "p50": 43,
            "p75": 35,
            "p90": 29,
            "p95": 26,
            "p99": 18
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
          "cacheHitRate": 0.5408409617474792,
          "streamCancellation": true,
          "throughput": {
            "p50": 51,
            "p75": 47,
            "p90": 44,
            "p95": 42,
            "p99": 39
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
          "cacheHitRate": 0.6657166098441609,
          "streamCancellation": false,
          "throughput": {
            "p50": 61,
            "p75": 56,
            "p90": 50,
            "p95": 44.3,
            "p99": 34.18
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
          "cacheHitRate": 0.7655098847601522,
          "streamCancellation": false,
          "throughput": {
            "p50": 73,
            "p75": 52,
            "p90": 31,
            "p95": 21,
            "p99": 9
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
          "cacheHitRate": 0.8999669258117899,
          "streamCancellation": true,
          "throughput": {
            "p50": 46,
            "p75": 41,
            "p90": 36,
            "p95": 31.15,
            "p99": 23.23
          }
        }
      ]
    }
  ],
  "refreshedAt": "2026-11-29T04:16:33.428Z"
};
