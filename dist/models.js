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
          "endpointId": "913e3d9a-dc7e-4e84-b892-35169efa3de3",
          "cacheHitRate": 0.9391994517530651,
          "streamCancellation": true,
          "throughput": {
            "p50": 147,
            "p75": 108,
            "p90": 85,
            "p95": 70,
            "p99": 38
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
          "cacheHitRate": 0.8832662118768138,
          "streamCancellation": true,
          "throughput": {
            "p50": 102,
            "p75": 67,
            "p90": 48,
            "p95": 39,
            "p99": 23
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
          "cacheHitRate": 0.9431660022654393,
          "streamCancellation": true,
          "throughput": {
            "p50": 114,
            "p75": 74,
            "p90": 49,
            "p95": 39,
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
          "endpointId": "47b37868-a457-4ad1-ad10-fe9caa270ae4",
          "cacheHitRate": 0.7364491734522889,
          "streamCancellation": true,
          "throughput": {
            "p50": 155,
            "p75": 124,
            "p90": 90,
            "p95": 71,
            "p99": 40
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
          "cacheHitRate": 0.8489853519179725,
          "streamCancellation": false,
          "throughput": {
            "p50": 82,
            "p75": 53,
            "p90": 31,
            "p95": 22,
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
          "cacheHitRate": 0.9255025687727267,
          "streamCancellation": true,
          "throughput": {
            "p50": 161,
            "p75": 115,
            "p90": 58,
            "p95": 40,
            "p99": 18.91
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
          "cacheHitRate": 0.8438823000137592,
          "streamCancellation": false,
          "throughput": {
            "p50": 138,
            "p75": 96,
            "p90": 58,
            "p95": 41,
            "p99": 20.91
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
          "cacheHitRate": 0.9349951554345726,
          "streamCancellation": true,
          "throughput": {
            "p50": 168,
            "p75": 121,
            "p90": 85,
            "p95": 60,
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
          "endpointId": "5e82002e-2a82-4c83-accd-d39ace4d0d87",
          "cacheHitRate": 0.9493328932573064,
          "streamCancellation": false,
          "throughput": {
            "p50": 81,
            "p75": 64,
            "p90": 48,
            "p95": 39,
            "p99": 21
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
          "cacheHitRate": 0.9484736430804062,
          "streamCancellation": true,
          "throughput": {
            "p50": 120,
            "p75": 95,
            "p90": 70,
            "p95": 56,
            "p99": 33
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
          "cacheHitRate": 0.9478514932120665,
          "streamCancellation": true,
          "throughput": {
            "p50": 170,
            "p75": 133,
            "p90": 99,
            "p95": 79.55,
            "p99": 29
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
          "cacheHitRate": 0.9745716864265991,
          "streamCancellation": false,
          "throughput": {
            "p50": 79,
            "p75": 65,
            "p90": 46,
            "p95": 35,
            "p99": 18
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
          "cacheHitRate": 0.9512256771485245,
          "streamCancellation": true,
          "throughput": {
            "p50": 105,
            "p75": 69,
            "p90": 45,
            "p95": 33,
            "p99": 16.91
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
          "cacheHitRate": 0.9431906594920263,
          "streamCancellation": true,
          "throughput": {
            "p50": 71,
            "p75": 50,
            "p90": 32,
            "p95": 24,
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
          "endpointId": "a74ca7c9-69a5-461d-ad10-93e3c04267b9",
          "cacheHitRate": 0.9181088758157835,
          "streamCancellation": true,
          "throughput": {
            "p50": 133,
            "p75": 105,
            "p90": 81,
            "p95": 67,
            "p99": 37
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
          "cacheHitRate": 0.9327572304110865,
          "streamCancellation": true,
          "throughput": {
            "p50": 138,
            "p75": 109.75,
            "p90": 80,
            "p95": 66,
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
          "endpointId": "c26e4e2a-a739-4930-b69e-c454c9d4ae21",
          "cacheHitRate": 0.9692197602320146,
          "streamCancellation": true,
          "throughput": {
            "p50": 88,
            "p75": 57.75,
            "p90": 34,
            "p95": 24,
            "p99": 14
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
          "endpointId": "7be9abfd-5172-47b6-8950-0fc8c98318e6",
          "cacheHitRate": 0.9490341969462142,
          "streamCancellation": false,
          "throughput": {
            "p50": 120,
            "p75": 91,
            "p90": 68,
            "p95": 56,
            "p99": 34.91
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
          "status": -2,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "a34868e3-d8e3-46c4-acf2-19c86ae3365a",
          "cacheHitRate": 0.9644767837734983,
          "streamCancellation": true,
          "throughput": {
            "p50": 37,
            "p75": 16,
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
          "endpointId": "8151dfde-838e-419d-95a3-f71683de8579",
          "cacheHitRate": 0.934842196752206,
          "streamCancellation": true,
          "throughput": {
            "p50": 119,
            "p75": 87,
            "p90": 60,
            "p95": 48,
            "p99": 26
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
          "cacheHitRate": 0.9363091291164354,
          "streamCancellation": false,
          "throughput": {
            "p50": 73,
            "p75": 44,
            "p90": 23.7,
            "p95": 15,
            "p99": 6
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
          "cacheHitRate": 0.9320243995443088,
          "streamCancellation": true,
          "throughput": {
            "p50": 111,
            "p75": 85,
            "p90": 70,
            "p95": 59,
            "p99": 32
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
          "cacheHitRate": 0.9529090608763827,
          "streamCancellation": false,
          "throughput": {
            "p50": 113,
            "p75": 88,
            "p90": 62,
            "p95": 50,
            "p99": 30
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
          "cacheHitRate": 0.9426675302569906,
          "streamCancellation": true,
          "throughput": {
            "p50": 155,
            "p75": 106,
            "p90": 68,
            "p95": 51,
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
          "status": -5,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "246c64e1-7574-453f-b42a-6fa0cf2925f6",
          "cacheHitRate": 0.9629721520099055,
          "streamCancellation": true,
          "throughput": {
            "p50": 23,
            "p75": 10,
            "p90": 5,
            "p95": 3,
            "p99": 1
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
          "endpointId": "6b6dd19c-9bdc-4d62-b0ef-5d663bdb3efb",
          "cacheHitRate": 0.9091640089292674,
          "streamCancellation": true,
          "throughput": {
            "p50": 124,
            "p75": 77,
            "p90": 46,
            "p95": 31,
            "p99": 17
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
          "cacheHitRate": 0.7807538116254478,
          "streamCancellation": true,
          "throughput": {
            "p50": 129,
            "p75": 108,
            "p90": 87,
            "p95": 76,
            "p99": 58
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
          "endpointId": "9f90ca83-58b7-4ccb-8489-f15175902d5c",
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
          "endpointId": "a65c86b0-a8d7-4692-8559-5dca58395a10",
          "cacheHitRate": 0.956536936156801,
          "streamCancellation": false,
          "throughput": {
            "p50": 29,
            "p75": 19,
            "p90": 9,
            "p95": 6,
            "p99": 3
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
          "cacheHitRate": 0.9865890240283521,
          "streamCancellation": true,
          "throughput": {
            "p50": 151,
            "p75": 110,
            "p90": 73,
            "p95": 57,
            "p99": 37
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
          "cacheHitRate": 0.9198830273909736,
          "streamCancellation": true,
          "throughput": {
            "p50": 156,
            "p75": 72,
            "p90": 48,
            "p95": 39,
            "p99": 25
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
          "cacheHitRate": 0.9400574608297406,
          "streamCancellation": true,
          "throughput": {
            "p50": 208,
            "p75": 143,
            "p90": 94,
            "p95": 72,
            "p99": 40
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
          "cacheHitRate": 0.9401094056329333,
          "streamCancellation": false,
          "throughput": {
            "p50": 232,
            "p75": 181,
            "p90": 128,
            "p95": 96,
            "p99": 47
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
          "endpointId": "79433609-9bff-4ceb-b5c4-59b9884749ca",
          "cacheHitRate": 0.906328182511555,
          "streamCancellation": true,
          "throughput": {
            "p50": 175,
            "p75": 101,
            "p90": 58,
            "p95": 24,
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
          "endpointId": "2b9b6bb4-dec5-474f-bfc9-7ade62a8f0a4",
          "cacheHitRate": 0.934448645368318,
          "streamCancellation": false,
          "throughput": {
            "p50": 159,
            "p75": 120,
            "p90": 86,
            "p95": 67,
            "p99": 38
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
          "cacheHitRate": 0.956909883664924,
          "streamCancellation": true,
          "throughput": {
            "p50": 175,
            "p75": 121,
            "p90": 81,
            "p95": 63,
            "p99": 34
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
          "cacheHitRate": 0.9394977873108741,
          "streamCancellation": true,
          "throughput": {
            "p50": 177,
            "p75": 125,
            "p90": 86,
            "p95": 66,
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
          "endpointId": "e167a1ce-ba84-4bb7-8b22-e1eca28af948",
          "cacheHitRate": 0.7580622246716318,
          "streamCancellation": true,
          "throughput": {
            "p50": 69,
            "p75": 47,
            "p90": 34.2,
            "p95": 28.6,
            "p99": 15.4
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
          "cacheHitRate": 0.9768580726254622,
          "streamCancellation": false,
          "throughput": {
            "p50": 168,
            "p75": 114,
            "p90": 75.1,
            "p95": 52,
            "p99": 25.91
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
          "cacheHitRate": 0.9429477344811371,
          "streamCancellation": true,
          "throughput": {
            "p50": 147,
            "p75": 110,
            "p90": 76,
            "p95": 59,
            "p99": 22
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
          "cacheHitRate": 0.9404265660479753,
          "streamCancellation": false,
          "throughput": {
            "p50": 112,
            "p75": 63,
            "p90": 45,
            "p95": 37,
            "p99": 24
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
          "cacheHitRate": 0.919264203798126,
          "streamCancellation": false,
          "throughput": {
            "p50": 116,
            "p75": 98,
            "p90": 79,
            "p95": 65,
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
          "cacheHitRate": 0.9246753326606933,
          "streamCancellation": true,
          "throughput": {
            "p50": 167,
            "p75": 126,
            "p90": 88,
            "p95": 66,
            "p99": 36.91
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
          "cacheHitRate": 0.56992462334832,
          "streamCancellation": true,
          "throughput": {
            "p50": 30,
            "p75": 19,
            "p90": 12,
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
          "endpointId": "57183cbe-82ab-4f1b-9d23-6cfdd0f7221b",
          "cacheHitRate": 0.9676238832681779,
          "streamCancellation": true,
          "throughput": {
            "p50": 111,
            "p75": 73,
            "p90": 45,
            "p95": 21,
            "p99": 6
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
          "cacheHitRate": 0.950459069739707,
          "streamCancellation": false,
          "throughput": {
            "p50": 119,
            "p75": 62,
            "p90": 35,
            "p95": 25,
            "p99": 11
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
          "cacheHitRate": 0.8905291596934635,
          "streamCancellation": true,
          "throughput": {
            "p50": 235,
            "p75": 147,
            "p90": 104,
            "p95": 86.65,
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
          "endpointId": "34cd16bf-a525-40b2-beeb-5f1809202c06",
          "cacheHitRate": 0.9574979306399605,
          "streamCancellation": true,
          "throughput": {
            "p50": 139,
            "p75": 94,
            "p90": 60,
            "p95": 45,
            "p99": 25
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
          "cacheHitRate": 0.9350625398253254,
          "streamCancellation": true,
          "throughput": {
            "p50": 161,
            "p75": 135,
            "p90": 97,
            "p95": 73,
            "p99": 38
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
          "cacheHitRate": 0.9440771820189889,
          "streamCancellation": true,
          "throughput": {
            "p50": 132,
            "p75": 100,
            "p90": 70,
            "p95": 54.5,
            "p99": 31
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
          "cacheHitRate": 0.917758830328511,
          "streamCancellation": true,
          "throughput": {
            "p50": 148,
            "p75": 101,
            "p90": 54,
            "p95": 31,
            "p99": 16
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
          "cacheHitRate": 0.9611228753997311,
          "streamCancellation": true,
          "throughput": {
            "p50": 125,
            "p75": 83,
            "p90": 54.1,
            "p95": 41,
            "p99": 26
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
          "cacheHitRate": 0.8874957703931322,
          "streamCancellation": true,
          "throughput": {
            "p50": 182,
            "p75": 135,
            "p90": 90,
            "p95": 65,
            "p99": 34.78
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
          "cacheHitRate": 0.7972663641765082,
          "streamCancellation": true,
          "throughput": {
            "p50": 201,
            "p75": 83,
            "p90": 42,
            "p95": 25.3,
            "p99": 13.26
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
          "cacheHitRate": 0.7974344746963379,
          "streamCancellation": true,
          "throughput": {
            "p50": 259,
            "p75": 199,
            "p90": 137,
            "p95": 99,
            "p99": 52.63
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
          "cacheHitRate": 0.8736506821781221,
          "streamCancellation": true,
          "throughput": {
            "p50": 522,
            "p75": 300.5,
            "p90": 173,
            "p95": 128,
            "p99": 76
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
          "cacheHitRate": 0.9602487833144203,
          "streamCancellation": true,
          "throughput": {
            "p50": 546,
            "p75": 292,
            "p90": 151,
            "p95": 108,
            "p99": 64.68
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
          "endpointId": "4c4fe13b-7088-4ba9-b038-4c7b9c2ced07",
          "cacheHitRate": 0.9553074993391231,
          "streamCancellation": false,
          "throughput": {
            "p50": 58,
            "p75": 31,
            "p90": 19,
            "p95": 14,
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
          "endpointId": "1a4770db-a3a3-4d0e-813c-b5629907b015",
          "cacheHitRate": 0.9449574388172121,
          "streamCancellation": true,
          "throughput": {
            "p50": 134,
            "p75": 95,
            "p90": 71,
            "p95": 56,
            "p99": 21.91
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
          "status": -2,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "8dee4320-32c8-4df8-93ba-34bcd2918058",
          "cacheHitRate": 0.9432956417556783,
          "streamCancellation": true,
          "throughput": {
            "p50": 51,
            "p75": 26,
            "p90": 13,
            "p95": 9,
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
          "endpointId": "6cadd6c2-cfae-47ac-8997-c79825bd9047",
          "cacheHitRate": 0.8679974898483501,
          "streamCancellation": true,
          "throughput": {
            "p50": 102,
            "p75": 63,
            "p90": 44,
            "p95": 36,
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
          "endpointId": "e60ec254-043a-4595-845a-8ffaa1de3d9a",
          "cacheHitRate": 0.9096177410435179,
          "streamCancellation": true,
          "throughput": {
            "p50": 137,
            "p75": 99,
            "p90": 73,
            "p95": 62,
            "p99": 44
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
          "cacheHitRate": 0.8971119278318646,
          "streamCancellation": true,
          "throughput": {
            "p50": 152.5,
            "p75": 88,
            "p90": 51,
            "p95": 37,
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
          "endpointId": "d1f43d02-0a4e-4ada-8b10-402652b8628f",
          "cacheHitRate": 0.9095174313029054,
          "streamCancellation": false,
          "throughput": {
            "p50": 107,
            "p75": 75,
            "p90": 55,
            "p95": 47,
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
          "endpointId": "48c67b50-c4c5-485a-9fea-14a9b3a4dd5a",
          "cacheHitRate": 0.9181510476238921,
          "streamCancellation": true,
          "throughput": {
            "p50": 87.5,
            "p75": 55,
            "p90": 38.7,
            "p95": 31,
            "p99": 18.07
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
          "cacheHitRate": 0.9125946081058574,
          "streamCancellation": true,
          "throughput": {
            "p50": 164,
            "p75": 113,
            "p90": 95,
            "p95": 83,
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
          "cacheHitRate": 0.9021262894006222,
          "streamCancellation": true,
          "throughput": {
            "p50": 162,
            "p75": 124,
            "p90": 94,
            "p95": 78,
            "p99": 52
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
          "cacheHitRate": 0.9348032191735254,
          "streamCancellation": true,
          "throughput": {
            "p50": 94,
            "p75": 68,
            "p90": 48,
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
          "endpointId": "797ea984-bdf0-4c1d-b89a-1175bcc01896",
          "cacheHitRate": 0.9731506638171339,
          "streamCancellation": false,
          "throughput": {
            "p50": 204,
            "p75": 164.75,
            "p90": 126,
            "p95": 100,
            "p99": 67.27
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
          "cacheHitRate": 0.9157507346893999,
          "streamCancellation": true,
          "throughput": {
            "p50": 114,
            "p75": 83,
            "p90": 62,
            "p95": 50,
            "p99": 31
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
          "cacheHitRate": 0.8078936011285962,
          "streamCancellation": true,
          "throughput": {
            "p50": 115,
            "p75": 84,
            "p90": 63,
            "p95": 51,
            "p99": 34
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
          "cacheHitRate": 0.8838581216396609,
          "streamCancellation": true,
          "throughput": {
            "p50": 230,
            "p75": 130,
            "p90": 100,
            "p95": 84,
            "p99": 61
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
          "cacheHitRate": 0.8960427738184958,
          "streamCancellation": true,
          "throughput": {
            "p50": 99,
            "p75": 68,
            "p90": 52,
            "p95": 44,
            "p99": 29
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
          "cacheHitRate": 0.9088734977763337,
          "streamCancellation": true,
          "throughput": {
            "p50": 88,
            "p75": 61,
            "p90": 43,
            "p95": 35,
            "p99": 21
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
          "cacheHitRate": 0.8846948168548475,
          "streamCancellation": true,
          "throughput": {
            "p50": 133,
            "p75": 93,
            "p90": 63,
            "p95": 48,
            "p99": 28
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
          "cacheHitRate": 0.7452922643419899,
          "streamCancellation": true,
          "throughput": {
            "p50": 80,
            "p75": 69,
            "p90": 54,
            "p95": 45,
            "p99": 32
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
          "endpointId": "df2351f0-e115-4409-8c89-f52be95b1f86",
          "cacheHitRate": 0.95221477791319,
          "streamCancellation": true,
          "throughput": {
            "p50": 222,
            "p75": 173,
            "p90": 136,
            "p95": 112,
            "p99": 74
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
          "cacheHitRate": 0.917601163988899,
          "streamCancellation": true,
          "throughput": {
            "p50": 173,
            "p75": 130,
            "p90": 98,
            "p95": 81,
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
          "endpointId": "97c3fefa-a53a-408e-8725-56f19f74d867",
          "cacheHitRate": 0.9223454190832654,
          "streamCancellation": true,
          "throughput": {
            "p50": 152,
            "p75": 119,
            "p90": 87,
            "p95": 72,
            "p99": 41.91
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
          "cacheHitRate": 0.8914057622742583,
          "streamCancellation": true,
          "throughput": {
            "p50": 134,
            "p75": 100,
            "p90": 75,
            "p95": 62,
            "p99": 29.91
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
          "cacheHitRate": 0.8020721215241012,
          "streamCancellation": true,
          "throughput": {
            "p50": 88,
            "p75": 78,
            "p90": 67,
            "p95": 58.75,
            "p99": 35.9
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
          "cacheHitRate": 0.8042440200389125,
          "streamCancellation": true,
          "throughput": {
            "p50": 66,
            "p75": 46,
            "p90": 37.8,
            "p95": 35,
            "p99": 26.84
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
          "cacheHitRate": 0.9345891298552922,
          "streamCancellation": true,
          "throughput": {
            "p50": 178,
            "p75": 122,
            "p90": 83,
            "p95": 65,
            "p99": 40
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
          "cacheHitRate": 0.8728029730175638,
          "streamCancellation": false,
          "throughput": {
            "p50": 162,
            "p75": 107,
            "p90": 70,
            "p95": 52,
            "p99": 24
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
          "cacheHitRate": 0.9048898107255918,
          "streamCancellation": true,
          "throughput": {
            "p50": 157,
            "p75": 113,
            "p90": 74,
            "p95": 54,
            "p99": 28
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
          "cacheHitRate": 0.6575702511460473,
          "streamCancellation": true,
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
          "endpointId": "6a7cb651-61dd-468f-9831-3d123e8b25b0",
          "cacheHitRate": 0.7092808315560888,
          "streamCancellation": false,
          "throughput": {
            "p50": 81,
            "p75": 64,
            "p90": 50,
            "p95": 42.4,
            "p99": 25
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
          "cacheHitRate": 0.8748981930659157,
          "streamCancellation": true,
          "throughput": {
            "p50": 214,
            "p75": 172,
            "p90": 127,
            "p95": 104,
            "p99": 59.69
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
          "cacheHitRate": 0.8750000500004903,
          "streamCancellation": true,
          "throughput": {
            "p50": 283,
            "p75": 205,
            "p90": 141,
            "p95": 106.55,
            "p99": 53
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
          "cacheHitRate": 0.8487725733468284,
          "streamCancellation": false,
          "throughput": {
            "p50": 38,
            "p75": 31,
            "p90": 23,
            "p95": 19,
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
          "endpointId": "6d3097fa-d574-4327-ad9d-ff17cd3bd280",
          "cacheHitRate": 0.9237309091939034,
          "streamCancellation": true,
          "throughput": {
            "p50": 139,
            "p75": 101.5,
            "p90": 66.6,
            "p95": 48.9,
            "p99": 40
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
          "cacheHitRate": 0.9347584320605382,
          "streamCancellation": true,
          "throughput": {
            "p50": 195,
            "p75": 141,
            "p90": 98,
            "p95": 75,
            "p99": 38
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
          "cacheHitRate": 0.8994657958936192,
          "streamCancellation": true,
          "throughput": {
            "p50": 201,
            "p75": 142,
            "p90": 100,
            "p95": 76.55,
            "p99": 32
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
          "cacheHitRate": 0.8784977455314249,
          "streamCancellation": true,
          "throughput": {
            "p50": 160,
            "p75": 119,
            "p90": 97,
            "p95": 76,
            "p99": 37.93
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
          "cacheHitRate": 0.885555510254371,
          "streamCancellation": true,
          "throughput": {
            "p50": 191,
            "p75": 136,
            "p90": 92,
            "p95": 71,
            "p99": 41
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
          "cacheHitRate": 0.8896272769088673,
          "streamCancellation": true,
          "throughput": {
            "p50": 269,
            "p75": 192,
            "p90": 126,
            "p95": 92,
            "p99": 47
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
          "cacheHitRate": 0.7246642222037292,
          "streamCancellation": true,
          "throughput": {
            "p50": 221,
            "p75": 169,
            "p90": 139,
            "p95": 120,
            "p99": 66.28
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
          "cacheHitRate": 0.8918115186952357,
          "streamCancellation": true,
          "throughput": {
            "p50": 206,
            "p75": 153,
            "p90": 122,
            "p95": 105,
            "p99": 70.36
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
          "endpointId": "9a787b89-d6e4-4238-9b58-732d74dbbb49",
          "cacheHitRate": 0.8027191031113925,
          "streamCancellation": true,
          "throughput": {
            "p50": 93,
            "p75": 70,
            "p90": 49,
            "p95": 39,
            "p99": 21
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
          "cacheHitRate": 0.8785691090209563,
          "streamCancellation": false,
          "throughput": {
            "p50": 54,
            "p75": 37,
            "p90": 27,
            "p95": 22,
            "p99": 15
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
          "cacheHitRate": 0.9260181157608661,
          "streamCancellation": true,
          "throughput": {
            "p50": 132,
            "p75": 92,
            "p90": 52,
            "p95": 33,
            "p99": 18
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
          "cacheHitRate": 0.8559201330259008,
          "streamCancellation": true,
          "throughput": {
            "p50": 146,
            "p75": 109,
            "p90": 79,
            "p95": 59,
            "p99": 21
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
          "cacheHitRate": 0.5242380349011282,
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
          "endpointId": "7c22a43e-fac7-4201-bdc2-226a97e8a0d7",
          "cacheHitRate": 0.8321650439414872,
          "streamCancellation": true,
          "throughput": {
            "p50": 175,
            "p75": 137,
            "p90": 99,
            "p95": 75,
            "p99": 35.91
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
          "cacheHitRate": 0.5427597210988286,
          "streamCancellation": true,
          "throughput": {
            "p50": 154.5,
            "p75": 129,
            "p90": 90.6,
            "p95": 66.15,
            "p99": 42.89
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
          "cacheHitRate": 0.6048700532337651,
          "streamCancellation": true,
          "throughput": {
            "p50": 63,
            "p75": 46,
            "p90": 25,
            "p95": 14,
            "p99": 4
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
          "cacheHitRate": 0.8400888201912503,
          "streamCancellation": true,
          "throughput": {
            "p50": 24,
            "p75": 16,
            "p90": 11,
            "p95": 9,
            "p99": 6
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
          "cacheHitRate": 0.5914010138843041,
          "streamCancellation": true,
          "throughput": {
            "p50": 58,
            "p75": 43,
            "p90": 27,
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
          "endpointId": "132d6a0f-aa11-4dfb-8b08-15783ea353c1",
          "cacheHitRate": 0.723186369203168,
          "streamCancellation": true,
          "throughput": {
            "p50": 107,
            "p75": 78,
            "p90": 51,
            "p95": 37,
            "p99": 22.91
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
          "cacheHitRate": 0.7388279369618811,
          "streamCancellation": false,
          "throughput": {
            "p50": 23.5,
            "p75": 18,
            "p90": 14.3,
            "p95": 10.3,
            "p99": 5.89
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
          "cacheHitRate": 0.6532309786693088,
          "streamCancellation": true,
          "throughput": {
            "p50": 174,
            "p75": 113,
            "p90": 78,
            "p95": 59,
            "p99": 32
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
          "cacheHitRate": 0.7429665993872154,
          "streamCancellation": true,
          "throughput": {
            "p50": 118,
            "p75": 92,
            "p90": 70,
            "p95": 57,
            "p99": 36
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
          "cacheHitRate": 0.9082002017136586,
          "streamCancellation": true,
          "throughput": {
            "p50": 124,
            "p75": 98,
            "p90": 75,
            "p95": 62,
            "p99": 38.54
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
          "cacheHitRate": 0.9020143884589319,
          "streamCancellation": true,
          "throughput": {
            "p50": 122,
            "p75": 80,
            "p90": 51,
            "p95": 34,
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
          "cacheHitRate": 0.7856957010958167,
          "streamCancellation": true,
          "throughput": {
            "p50": 150,
            "p75": 109,
            "p90": 79,
            "p95": 59,
            "p99": 20.91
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
          "cacheHitRate": 0.688045210322402,
          "streamCancellation": true,
          "throughput": {
            "p50": 164,
            "p75": 109,
            "p90": 75,
            "p95": 53,
            "p99": 20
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
          "cacheHitRate": 0.9214785812159484,
          "streamCancellation": false,
          "throughput": {
            "p50": 117,
            "p75": 90,
            "p90": 68,
            "p95": 57,
            "p99": 38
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
          "cacheHitRate": 0.831931468617397,
          "streamCancellation": true,
          "throughput": {
            "p50": 87,
            "p75": 68,
            "p90": 49,
            "p95": 39,
            "p99": 21.71
          }
        },
        {
          "provider": "Morph",
          "tag": "morph/fp8",
          "tier": null,
          "rates": [
            0.124,
            0.062,
            0.358
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "96bd1f63-870f-4b8b-a0ce-5eb7ff7c63f3",
          "cacheHitRate": 0.7684335780619576,
          "streamCancellation": true,
          "throughput": {
            "p50": 87,
            "p75": 75,
            "p90": 63,
            "p95": 55,
            "p99": 37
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
          "cacheHitRate": 0.9074631410476793,
          "streamCancellation": true,
          "throughput": {
            "p50": 208,
            "p75": 148,
            "p90": 104,
            "p95": 83,
            "p99": 51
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
          "cacheHitRate": 0.8753747685337011,
          "streamCancellation": true,
          "throughput": {
            "p50": 117,
            "p75": 89,
            "p90": 70,
            "p95": 60,
            "p99": 44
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
          "cacheHitRate": 0.8454399270125968,
          "streamCancellation": false,
          "throughput": {
            "p50": 93,
            "p75": 71,
            "p90": 51,
            "p95": 39,
            "p99": 18.55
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
          "cacheHitRate": 0.48334270237518256,
          "streamCancellation": true,
          "throughput": {
            "p50": 47,
            "p75": 34,
            "p90": 23,
            "p95": 16,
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
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "9ef14aca-3683-430e-8a01-ad33cccc7a72",
          "cacheHitRate": 0.8335396524926444,
          "streamCancellation": false,
          "throughput": {
            "p50": 146,
            "p75": 89,
            "p90": 52,
            "p95": 33,
            "p99": 15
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
          "cacheHitRate": 0.7381093416629103,
          "streamCancellation": false,
          "throughput": {
            "p50": 156,
            "p75": 113,
            "p90": 91.2,
            "p95": 76.8,
            "p99": 41.08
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
          "cacheHitRate": 0.3115945196483772,
          "streamCancellation": false,
          "throughput": {
            "p50": 114.5,
            "p75": 77,
            "p90": 61,
            "p95": 53,
            "p99": 14.45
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
          "cacheHitRate": 0.90399747262736,
          "streamCancellation": true,
          "throughput": {
            "p50": 127,
            "p75": 96,
            "p90": 72,
            "p95": 59,
            "p99": 26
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
          "cacheHitRate": 0.7426470762943439,
          "streamCancellation": true,
          "throughput": {
            "p50": 104,
            "p75": 72,
            "p90": 48,
            "p95": 37,
            "p99": 17.66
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
          "cacheHitRate": 0.8499681333162137,
          "streamCancellation": true,
          "throughput": {
            "p50": 121,
            "p75": 85,
            "p90": 47,
            "p95": 32.75,
            "p99": 19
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
          "cacheHitRate": 0.8372088660077748,
          "streamCancellation": true,
          "throughput": {
            "p50": 170,
            "p75": 102,
            "p90": 52,
            "p95": 36,
            "p99": 22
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
          "cacheHitRate": 0.8067743453872086,
          "streamCancellation": true,
          "throughput": {
            "p50": 137,
            "p75": 95,
            "p90": 67,
            "p95": 52,
            "p99": 28.12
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
          "cacheHitRate": 0.7736702044838946,
          "streamCancellation": true,
          "throughput": {
            "p50": 121,
            "p75": 90,
            "p90": 64,
            "p95": 50,
            "p99": 30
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
          "cacheHitRate": 0.8847551850937747,
          "streamCancellation": true,
          "throughput": {
            "p50": 130,
            "p75": 95,
            "p90": 65,
            "p95": 50,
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
          "cacheHitRate": 0.5584331967829476,
          "streamCancellation": true,
          "throughput": {
            "p50": 37,
            "p75": 30,
            "p90": 22,
            "p95": 16,
            "p99": 7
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
          "cacheHitRate": 0.9160211874779377,
          "streamCancellation": true,
          "throughput": {
            "p50": 49,
            "p75": 36,
            "p90": 27,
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
          "endpointId": "4ac6be6b-0e23-4957-a4c4-b556defbecfb",
          "cacheHitRate": 0.37736970831028394,
          "streamCancellation": true,
          "throughput": {
            "p50": 53,
            "p75": 40,
            "p90": 32,
            "p95": 27.6,
            "p99": 17.92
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
          "cacheHitRate": 0.9023418737339945,
          "streamCancellation": true,
          "throughput": {
            "p50": 178,
            "p75": 125.75,
            "p90": 85.1,
            "p95": 66,
            "p99": 38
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
          "cacheHitRate": 0.2133303691423717,
          "streamCancellation": true,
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
          "endpointId": "d5e5b37c-75fd-480e-9a1b-0d574a5edcc5",
          "cacheHitRate": 0.8395134913924542,
          "streamCancellation": true,
          "throughput": {
            "p50": 115,
            "p75": 80,
            "p90": 57,
            "p95": 44,
            "p99": 26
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
          "endpointId": "23363b6e-be0a-4791-a053-3f43d3df7e97",
          "cacheHitRate": 0.9171553582280526,
          "streamCancellation": true,
          "throughput": {
            "p50": 75,
            "p75": 50,
            "p90": 28.1,
            "p95": 19,
            "p99": 9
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
          "cacheHitRate": 0.9123439959777595,
          "streamCancellation": true,
          "throughput": {
            "p50": 84,
            "p75": 69,
            "p90": 51,
            "p95": 39.55,
            "p99": 25.91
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
          "cacheHitRate": 0.7914798697981577,
          "streamCancellation": true,
          "throughput": {
            "p50": 56,
            "p75": 42,
            "p90": 29,
            "p95": 22,
            "p99": 13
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
          "cacheHitRate": 0.642102565509937,
          "streamCancellation": false,
          "throughput": {
            "p50": 36,
            "p75": 23,
            "p90": 12,
            "p95": 8,
            "p99": 5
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
          "cacheHitRate": 0.839780835479792,
          "streamCancellation": true,
          "throughput": {
            "p50": 24,
            "p75": 14,
            "p90": 9,
            "p95": 7,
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
          "endpointId": "2cb99d93-8f72-47e1-8d8e-6fc3e43ff529",
          "cacheHitRate": 0.9117357817978451,
          "streamCancellation": false,
          "throughput": {
            "p50": 45,
            "p75": 38,
            "p90": 30,
            "p95": 25,
            "p99": 16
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
          "cacheHitRate": 0.9022681145464512,
          "streamCancellation": true,
          "throughput": {
            "p50": 61,
            "p75": 46,
            "p90": 35,
            "p95": 29.4,
            "p99": 19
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
          "cacheHitRate": 0.44636335328742915,
          "streamCancellation": true,
          "throughput": {
            "p50": 24,
            "p75": 20,
            "p90": 17,
            "p95": 15,
            "p99": 10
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
          "cacheHitRate": 0.9203974391473208,
          "streamCancellation": true,
          "throughput": {
            "p50": 92,
            "p75": 66,
            "p90": 37,
            "p95": 26,
            "p99": 14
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
          "cacheHitRate": 0.93966658452519,
          "streamCancellation": true,
          "throughput": {
            "p50": 40,
            "p75": 31,
            "p90": 22,
            "p95": 18,
            "p99": 10.66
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
          "cacheHitRate": 0.8647678189998147,
          "streamCancellation": true,
          "throughput": {
            "p50": 34,
            "p75": 27,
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
          "endpointId": "4198da12-ea7b-4d51-a112-07b13729507c",
          "cacheHitRate": 0.6484097023428242,
          "streamCancellation": true,
          "throughput": {
            "p50": 7,
            "p75": 2.5,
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
          "endpointId": "3ff5bd90-861a-4aa0-9685-9af317fee05b",
          "cacheHitRate": 0.8378450863154361,
          "streamCancellation": true,
          "throughput": {
            "p50": 46,
            "p75": 36,
            "p90": 25,
            "p95": 20,
            "p99": 13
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
          "cacheHitRate": 0.8574092380618604,
          "streamCancellation": true,
          "throughput": {
            "p50": 22,
            "p75": 18,
            "p90": 14,
            "p95": 12,
            "p99": 8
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
          "cacheHitRate": 0.7700745918396498,
          "streamCancellation": true,
          "throughput": {
            "p50": 47,
            "p75": 32,
            "p90": 21,
            "p95": 17,
            "p99": 11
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
          "cacheHitRate": 0.8434710067470843,
          "streamCancellation": false,
          "throughput": {
            "p50": 46,
            "p75": 33,
            "p90": 21,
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
          "endpointId": "5887e06d-10f1-424b-b440-496442340075",
          "cacheHitRate": 0.9257074177802559,
          "streamCancellation": false,
          "throughput": {
            "p50": 72,
            "p75": 54,
            "p90": 35,
            "p95": 25,
            "p99": 14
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
          "cacheHitRate": 0.48157533666779195,
          "streamCancellation": false,
          "throughput": {
            "p50": 40,
            "p75": 34,
            "p90": 27,
            "p95": 22,
            "p99": 15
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
          "endpointId": "2327dc5f-daf6-4106-b4bd-0633037f93c7",
          "cacheHitRate": 0.941851485569089,
          "streamCancellation": true,
          "throughput": {
            "p50": 26,
            "p75": 12,
            "p90": 10,
            "p95": 8,
            "p99": 3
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
          "cacheHitRate": 0.7993826975073333,
          "streamCancellation": false,
          "throughput": {
            "p50": 74,
            "p75": 54,
            "p90": 35,
            "p95": 27,
            "p99": 15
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
          "cacheHitRate": 0.7267386976810067,
          "streamCancellation": true,
          "throughput": {
            "p50": 22,
            "p75": 18,
            "p90": 13,
            "p95": 11,
            "p99": 7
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
          "cacheHitRate": 0.7346625464413333,
          "streamCancellation": true,
          "throughput": {
            "p50": 68,
            "p75": 53,
            "p90": 39,
            "p95": 31.55,
            "p99": 21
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
          "cacheHitRate": 0.0712921539476032,
          "streamCancellation": true,
          "throughput": {
            "p50": 33,
            "p75": 29,
            "p90": 25,
            "p95": 23,
            "p99": 18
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
          "cacheHitRate": 0.9296390812525639,
          "streamCancellation": true,
          "throughput": {
            "p50": 22,
            "p75": 14,
            "p90": 10,
            "p95": 8,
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
          "endpointId": "aa4952b2-82c8-4903-bb9b-3d6dfb69ce11",
          "cacheHitRate": 0.9254330442237003,
          "streamCancellation": false,
          "throughput": {
            "p50": 30,
            "p75": 19,
            "p90": 11.6,
            "p95": 9,
            "p99": 6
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
          "cacheHitRate": 0.791230143990016,
          "streamCancellation": true,
          "throughput": {
            "p50": 58,
            "p75": 47,
            "p90": 33,
            "p95": 26,
            "p99": 11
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
          "cacheHitRate": 0.9423818737935123,
          "streamCancellation": true,
          "throughput": {
            "p50": 87,
            "p75": 59,
            "p90": 34,
            "p95": 19,
            "p99": 7.47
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
          "cacheHitRate": 0.9441522326878706,
          "streamCancellation": true,
          "throughput": {
            "p50": 82,
            "p75": 52,
            "p90": 23,
            "p95": 15,
            "p99": 7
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
          "cacheHitRate": 0.7501122174094946,
          "streamCancellation": false,
          "throughput": {
            "p50": 59,
            "p75": 39,
            "p90": 28.7,
            "p95": 22.05,
            "p99": 11.01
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
          "cacheHitRate": 0.9176438184821509,
          "streamCancellation": true,
          "throughput": {
            "p50": 54,
            "p75": 35,
            "p90": 22,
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
          "endpointId": "5e042a92-6830-4507-84a4-9e1c6f113b90",
          "cacheHitRate": 0.9338871847433523,
          "streamCancellation": false,
          "throughput": {
            "p50": 105,
            "p75": 82,
            "p90": 59,
            "p95": 45,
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
          "endpointId": "5eda388a-b3d8-4675-b373-f29d82e6d6f8",
          "cacheHitRate": 0.9335534567597741,
          "streamCancellation": false,
          "throughput": {
            "p50": 56,
            "p75": 32.5,
            "p90": 27.2,
            "p95": 17.1,
            "p99": 12.06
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
          "endpointId": "712e92eb-deda-4b89-9124-128af11f1f9b",
          "cacheHitRate": 0.8543307869863229,
          "streamCancellation": true,
          "throughput": {
            "p50": 55,
            "p75": 33,
            "p90": 18,
            "p95": 13,
            "p99": 6.91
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
          "endpointId": "1673eb0e-30e5-47ba-9924-00bf8131f9b0",
          "cacheHitRate": 0.646431169795103,
          "streamCancellation": false,
          "throughput": {
            "p50": 175,
            "p75": 135,
            "p90": 110,
            "p95": 95,
            "p99": 59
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
          "cacheHitRate": 0.8695333055611477,
          "streamCancellation": true,
          "throughput": {
            "p50": 214,
            "p75": 163,
            "p90": 110,
            "p95": 79.8,
            "p99": 36.56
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
          "cacheHitRate": 0.35003521551238376,
          "streamCancellation": true,
          "throughput": {
            "p50": 110,
            "p75": 93,
            "p90": 82,
            "p95": 73,
            "p99": 42.11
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
          "cacheHitRate": 0.7802059537727716,
          "streamCancellation": true,
          "throughput": {
            "p50": 61.5,
            "p75": 48,
            "p90": 35,
            "p95": 26.05,
            "p99": 12.41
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
          "cacheHitRate": 0.9215075412189597,
          "streamCancellation": true,
          "throughput": {
            "p50": 163,
            "p75": 90,
            "p90": 49.8,
            "p95": 36.9,
            "p99": 20.45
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
          "cacheHitRate": 0.5079411329048754,
          "streamCancellation": false,
          "throughput": {
            "p50": 173,
            "p75": 132,
            "p90": 98,
            "p95": 79,
            "p99": 39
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
          "cacheHitRate": 0.2543589255562907,
          "streamCancellation": false,
          "throughput": {
            "p50": 58,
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
          "endpointId": "c23050de-e072-4c61-81a5-df71513dd477",
          "cacheHitRate": 0.60715449626582,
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
          "endpointId": "c6e051f7-8cb8-453b-9833-5dd708b8a48f",
          "cacheHitRate": 0.8385897743894528,
          "streamCancellation": true,
          "throughput": {
            "p50": 193,
            "p75": 128,
            "p90": 76,
            "p95": 55.1,
            "p99": 22.02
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
          "cacheHitRate": 0.7853031032501572,
          "streamCancellation": true,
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
          "endpointId": "50179d31-3430-4e07-913a-e3171ef11851",
          "cacheHitRate": 0.428038297576957,
          "streamCancellation": true,
          "throughput": {
            "p50": 194,
            "p75": 145,
            "p90": 105,
            "p95": 75.3,
            "p99": 20.2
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
          "endpointId": "72416acd-887a-4940-9ccc-1f22d9e17dbc",
          "cacheHitRate": 0.8964099449264203,
          "streamCancellation": true,
          "throughput": {
            "p50": 37,
            "p75": 28,
            "p90": 20,
            "p95": 15,
            "p99": 7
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
          "endpointId": "a809e106-5f12-4333-ab6b-64d1e4f1d76a",
          "cacheHitRate": 0.774284616935542,
          "streamCancellation": true,
          "throughput": {
            "p50": 23.5,
            "p75": 14,
            "p90": 9,
            "p95": 6,
            "p99": 3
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
          "cacheHitRate": 0.8384799243411638,
          "streamCancellation": true,
          "throughput": {
            "p50": 56,
            "p75": 44,
            "p90": 31,
            "p95": 24,
            "p99": 8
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
          "cacheHitRate": 0.9068229550542338,
          "streamCancellation": true,
          "throughput": {
            "p50": 90,
            "p75": 59,
            "p90": 37,
            "p95": 26,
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
          "endpointId": "11786268-f727-4553-928a-5b0d8033b513",
          "cacheHitRate": 0.9290821614159612,
          "streamCancellation": true,
          "throughput": {
            "p50": 104,
            "p75": 76,
            "p90": 54,
            "p95": 39,
            "p99": 17.39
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
          "cacheHitRate": 0.7059404240041336,
          "streamCancellation": true,
          "throughput": {
            "p50": 24,
            "p75": 14,
            "p90": 8,
            "p95": 6,
            "p99": 3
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
          "cacheHitRate": 0.736436603952177,
          "streamCancellation": true,
          "throughput": {
            "p50": 83,
            "p75": 53,
            "p90": 33,
            "p95": 25,
            "p99": 16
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
          "cacheHitRate": 0.12964163398371492,
          "streamCancellation": true,
          "throughput": {
            "p50": 31,
            "p75": 25,
            "p90": 18,
            "p95": 14,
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
          "endpointId": "c478ed38-0e42-4666-a9fd-e6362d9766da",
          "cacheHitRate": 0.5587393745880386,
          "streamCancellation": true,
          "throughput": {
            "p50": 27,
            "p75": 17,
            "p90": 10,
            "p95": 7,
            "p99": 4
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
          "cacheHitRate": 0.7288101900630952,
          "streamCancellation": true,
          "throughput": {
            "p50": 77,
            "p75": 60,
            "p90": 41,
            "p95": 32,
            "p99": 20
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
          "cacheHitRate": 0.8667818603590417,
          "streamCancellation": true,
          "throughput": {
            "p50": 38,
            "p75": 26,
            "p90": 14,
            "p95": 10,
            "p99": 5.59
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
          "cacheHitRate": 0.11668936662399841,
          "streamCancellation": false,
          "throughput": {
            "p50": 59,
            "p75": 54,
            "p90": 46,
            "p95": 41,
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
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "27282490-4d6e-49c8-98d5-8f2263cd117f",
          "cacheHitRate": 0.9095995529937322,
          "streamCancellation": false,
          "throughput": {
            "p50": 95,
            "p75": 68,
            "p90": 55,
            "p95": 43,
            "p99": 29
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
          "cacheHitRate": 0.9232716752344371,
          "streamCancellation": true,
          "throughput": {
            "p50": 60,
            "p75": 49,
            "p90": 43,
            "p95": 38,
            "p99": 23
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
          "status": -2,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "4d67d501-6f88-4519-b572-320d1e451f9d",
          "cacheHitRate": 0.697032633031273,
          "streamCancellation": false,
          "throughput": {
            "p50": 54,
            "p75": 43,
            "p90": 29,
            "p95": 20,
            "p99": 10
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
          "cacheHitRate": 0.685569465613203,
          "streamCancellation": false,
          "throughput": {
            "p50": 71,
            "p75": 68,
            "p90": 60,
            "p95": 53.45,
            "p99": 36.29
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
          "endpointId": "79b19118-e3b3-4aec-b090-f6d4777769f6",
          "cacheHitRate": 0.11233797465355351,
          "streamCancellation": true,
          "throughput": {
            "p50": 42,
            "p75": 26,
            "p90": 14,
            "p95": 10,
            "p99": 5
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
          "cacheHitRate": 0.1659904770331807,
          "streamCancellation": true,
          "throughput": {
            "p50": 51.5,
            "p75": 26,
            "p90": 12,
            "p95": 7,
            "p99": 3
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
          "cacheHitRate": 0.9008121707865,
          "streamCancellation": true,
          "throughput": {
            "p50": 104,
            "p75": 80,
            "p90": 63,
            "p95": 54,
            "p99": 31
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
          "endpointId": "e4f4a133-62d8-426f-b516-918e876954b6",
          "cacheHitRate": 0.7444652116026873,
          "streamCancellation": false,
          "throughput": {
            "p50": 64,
            "p75": 51,
            "p90": 39,
            "p95": 33,
            "p99": 17.97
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
          "cacheHitRate": 0.9103416280442295,
          "streamCancellation": true,
          "throughput": {
            "p50": 93,
            "p75": 75,
            "p90": 62,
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
          "endpointId": "fcd269ed-cf26-4492-a7de-57bb66d6b3ea",
          "cacheHitRate": 0.917350971505933,
          "streamCancellation": false,
          "throughput": {
            "p50": 94,
            "p75": 59,
            "p90": 27,
            "p95": 21,
            "p99": 11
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
          "endpointId": "dd64dfe2-61e9-437b-bc86-c0755f48d630",
          "cacheHitRate": 0.913354991123949,
          "streamCancellation": true,
          "throughput": {
            "p50": 81,
            "p75": 65,
            "p90": 50,
            "p95": 40.75,
            "p99": 21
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
          "cacheHitRate": 0.7490991092923827,
          "streamCancellation": false,
          "throughput": {
            "p50": 81,
            "p75": 65,
            "p90": 50,
            "p95": 43,
            "p99": 31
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
          "cacheHitRate": 0.4959321892106572,
          "streamCancellation": true,
          "throughput": {
            "p50": 49,
            "p75": 40,
            "p90": 33,
            "p95": 28,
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
          "cacheHitRate": 0.7325594627717338,
          "streamCancellation": false,
          "throughput": {
            "p50": 59,
            "p75": 43,
            "p90": 36,
            "p95": 33,
            "p99": 25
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
          "cacheHitRate": 0.8987310570390062,
          "streamCancellation": true,
          "throughput": {
            "p50": 58,
            "p75": 51,
            "p90": 45,
            "p95": 42,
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
          "endpointId": "235a0f49-0546-4324-a5f1-e4f21d824302",
          "cacheHitRate": 0.6248097758338229,
          "streamCancellation": true,
          "throughput": {
            "p50": 85,
            "p75": 71,
            "p90": 57,
            "p95": 47,
            "p99": 29.39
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
          "cacheHitRate": 0.7749970051941276,
          "streamCancellation": false,
          "throughput": {
            "p50": 108,
            "p75": 90,
            "p90": 74,
            "p95": 64,
            "p99": 41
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
          "cacheHitRate": 0.4128938103689753,
          "streamCancellation": true,
          "throughput": {
            "p50": 69,
            "p75": 49,
            "p90": 31.8,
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
          "status": -5,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "7597ff18-b922-4a8b-afdf-1cfe97d986e3",
          "cacheHitRate": 0.06054838137458594,
          "streamCancellation": false,
          "throughput": {
            "p50": 39,
            "p75": 22,
            "p90": 11,
            "p95": 7,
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
          "cacheHitRate": 0.8972855611161765,
          "streamCancellation": false,
          "throughput": {
            "p50": 75,
            "p75": 54,
            "p90": 36,
            "p95": 25,
            "p99": 8.59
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
          "cacheHitRate": 0.9031320043257702,
          "streamCancellation": true,
          "throughput": {
            "p50": 82,
            "p75": 65,
            "p90": 40,
            "p95": 32,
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
          "endpointId": "90ba1d03-97d5-468d-b44c-f8c99e015583",
          "cacheHitRate": 0.5285934818866475,
          "streamCancellation": true,
          "throughput": {
            "p50": 102,
            "p75": 37,
            "p90": 19,
            "p95": 12,
            "p99": 7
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
          "cacheHitRate": 0.9670184091669736,
          "streamCancellation": true,
          "throughput": {
            "p50": 102,
            "p75": 66,
            "p90": 33,
            "p95": 20,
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
          "endpointId": "14352c48-92c0-4e0f-b73a-dcafd16057bf",
          "cacheHitRate": 0.8124698941429377,
          "streamCancellation": true,
          "throughput": {
            "p50": 113,
            "p75": 92,
            "p90": 72,
            "p95": 53,
            "p99": 20.96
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
          "cacheHitRate": 0.8877770409075934,
          "streamCancellation": true,
          "throughput": {
            "p50": 111,
            "p75": 93,
            "p90": 78,
            "p95": 69,
            "p99": 45.91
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
          "cacheHitRate": 0.9300722579672999,
          "streamCancellation": true,
          "throughput": {
            "p50": 82,
            "p75": 61,
            "p90": 46,
            "p95": 38,
            "p99": 26.36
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
          "cacheHitRate": 0.9122059724045649,
          "streamCancellation": true,
          "throughput": {
            "p50": 71,
            "p75": 54,
            "p90": 40.7,
            "p95": 31.35,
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
          "endpointId": "db975786-e7f6-4838-9e56-3e0b77f1bdc2",
          "cacheHitRate": 0.9167565361493019,
          "streamCancellation": true,
          "throughput": {
            "p50": 59,
            "p75": 47,
            "p90": 34,
            "p95": 27,
            "p99": 16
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
          "cacheHitRate": 0.8223172214311368,
          "streamCancellation": true,
          "throughput": {
            "p50": 105,
            "p75": 85,
            "p90": 70,
            "p95": 62,
            "p99": 43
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
          "cacheHitRate": 0.9783008917286093,
          "streamCancellation": false,
          "throughput": {
            "p50": 90,
            "p75": 56,
            "p90": 34,
            "p95": 24,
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
          "endpointId": "72e21902-3a27-4603-80b4-8e498c436474",
          "cacheHitRate": 0.9844965131567135,
          "streamCancellation": false,
          "throughput": {
            "p50": 55,
            "p75": 23,
            "p90": 16,
            "p95": 12.4,
            "p99": 10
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
          "cacheHitRate": 0.8710959997288358,
          "streamCancellation": false,
          "throughput": {
            "p50": 81,
            "p75": 54.5,
            "p90": 36.4,
            "p95": 32.7,
            "p99": 24.28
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
          "cacheHitRate": 0.6651911583190139,
          "streamCancellation": true,
          "throughput": {
            "p50": 90,
            "p75": 79,
            "p90": 68,
            "p95": 63,
            "p99": 45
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
          "cacheHitRate": 0.9356301034842461,
          "streamCancellation": true,
          "throughput": {
            "p50": 107,
            "p75": 83,
            "p90": 59,
            "p95": 47,
            "p99": 23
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
          "cacheHitRate": 0.8918248157399734,
          "streamCancellation": true,
          "throughput": {
            "p50": 141,
            "p75": 112,
            "p90": 85,
            "p95": 67,
            "p99": 29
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
          "cacheHitRate": 0.728537698904187,
          "streamCancellation": true,
          "throughput": {
            "p50": 112,
            "p75": 66,
            "p90": 33,
            "p95": 24,
            "p99": 10.24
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
          "cacheHitRate": 0.8626934264150403,
          "streamCancellation": true,
          "throughput": {
            "p50": 234,
            "p75": 121.5,
            "p90": 72,
            "p95": 61,
            "p99": 44.78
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
          "cacheHitRate": 0.8392994815664754,
          "streamCancellation": true,
          "throughput": {
            "p50": 191,
            "p75": 92,
            "p90": 57.6,
            "p95": 46.8,
            "p99": 25.16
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
          "endpointId": "d8f1ef6c-9e39-443a-adb0-e5c9d716c9b1",
          "cacheHitRate": 0.902410960665681,
          "streamCancellation": true,
          "throughput": {
            "p50": 93,
            "p75": 51,
            "p90": 31,
            "p95": 23,
            "p99": 13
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
          "endpointId": "ff554746-2f23-41b4-a264-94ee70f62cc3",
          "cacheHitRate": 0.9002447865701487,
          "streamCancellation": true,
          "throughput": {
            "p50": 93,
            "p75": 62,
            "p90": 39,
            "p95": 29,
            "p99": 12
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
          "endpointId": "223c54e7-4db1-4098-980f-47741e7637ab",
          "cacheHitRate": 0.7896434759883921,
          "streamCancellation": true,
          "throughput": {
            "p50": 97,
            "p75": 79,
            "p90": 62,
            "p95": 52,
            "p99": 33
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
          "cacheHitRate": 0.5852118163042416,
          "streamCancellation": true,
          "throughput": {
            "p50": 92,
            "p75": 75,
            "p90": 64,
            "p95": 57,
            "p99": 45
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
          "endpointId": "c1980fff-0a72-4bce-8d62-a7d3fc582200",
          "cacheHitRate": 0.5268529982076734,
          "streamCancellation": true,
          "throughput": {
            "p50": 65,
            "p75": 48,
            "p90": 32,
            "p95": 26,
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
          "endpointId": "57c1bfab-049c-4d6a-ab34-ac1007a6043b",
          "cacheHitRate": 0.797186193905589,
          "streamCancellation": true,
          "throughput": {
            "p50": 171,
            "p75": 120,
            "p90": 83,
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
          "endpointId": "d880a270-04ff-479c-b312-6246c0f985b0",
          "cacheHitRate": 0.857781027470924,
          "streamCancellation": true,
          "throughput": {
            "p50": 107,
            "p75": 67,
            "p90": 45,
            "p95": 34,
            "p99": 16.91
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
          "cacheHitRate": 0.5852863566908079,
          "streamCancellation": true,
          "throughput": {
            "p50": 110,
            "p75": 75,
            "p90": 51,
            "p95": 40,
            "p99": 26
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
          "cacheHitRate": 0.6807559256791045,
          "streamCancellation": true,
          "throughput": {
            "p50": 140,
            "p75": 112,
            "p90": 91,
            "p95": 79,
            "p99": 57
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
          "cacheHitRate": 0.8265020764001855,
          "streamCancellation": true,
          "throughput": {
            "p50": 144,
            "p75": 105,
            "p90": 73,
            "p95": 59,
            "p99": 35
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
          "cacheHitRate": 0.5168555287561655,
          "streamCancellation": true,
          "throughput": {
            "p50": 144,
            "p75": 116,
            "p90": 99,
            "p95": 89,
            "p99": 62.98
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
          "cacheHitRate": 0.5876690606271059,
          "streamCancellation": true,
          "throughput": {
            "p50": 140,
            "p75": 96,
            "p90": 61,
            "p95": 48,
            "p99": 27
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
          "cacheHitRate": 0.6083902821331486,
          "streamCancellation": true,
          "throughput": {
            "p50": 125,
            "p75": 78,
            "p90": 52,
            "p95": 41,
            "p99": 23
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
          "cacheHitRate": 0.8075167319143916,
          "streamCancellation": true,
          "throughput": {
            "p50": 150,
            "p75": 105,
            "p90": 73,
            "p95": 56,
            "p99": 27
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
          "cacheHitRate": 0.6045423046637376,
          "streamCancellation": true,
          "throughput": {
            "p50": 89,
            "p75": 61,
            "p90": 31,
            "p95": 19,
            "p99": 10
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
          "cacheHitRate": 0.9138263623139867,
          "streamCancellation": false,
          "throughput": {
            "p50": 102,
            "p75": 35,
            "p90": 24,
            "p95": 22,
            "p99": 17.5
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
          "cacheHitRate": 0.8175603525661437,
          "streamCancellation": false,
          "throughput": {
            "p50": 133,
            "p75": 91,
            "p90": 61,
            "p95": 45,
            "p99": 20.91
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
          "cacheHitRate": 0.3195242657835862,
          "streamCancellation": true,
          "throughput": {
            "p50": 86,
            "p75": 62,
            "p90": 35,
            "p95": 24,
            "p99": 11.91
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
          "cacheHitRate": 0.5594910794793081,
          "streamCancellation": true,
          "throughput": {
            "p50": 54,
            "p75": 45,
            "p90": 38,
            "p95": 29,
            "p99": 22.75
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
          "cacheHitRate": 0.7130334050140309,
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
          "endpointId": "9c83b6fb-0614-4d50-b30b-123a09ba354a",
          "cacheHitRate": 0.6209641157026852,
          "streamCancellation": true,
          "throughput": {
            "p50": 80,
            "p75": 59.75,
            "p90": 40.7,
            "p95": 37,
            "p99": 25.68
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
          "endpointId": "f098dac5-389b-4ba6-baa1-327d1c2f73a6",
          "cacheHitRate": 0.875738770143154,
          "streamCancellation": false,
          "throughput": {
            "p50": 119,
            "p75": 81,
            "p90": 55,
            "p95": 41,
            "p99": 21.5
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
          "endpointId": "7c625951-5a90-46e0-a2ba-c14b9fda1bed",
          "cacheHitRate": 0.8973987332173184,
          "streamCancellation": false,
          "throughput": {
            "p50": 113,
            "p75": 76,
            "p90": 51,
            "p95": 42,
            "p99": 22.22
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
          "status": -2,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "e48f3cc5-cecd-4095-99e2-297f51f36d7b",
          "cacheHitRate": 0.9611549477791101,
          "streamCancellation": false,
          "throughput": {
            "p50": 51,
            "p75": 38,
            "p90": 27,
            "p95": 6,
            "p99": 0.72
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
          "endpointId": "a50c19c5-10cf-488f-b9cc-10e88e429de1",
          "cacheHitRate": 0.4827598665587601,
          "streamCancellation": true,
          "throughput": {
            "p50": 56,
            "p75": 44,
            "p90": 29,
            "p95": 22,
            "p99": 14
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
          "cacheHitRate": 0.5019205888026173,
          "streamCancellation": true,
          "throughput": {
            "p50": 45.5,
            "p75": 31,
            "p90": 19.6,
            "p95": 14.35,
            "p99": 7.43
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
          "endpointId": "f967eede-84b1-45f9-8c98-50f4feb2d8a8",
          "cacheHitRate": 0.7561176787048529,
          "streamCancellation": true,
          "throughput": {
            "p50": 156,
            "p75": 97,
            "p90": 65,
            "p95": 51,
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
          "endpointId": "fa22fe84-7ea9-49b0-a8eb-4d87ede9de31",
          "cacheHitRate": 0.7102646938575505,
          "streamCancellation": true,
          "throughput": {
            "p50": 87,
            "p75": 73,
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
          "endpointId": "13515b01-fed6-4afb-a382-ca3b4d7d7b8b",
          "cacheHitRate": 0.653310623421937,
          "streamCancellation": true,
          "throughput": {
            "p50": 58,
            "p75": 50,
            "p90": 43,
            "p95": 38,
            "p99": 28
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
          "status": -2,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "6c87821c-5d00-4143-99dd-0aeeacf04b74",
          "cacheHitRate": 0.5580856184752363,
          "streamCancellation": true,
          "throughput": {
            "p50": 48,
            "p75": 8,
            "p90": 7,
            "p95": 7,
            "p99": 6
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
          "cacheHitRate": 0.6461979886344685,
          "streamCancellation": true,
          "throughput": {
            "p50": 46.5,
            "p75": 33,
            "p90": 23.3,
            "p95": 21,
            "p99": 16.33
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
          "cacheHitRate": 0.5519557654191402,
          "streamCancellation": true,
          "throughput": {
            "p50": 64,
            "p75": 44,
            "p90": 30,
            "p95": 24,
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
          "endpointId": "0e1551d3-81dd-4460-8d20-2377c799e90a",
          "cacheHitRate": 0.6676662635160555,
          "streamCancellation": true,
          "throughput": {
            "p50": 148,
            "p75": 112,
            "p90": 91,
            "p95": 80,
            "p99": 58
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
          "cacheHitRate": 0.6496054592722855,
          "streamCancellation": false,
          "throughput": {
            "p50": 103,
            "p75": 87,
            "p90": 60,
            "p95": 49.5,
            "p99": 35.9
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
          "cacheHitRate": 0.5442256330069865,
          "streamCancellation": true,
          "throughput": {
            "p50": 65,
            "p75": 47,
            "p90": 32,
            "p95": 25,
            "p99": 16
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
          "cacheHitRate": 0.398095652068313,
          "streamCancellation": true,
          "throughput": {
            "p50": 53,
            "p75": 38,
            "p90": 26,
            "p95": 20,
            "p99": 13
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
          "cacheHitRate": 0.7314133536726731,
          "streamCancellation": true,
          "throughput": {
            "p50": 41,
            "p75": 34.75,
            "p90": 27,
            "p95": 21.2,
            "p99": 10.71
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
          "cacheHitRate": 0.47399641314216967,
          "streamCancellation": true,
          "throughput": {
            "p50": 109,
            "p75": 77,
            "p90": 53,
            "p95": 42,
            "p99": 27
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
          "cacheHitRate": 0.3889440582588547,
          "streamCancellation": true,
          "throughput": {
            "p50": 62,
            "p75": 46,
            "p90": 34,
            "p95": 29,
            "p99": 16.64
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
          "cacheHitRate": 0.7756661836052465,
          "streamCancellation": true,
          "throughput": {
            "p50": 133,
            "p75": 86.75,
            "p90": 60,
            "p95": 48,
            "p99": 34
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
          "endpointId": "e4495a5b-36ee-45b8-be70-95af1fa34dc7",
          "cacheHitRate": 0.1495557577773062,
          "streamCancellation": false,
          "throughput": {
            "p50": 18.5,
            "p75": 12,
            "p90": 8,
            "p95": 6,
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
          "cacheHitRate": 0.776621134478626,
          "streamCancellation": true,
          "throughput": {
            "p50": 93,
            "p75": 50,
            "p90": 23,
            "p95": 17,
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
          "endpointId": "784c9d91-dce7-4a89-adc1-98960547e58e",
          "cacheHitRate": 0.7304610896947188,
          "streamCancellation": true,
          "throughput": {
            "p50": 84,
            "p75": 54,
            "p90": 34,
            "p95": 26,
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
          "endpointId": "5a4f83c9-eb01-4268-a607-eaf6d5ce435a",
          "cacheHitRate": 0.9589594824402872,
          "streamCancellation": true,
          "throughput": {
            "p50": 73,
            "p75": 44,
            "p90": 25,
            "p95": 17,
            "p99": 6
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
          "cacheHitRate": 0.7571510707558398,
          "streamCancellation": true,
          "throughput": {
            "p50": 90,
            "p75": 59,
            "p90": 31,
            "p95": 20,
            "p99": 9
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
          "cacheHitRate": 0.9418787012538852,
          "streamCancellation": false,
          "throughput": {
            "p50": 35,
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
          "endpointId": "db2974fc-c652-453b-a8b2-35e2d63de966",
          "cacheHitRate": 0.28053723254459734,
          "streamCancellation": true,
          "throughput": {
            "p50": 204,
            "p75": 114,
            "p90": 53,
            "p95": 38,
            "p99": 7.76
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
          "cacheHitRate": 0.7086269984639791,
          "streamCancellation": false,
          "throughput": {
            "p50": 60,
            "p75": 29,
            "p90": 23,
            "p95": 20,
            "p99": 14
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
          "endpointId": "b5b076de-19fd-4e5c-adc2-2420a425969e",
          "cacheHitRate": 0.9636225128781589,
          "streamCancellation": false,
          "throughput": {
            "p50": 55,
            "p75": 32,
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
          "endpointId": "5a80a95d-eac2-4bd6-bc5d-8c7ea5447905",
          "cacheHitRate": 0.9465978157198404,
          "streamCancellation": true,
          "throughput": {
            "p50": 51,
            "p75": 42,
            "p90": 31.6,
            "p95": 22.8,
            "p99": 15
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
          "cacheHitRate": 0.9461926860487363,
          "streamCancellation": true,
          "throughput": {
            "p50": 72,
            "p75": 60,
            "p90": 44,
            "p95": 35.9,
            "p99": 16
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
          "endpointId": "c00f8f3f-fcaf-4087-92b2-60d0b8402813",
          "cacheHitRate": 0.8688374546189621,
          "streamCancellation": false,
          "throughput": {
            "p50": 68,
            "p75": 51,
            "p90": 35,
            "p95": 25,
            "p99": 10.91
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
          "cacheHitRate": 0.8937166227026173,
          "streamCancellation": false,
          "throughput": {
            "p50": 74,
            "p75": 56,
            "p90": 44,
            "p95": 31,
            "p99": 14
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
          "cacheHitRate": 0.9169444817383777,
          "streamCancellation": true,
          "throughput": {
            "p50": 32,
            "p75": 20,
            "p90": 6,
            "p95": 4,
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
          "endpointId": "86222e91-4c6b-4fd6-823d-9e3de0b044fa",
          "cacheHitRate": 0.7367434257139365,
          "streamCancellation": true,
          "throughput": {
            "p50": 105,
            "p75": 87,
            "p90": 68,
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
          "endpointId": "109db0e9-3511-468c-9a73-a8128eed7137",
          "cacheHitRate": 0.8861286673593164,
          "streamCancellation": true,
          "throughput": {
            "p50": 153,
            "p75": 116,
            "p90": 77,
            "p95": 55,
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
          "endpointId": "515ff417-d0f5-4455-9f58-b5a82be6d842",
          "cacheHitRate": 0.8295366704275852,
          "streamCancellation": true,
          "throughput": {
            "p50": 57,
            "p75": 51,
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
          "endpointId": "f63eff9a-3ae9-4bad-9303-ba1709491054",
          "cacheHitRate": 0.9061512129820817,
          "streamCancellation": true,
          "throughput": {
            "p50": 152,
            "p75": 118,
            "p90": 80,
            "p95": 56.8,
            "p99": 23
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
          "cacheHitRate": 0.9058031145996521,
          "streamCancellation": true,
          "throughput": {
            "p50": 50,
            "p75": 39,
            "p90": 27,
            "p95": 20,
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
          "cacheHitRate": 0.5803839321009363,
          "streamCancellation": true,
          "throughput": {
            "p50": 59,
            "p75": 42,
            "p90": 28.1,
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
          "endpointId": "6260c35a-6fd4-44be-98c0-3c3d4edbb56f",
          "cacheHitRate": 0.7575919775582993,
          "streamCancellation": true,
          "throughput": {
            "p50": 63,
            "p75": 42,
            "p90": 25,
            "p95": 17,
            "p99": 7.62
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
          "cacheHitRate": 0.7674518270271532,
          "streamCancellation": true,
          "throughput": {
            "p50": 217,
            "p75": 161,
            "p90": 116,
            "p95": 78.55,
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
          "endpointId": "1a04bc11-2f37-41df-9b63-b0bd605a32df",
          "cacheHitRate": 0.7999283013095264,
          "streamCancellation": true,
          "throughput": {
            "p50": 80,
            "p75": 66,
            "p90": 54,
            "p95": 45.25,
            "p99": 35.25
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
          "cacheHitRate": 0.8180521757081733,
          "streamCancellation": false,
          "throughput": {
            "p50": 64,
            "p75": 59,
            "p90": 54,
            "p95": 51,
            "p99": 43.99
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
          "cacheHitRate": 0.8178497373219278,
          "streamCancellation": true,
          "throughput": {
            "p50": 102,
            "p75": 81,
            "p90": 64,
            "p95": 52.2,
            "p99": 22.64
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
          "cacheHitRate": 0.6509580550936422,
          "streamCancellation": true,
          "throughput": {
            "p50": 91,
            "p75": 82,
            "p90": 71,
            "p95": 60.55,
            "p99": 41.11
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
          "cacheHitRate": 0.6400935869411478,
          "streamCancellation": true,
          "throughput": {
            "p50": 59,
            "p75": 36,
            "p90": 22,
            "p95": 15,
            "p99": 7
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
          "cacheHitRate": 0.6264062570610104,
          "streamCancellation": true,
          "throughput": {
            "p50": 60,
            "p75": 36,
            "p90": 20,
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
          "cacheHitRate": 0.8856552464016377,
          "streamCancellation": false,
          "throughput": {
            "p50": 66,
            "p75": 42,
            "p90": 34,
            "p95": 31.2,
            "p99": 24.52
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
          "cacheHitRate": 0.841215538854994,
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
          "endpointId": "f842b990-479a-4ef3-b883-0caaf1da5932",
          "cacheHitRate": 0.5472971790819431,
          "streamCancellation": false,
          "throughput": {
            "p50": 91,
            "p75": 72,
            "p90": 57,
            "p95": 48,
            "p99": 22.19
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
          "cacheHitRate": 0.6747697804838765,
          "streamCancellation": false,
          "throughput": {
            "p50": 79,
            "p75": 55,
            "p90": 32.4,
            "p95": 25,
            "p99": 15.82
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
          "cacheHitRate": 0.8409611600342307,
          "streamCancellation": true,
          "throughput": {
            "p50": 86,
            "p75": 60,
            "p90": 45,
            "p95": 39,
            "p99": 19.8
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
          "cacheHitRate": 0.844071447519429,
          "streamCancellation": true,
          "throughput": {
            "p50": 143,
            "p75": 116,
            "p90": 93,
            "p95": 80,
            "p99": 53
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
          "cacheHitRate": 0.6123056113091839,
          "streamCancellation": true,
          "throughput": {
            "p50": 72,
            "p75": 56,
            "p90": 42,
            "p95": 36,
            "p99": 26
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
          "cacheHitRate": 0.5143848425126003,
          "streamCancellation": true,
          "throughput": {
            "p50": 70,
            "p75": 55,
            "p90": 40,
            "p95": 32,
            "p99": 19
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
          "cacheHitRate": 0.5501052999118459,
          "streamCancellation": true,
          "throughput": {
            "p50": 131,
            "p75": 103,
            "p90": 82,
            "p95": 67,
            "p99": 32.62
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
          "cacheHitRate": 0.8421035800591677,
          "streamCancellation": true,
          "throughput": {
            "p50": 101,
            "p75": 78,
            "p90": 61,
            "p95": 53,
            "p99": 30.2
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
          "cacheHitRate": 0.9371744526384831,
          "streamCancellation": true,
          "throughput": {
            "p50": 39,
            "p75": 27,
            "p90": 19,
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
          "endpointId": "f1f2235c-fe8d-485e-b3b2-64b9c0665af1",
          "cacheHitRate": 0.7317891114122087,
          "streamCancellation": false,
          "throughput": {
            "p50": 142,
            "p75": 70,
            "p90": 25,
            "p95": 11,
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
          "endpointId": "4c134f42-ca48-4e2b-9668-3b7f118f90ba",
          "cacheHitRate": 0.8142503954496321,
          "streamCancellation": true,
          "throughput": {
            "p50": 236,
            "p75": 154.5,
            "p90": 113,
            "p95": 89.9,
            "p99": 54.56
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
          "cacheHitRate": 0.7134000160994639,
          "streamCancellation": true,
          "throughput": {
            "p50": 376.5,
            "p75": 264.75,
            "p90": 173.5,
            "p95": 125,
            "p99": 67.55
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
          "cacheHitRate": 0.8209908745432777,
          "streamCancellation": false,
          "throughput": {
            "p50": 106.5,
            "p75": 77.75,
            "p90": 38,
            "p95": 31.15,
            "p99": 22.09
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
          "endpointId": "c02dc976-15cf-47bb-9d26-bd5250f94b8d",
          "cacheHitRate": 0.29144564626142727,
          "streamCancellation": false,
          "throughput": {
            "p50": 43,
            "p75": 31,
            "p90": 25,
            "p95": 21,
            "p99": 12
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
          "cacheHitRate": 0.7390991370600466,
          "streamCancellation": true,
          "throughput": {
            "p50": 53,
            "p75": 39,
            "p90": 31,
            "p95": 26,
            "p99": 15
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
          "cacheHitRate": 0.7587170627521043,
          "streamCancellation": true,
          "throughput": {
            "p50": 72,
            "p75": 45,
            "p90": 26,
            "p95": 16,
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
          "cacheHitRate": 0.6785115520309961,
          "streamCancellation": true,
          "throughput": {
            "p50": 64,
            "p75": 53,
            "p90": 46,
            "p95": 42,
            "p99": 35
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
          "cacheHitRate": 0.8632491656562826,
          "streamCancellation": true,
          "throughput": {
            "p50": 141,
            "p75": 97,
            "p90": 64,
            "p95": 44,
            "p99": 19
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
          "cacheHitRate": 0.6453136808780064,
          "streamCancellation": false,
          "throughput": {
            "p50": 210,
            "p75": 197,
            "p90": 179,
            "p95": 169.4,
            "p99": 138.16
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
          "cacheHitRate": 0.7402656033101958,
          "streamCancellation": true,
          "throughput": {
            "p50": 401,
            "p75": 254,
            "p90": 156,
            "p95": 117,
            "p99": 71.91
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
          "cacheHitRate": 0.3021761725978561,
          "streamCancellation": false,
          "throughput": {
            "p50": 80,
            "p75": 34,
            "p90": 12,
            "p95": 9,
            "p99": 7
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
          "cacheHitRate": 0.024726115649003497,
          "streamCancellation": true,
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
          "endpointId": "214262f7-b9f8-44a9-860d-001c353a9fb7",
          "cacheHitRate": 0.7892581920501488,
          "streamCancellation": false,
          "throughput": {
            "p50": 131,
            "p75": 103,
            "p90": 80,
            "p95": 67.1,
            "p99": 41.44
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
          "cacheHitRate": 0.7011554113561473,
          "streamCancellation": true,
          "throughput": {
            "p50": 48,
            "p75": 40,
            "p90": 35,
            "p95": 32,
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
          "cacheHitRate": 0.30628151931227693,
          "streamCancellation": true,
          "throughput": {
            "p50": 94,
            "p75": 73.75,
            "p90": 59.4,
            "p95": 51.45,
            "p99": 9.96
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
          "cacheHitRate": 0.790988800588551,
          "streamCancellation": true,
          "throughput": {
            "p50": 230,
            "p75": 197,
            "p90": 149.2,
            "p95": 128.2,
            "p99": 84.04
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
          "cacheHitRate": 0.4501187636582119,
          "streamCancellation": true,
          "throughput": {
            "p50": 36,
            "p75": 32,
            "p90": 29.9,
            "p95": 28.45,
            "p99": 25
          }
        },
        {
          "provider": "PrimeIntellect",
          "tag": "primeintellect/fp8",
          "tier": null,
          "rates": [
            0.233,
            0.049,
            2.136
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "a5d87341-6ae9-4c73-94c3-447f3c3b6373",
          "cacheHitRate": 0.6231886869127304,
          "streamCancellation": false,
          "throughput": {
            "p50": 67,
            "p75": 47,
            "p90": 37,
            "p95": 32,
            "p99": 22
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
          "cacheHitRate": 0.43942305235297313,
          "streamCancellation": true,
          "throughput": {
            "p50": 108,
            "p75": 79,
            "p90": 60,
            "p95": 47,
            "p99": 33.86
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
          "cacheHitRate": 0.1147972909451558,
          "streamCancellation": true,
          "throughput": {
            "p50": 69,
            "p75": 59,
            "p90": 52.9,
            "p95": 49.95,
            "p99": 27.51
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
          "cacheHitRate": 0.03647001084493533,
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
          "endpointId": "255a02bd-df93-4ea7-bda9-44d4373aae18",
          "cacheHitRate": 0.4823140549677808,
          "streamCancellation": false,
          "throughput": {
            "p50": 68,
            "p75": 54,
            "p90": 40,
            "p95": 31,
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
          "cacheHitRate": 0.9385357434036761,
          "streamCancellation": false,
          "throughput": {
            "p50": 213,
            "p75": 149,
            "p90": 107,
            "p95": 79,
            "p99": 37.32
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
          "cacheHitRate": 0.4346158064921254,
          "streamCancellation": false,
          "throughput": {
            "p50": 273,
            "p75": 209,
            "p90": 108.6,
            "p95": 85,
            "p99": 29.64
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
            "p50": 27,
            "p75": 16,
            "p90": 8,
            "p95": 6,
            "p99": 2.15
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
          "cacheHitRate": 0.25273145141512743,
          "streamCancellation": true,
          "throughput": {
            "p50": 176.5,
            "p75": 108,
            "p90": 69,
            "p95": 49.45,
            "p99": 33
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
          "cacheHitRate": 0.488122554638935,
          "streamCancellation": true,
          "throughput": {
            "p50": 1610,
            "p75": 330,
            "p90": 231,
            "p95": 195,
            "p99": 109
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
          "endpointId": "d7e7eb39-4ba4-44f2-a447-020dab97a25d",
          "cacheHitRate": 0.8906557786035222,
          "streamCancellation": true,
          "throughput": {
            "p50": 79,
            "p75": 59,
            "p90": 42,
            "p95": 31,
            "p99": 17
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
          "cacheHitRate": 0.9396927625862881,
          "streamCancellation": true,
          "throughput": {
            "p50": 117,
            "p75": 99,
            "p90": 81,
            "p95": 66,
            "p99": 32.61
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
          "cacheHitRate": 0.9436816404576965,
          "streamCancellation": true,
          "throughput": {
            "p50": 116,
            "p75": 95,
            "p90": 77,
            "p95": 66,
            "p99": 46.2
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
          "cacheHitRate": 0.9429701246096835,
          "streamCancellation": true,
          "throughput": {
            "p50": 122,
            "p75": 92,
            "p90": 59.9,
            "p95": 42,
            "p99": 18.97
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
          "cacheHitRate": 0.9422681900499252,
          "streamCancellation": true,
          "throughput": {
            "p50": 75,
            "p75": 55.25,
            "p90": 38.1,
            "p95": 29,
            "p99": 14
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
          "cacheHitRate": 0.7961578460100472,
          "streamCancellation": false,
          "throughput": {
            "p50": 105.5,
            "p75": 72,
            "p90": 46,
            "p95": 36,
            "p99": 23.61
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
          "cacheHitRate": 0.9606747968072199,
          "streamCancellation": true,
          "throughput": {
            "p50": 113,
            "p75": 93,
            "p90": 71,
            "p95": 60,
            "p99": 29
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
          "endpointId": "5af115c5-b442-4e76-abae-92b15e3e0f9a",
          "cacheHitRate": 0.9522440284578698,
          "streamCancellation": true,
          "throughput": {
            "p50": 132,
            "p75": 100,
            "p90": 66.6,
            "p95": 43.6,
            "p99": 21.18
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
          "cacheHitRate": 0.9219392869601043,
          "streamCancellation": true,
          "throughput": {
            "p50": 138.5,
            "p75": 111,
            "p90": 79,
            "p95": 45.45,
            "p99": 25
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
          "cacheHitRate": 0.7250511792104054,
          "streamCancellation": true,
          "throughput": {
            "p50": 135,
            "p75": 108,
            "p90": 83.8,
            "p95": 66.4,
            "p99": 42.92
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
          "cacheHitRate": 0.05421502930736866,
          "streamCancellation": true,
          "throughput": {
            "p50": 28,
            "p75": 25,
            "p90": 22.5,
            "p95": 19.75,
            "p99": 12.35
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
          "cacheHitRate": 0.8576369491682988,
          "streamCancellation": true,
          "throughput": {
            "p50": 50,
            "p75": 42,
            "p90": 33,
            "p95": 29.6,
            "p99": 23.04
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
          "cacheHitRate": 0.8061871719630097,
          "streamCancellation": true,
          "throughput": {
            "p50": 56,
            "p75": 50,
            "p90": 45,
            "p95": 39,
            "p99": 20.65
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
          "cacheHitRate": 0.8560816213283694,
          "streamCancellation": false,
          "throughput": {
            "p50": 140.5,
            "p75": 108.75,
            "p90": 81.7,
            "p95": 72.1,
            "p99": 61.36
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
          "cacheHitRate": 0.2912575729553352,
          "streamCancellation": false,
          "throughput": {
            "p50": 254,
            "p75": 195.75,
            "p90": 145,
            "p95": 119.95,
            "p99": 62.54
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
          "cacheHitRate": 0.8580629728783089,
          "streamCancellation": false,
          "throughput": {
            "p50": 80,
            "p75": 54,
            "p90": 41.2,
            "p95": 28,
            "p99": 18.02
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
          "cacheHitRate": 0.3773640998261986,
          "streamCancellation": true,
          "throughput": {
            "p50": 55,
            "p75": 47,
            "p90": 41,
            "p95": 37,
            "p99": 29.73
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
          "cacheHitRate": 0.7746526115765648,
          "streamCancellation": true,
          "throughput": {
            "p50": 86,
            "p75": 67.5,
            "p90": 54,
            "p95": 48,
            "p99": 35.5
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
          "cacheHitRate": 0.7223407424927921,
          "streamCancellation": true,
          "throughput": {
            "p50": 55,
            "p75": 43,
            "p90": 36,
            "p95": 33,
            "p99": 27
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
          "status": -5,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "c931306c-7eb4-4d77-be86-7cdf65f1ca9a",
          "cacheHitRate": 0.6387108587869972,
          "streamCancellation": true,
          "throughput": {
            "p50": 40,
            "p75": 26,
            "p90": 12,
            "p95": 7.75,
            "p99": 6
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
          "cacheHitRate": 0.8320998215277042,
          "streamCancellation": true,
          "throughput": {
            "p50": 149.5,
            "p75": 120,
            "p90": 95,
            "p95": 73.9,
            "p99": 52.78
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
          "cacheHitRate": 0.8445146711670453,
          "streamCancellation": true,
          "throughput": {
            "p50": 29,
            "p75": 23,
            "p90": 16,
            "p95": 14,
            "p99": 10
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
          "cacheHitRate": 0.9511912488687314,
          "streamCancellation": false,
          "throughput": {
            "p50": 86.5,
            "p75": 61,
            "p90": 48,
            "p95": 37,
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
          "endpointId": "e028b763-82b2-4bfd-8269-7d787cd5c083",
          "cacheHitRate": 0.7103644383351662,
          "streamCancellation": false,
          "throughput": {
            "p50": 56,
            "p75": 51,
            "p90": 39.9,
            "p95": 33,
            "p99": 22.28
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
          "cacheHitRate": 0.05909527021338211,
          "streamCancellation": true,
          "throughput": {
            "p50": 70,
            "p75": 55,
            "p90": 47.3,
            "p95": 45,
            "p99": 37.89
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
          "cacheHitRate": 0.6673914972512882,
          "streamCancellation": true,
          "throughput": {
            "p50": 72,
            "p75": 63,
            "p90": 56,
            "p95": 48,
            "p99": 24.8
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
          "cacheHitRate": 0.7059894527194709,
          "streamCancellation": true,
          "throughput": {
            "p50": 124,
            "p75": 104,
            "p90": 85,
            "p95": 58.7,
            "p99": 27.68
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
          "endpointId": "022e8198-179c-47a3-a359-9147cb1b8909",
          "cacheHitRate": 0.7989995311878351,
          "streamCancellation": true,
          "throughput": {
            "p50": 113,
            "p75": 71,
            "p90": 38,
            "p95": 21,
            "p99": 3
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
          "endpointId": "d3ca3fc3-c859-4c86-8751-8b39349e85d5",
          "cacheHitRate": 0.536809468007593,
          "streamCancellation": false,
          "throughput": {
            "p50": 148,
            "p75": 119,
            "p90": 96,
            "p95": 79,
            "p99": 51.87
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
          "cacheHitRate": 0.05889019892798619,
          "streamCancellation": false,
          "throughput": {
            "p50": 62,
            "p75": 50,
            "p90": 37,
            "p95": 28,
            "p99": 19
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
          "cacheHitRate": 0.1789434091021829,
          "streamCancellation": true,
          "throughput": {
            "p50": 83,
            "p75": 62,
            "p90": 48,
            "p95": 39,
            "p99": 24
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
          "cacheHitRate": 0.22614278330819693,
          "streamCancellation": false,
          "throughput": {
            "p50": 125,
            "p75": 94,
            "p90": 73,
            "p95": 63,
            "p99": 48.91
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
          "cacheHitRate": 0.2075265084201685,
          "streamCancellation": true,
          "throughput": {
            "p50": 96,
            "p75": 81,
            "p90": 67,
            "p95": 60,
            "p99": 46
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
            "p50": 50,
            "p75": 41,
            "p90": 34,
            "p95": 29,
            "p99": 20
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
          "cacheHitRate": 0.16726040843037496,
          "streamCancellation": true,
          "throughput": {
            "p50": 105,
            "p75": 70,
            "p90": 50,
            "p95": 41,
            "p99": 26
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
          "cacheHitRate": 0.32757994344266533,
          "streamCancellation": true,
          "throughput": {
            "p50": 113,
            "p75": 88,
            "p90": 68,
            "p95": 49.55,
            "p99": 26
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
          "cacheHitRate": 0.060981691999559114,
          "streamCancellation": true,
          "throughput": {
            "p50": 46,
            "p75": 42,
            "p90": 38,
            "p95": 34,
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
          "endpointId": "484aa713-3b4b-456a-8586-e666d97114aa",
          "cacheHitRate": 0.02179967758689999,
          "streamCancellation": false,
          "throughput": {
            "p50": 111,
            "p75": 75,
            "p90": 41,
            "p95": 23,
            "p99": 7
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
          "cacheHitRate": 0.09573751302454786,
          "streamCancellation": true,
          "throughput": {
            "p50": 54,
            "p75": 40,
            "p90": 31,
            "p95": 27,
            "p99": 20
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
          "cacheHitRate": 0.2355181880713111,
          "streamCancellation": true,
          "throughput": {
            "p50": 69,
            "p75": 55,
            "p90": 42,
            "p95": 36,
            "p99": 17.53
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
          "cacheHitRate": 0.11562248631604756,
          "streamCancellation": false,
          "throughput": {
            "p50": 78,
            "p75": 64,
            "p90": 46,
            "p95": 36,
            "p99": 28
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
          "cacheHitRate": 0.5341940376386317,
          "streamCancellation": false,
          "throughput": {
            "p50": 34,
            "p75": 27,
            "p90": 21,
            "p95": 18,
            "p99": 14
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
          "cacheHitRate": 0.19878609531424457,
          "streamCancellation": false,
          "throughput": {
            "p50": 105,
            "p75": 74,
            "p90": 51,
            "p95": 39.05,
            "p99": 23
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
          "endpointId": "7c95abfd-8b25-4b0e-9593-133c65327763",
          "cacheHitRate": 0.6548251599345993,
          "streamCancellation": true,
          "throughput": {
            "p50": 94,
            "p75": 73,
            "p90": 52,
            "p95": 39.55,
            "p99": 18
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
          "cacheHitRate": 0.7800271837644164,
          "streamCancellation": true,
          "throughput": {
            "p50": 82.5,
            "p75": 61,
            "p90": 42,
            "p95": 30,
            "p99": 15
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
          "cacheHitRate": 0.7771204238880348,
          "streamCancellation": true,
          "throughput": {
            "p50": 134,
            "p75": 99,
            "p90": 80,
            "p95": 58.7,
            "p99": 24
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
          "endpointId": "e719d276-b080-47ee-ae4f-63ed656a0b7a",
          "cacheHitRate": 0.8537297926816664,
          "streamCancellation": false,
          "throughput": {
            "p50": 43,
            "p75": 36,
            "p90": 30,
            "p95": 28,
            "p99": 20.08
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
          "endpointId": "a040a5d7-5f1a-416e-bc79-f4b86d692ba5",
          "cacheHitRate": 0.8000339793320679,
          "streamCancellation": true,
          "throughput": {
            "p50": 47,
            "p75": 31,
            "p90": 26,
            "p95": 24,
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
          "endpointId": "11516d7f-b9d3-4852-bd07-c509e86d84d5",
          "cacheHitRate": 0.9479101259441057,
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
          "endpointId": "072c1c23-c069-4242-bb6d-1b30ca5f4eb8",
          "cacheHitRate": 0.7570409495481599,
          "streamCancellation": true,
          "throughput": {
            "p50": 39,
            "p75": 30,
            "p90": 25,
            "p95": 23,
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
          "cacheHitRate": 0.8653482819817623,
          "streamCancellation": true,
          "throughput": {
            "p50": 50,
            "p75": 42,
            "p90": 33,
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
          "endpointId": "14acca78-ab55-4cb7-9886-89b36739b35f",
          "cacheHitRate": 0.9201105038888199,
          "streamCancellation": true,
          "throughput": {
            "p50": 42,
            "p75": 34,
            "p90": 27,
            "p95": 17,
            "p99": 7.4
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
          "cacheHitRate": 0.95249316185486,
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
          "endpointId": "46f2098d-3994-4c59-b3f9-cbbbf44a2f45",
          "cacheHitRate": 0.9078810959119097,
          "streamCancellation": true,
          "throughput": {
            "p50": 58,
            "p75": 49,
            "p90": 42,
            "p95": 38,
            "p99": 31.13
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
          "cacheHitRate": 0.8177593938356805,
          "streamCancellation": true,
          "throughput": {
            "p50": 94,
            "p75": 73,
            "p90": 57,
            "p95": 46,
            "p99": 21.6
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
          "cacheHitRate": 0.8412583209573661,
          "streamCancellation": true,
          "throughput": {
            "p50": 66,
            "p75": 39,
            "p90": 25,
            "p95": 20,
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
          "endpointId": "03770ab0-c9ed-45b5-9240-e2e7a2f72825",
          "cacheHitRate": 0.2892252448870006,
          "streamCancellation": true,
          "throughput": {
            "p50": 65,
            "p75": 55,
            "p90": 44,
            "p95": 38.2,
            "p99": 33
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
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "7b05d8aa-6b84-4392-b29d-7668584a6487",
          "cacheHitRate": 0.8433383654292478,
          "streamCancellation": false,
          "throughput": {
            "p50": 50,
            "p75": 37,
            "p90": 26,
            "p95": 19,
            "p99": 6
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
          "cacheHitRate": 0.8706719647561604,
          "streamCancellation": true,
          "throughput": {
            "p50": 66,
            "p75": 58,
            "p90": 48,
            "p95": 40.9,
            "p99": 25.06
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
          "cacheHitRate": 0.568608951325999,
          "streamCancellation": true,
          "throughput": {
            "p50": 69,
            "p75": 52,
            "p90": 39,
            "p95": 30,
            "p99": 18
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
          "cacheHitRate": 0.7172229582911891,
          "streamCancellation": true,
          "throughput": {
            "p50": 115,
            "p75": 73,
            "p90": 58.5,
            "p95": 50.25,
            "p99": 27.25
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
          "cacheHitRate": 0.37036832116606444,
          "streamCancellation": false,
          "throughput": {
            "p50": 33,
            "p75": 24,
            "p90": 22,
            "p95": 21,
            "p99": 13.77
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
          "cacheHitRate": 0.7723234334880065,
          "streamCancellation": true,
          "throughput": {
            "p50": 64,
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
          "endpointId": "86d7e4e1-4a9d-4531-be99-f984331abab8",
          "cacheHitRate": 0.8007986933112591,
          "streamCancellation": true,
          "throughput": {
            "p50": 147,
            "p75": 111.5,
            "p90": 77.3,
            "p95": 50.9,
            "p99": 22.31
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
          "cacheHitRate": 0.9390367217358442,
          "streamCancellation": true,
          "throughput": {
            "p50": 74,
            "p75": 68,
            "p90": 61.9,
            "p95": 58.9,
            "p99": 45.32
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
          "endpointId": "2605413e-4a82-494f-ba65-d75f37ac3f11",
          "cacheHitRate": 0.5881498212892521,
          "streamCancellation": true,
          "throughput": {
            "p50": 19,
            "p75": 13,
            "p90": 8,
            "p95": 6,
            "p99": 3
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
          "cacheHitRate": 0.8894207441897053,
          "streamCancellation": false,
          "throughput": {
            "p50": 32,
            "p75": 26,
            "p90": 20,
            "p95": 16,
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
          "endpointId": "88c54a5a-ef06-404a-9445-9f998779850e",
          "cacheHitRate": 0.784201005856997,
          "streamCancellation": false,
          "throughput": {
            "p50": 143,
            "p75": 108,
            "p90": 73,
            "p95": 50,
            "p99": 23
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
          "endpointId": "48f7c1a9-3b0c-4f31-a55b-4650d37e35f3",
          "cacheHitRate": 0.8219252262916821,
          "streamCancellation": true,
          "throughput": {
            "p50": 55,
            "p75": 46,
            "p90": 36,
            "p95": 32,
            "p99": 23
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
          "cacheHitRate": 0.8500657645074388,
          "streamCancellation": true,
          "throughput": {
            "p50": 40,
            "p75": 35,
            "p90": 30,
            "p95": 26,
            "p99": 20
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
          "cacheHitRate": 0.8750468315444453,
          "streamCancellation": true,
          "throughput": {
            "p50": 142,
            "p75": 104,
            "p90": 71,
            "p95": 52,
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
          "cacheHitRate": 0.8325437747023188,
          "streamCancellation": false,
          "throughput": {
            "p50": 38,
            "p75": 33,
            "p90": 29,
            "p95": 26,
            "p99": 19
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
          "cacheHitRate": 0.744597437300818,
          "streamCancellation": true,
          "throughput": {
            "p50": 51,
            "p75": 38,
            "p90": 27,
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
          "endpointId": "9b918aa8-bd4d-4489-b665-df3f6df60aec",
          "cacheHitRate": 0.7375402754947353,
          "streamCancellation": true,
          "throughput": {
            "p50": 67,
            "p75": 54,
            "p90": 42,
            "p95": 38,
            "p99": 27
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
          "cacheHitRate": 0.6998268099886477,
          "streamCancellation": true,
          "throughput": {
            "p50": 37,
            "p75": 27,
            "p90": 18,
            "p95": 14,
            "p99": 6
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
          "cacheHitRate": 0.8353148383131618,
          "streamCancellation": false,
          "throughput": {
            "p50": 39,
            "p75": 33,
            "p90": 21,
            "p95": 16.9,
            "p99": 13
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
          "cacheHitRate": 0.8353963927066289,
          "streamCancellation": false,
          "throughput": {
            "p50": 38.5,
            "p75": 35,
            "p90": 26,
            "p95": 19.5,
            "p99": 9.65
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
          "status": -2,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "8b7cc94e-51ee-4ae6-ad04-5351067df6b1",
          "cacheHitRate": 0.7247485196162871,
          "streamCancellation": true,
          "throughput": {
            "p50": 27,
            "p75": 14,
            "p90": 4,
            "p95": 2.4,
            "p99": 1.08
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
          "cacheHitRate": 0.8689074054215514,
          "streamCancellation": true,
          "throughput": {
            "p50": 89,
            "p75": 68,
            "p90": 54,
            "p95": 46.7,
            "p99": 29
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
          "cacheHitRate": 0.7885963075341221,
          "streamCancellation": true,
          "throughput": {
            "p50": 30,
            "p75": 21,
            "p90": 16,
            "p95": 12,
            "p99": 7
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
          "endpointId": "babd4746-9e93-4855-8578-4b40539a5f4a",
          "cacheHitRate": 0.1890682898722983,
          "streamCancellation": false,
          "throughput": {
            "p50": 47,
            "p75": 40,
            "p90": 33,
            "p95": 27,
            "p99": 14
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
          "cacheHitRate": 0.8758445981879662,
          "streamCancellation": false,
          "throughput": {
            "p50": 253,
            "p75": 101,
            "p90": 61,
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
          "privacy": "private",
          "endpointId": "1202fc7c-2fd7-4678-ab1b-a43c8aeb3465",
          "cacheHitRate": 0,
          "streamCancellation": true,
          "throughput": {
            "p50": 140,
            "p75": 74,
            "p90": 42.3,
            "p95": 30,
            "p99": 17.61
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
          "cacheHitRate": 0.5914555462659487,
          "streamCancellation": false,
          "throughput": {
            "p50": 130,
            "p75": 93.75,
            "p90": 68,
            "p95": 51,
            "p99": 24.5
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
          "cacheHitRate": 0.10255423847476634,
          "streamCancellation": true,
          "throughput": {
            "p50": 148,
            "p75": 121,
            "p90": 77,
            "p95": 62,
            "p99": 47.6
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
          "cacheHitRate": 0.06927538333727716,
          "streamCancellation": true,
          "throughput": {
            "p50": 67,
            "p75": 59,
            "p90": 52,
            "p95": 48,
            "p99": 40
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
          "cacheHitRate": 0.5298304047455348,
          "streamCancellation": true,
          "throughput": {
            "p50": 153,
            "p75": 126,
            "p90": 92,
            "p95": 71,
            "p99": 43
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
          "cacheHitRate": 0.6850548261060538,
          "streamCancellation": true,
          "throughput": {
            "p50": 134,
            "p75": 91,
            "p90": 57,
            "p95": 42.85,
            "p99": 27.74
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
          "cacheHitRate": 0.7737701991227341,
          "streamCancellation": false,
          "throughput": {
            "p50": 218,
            "p75": 142,
            "p90": 86.3,
            "p95": 67.65,
            "p99": 39.33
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
          "cacheHitRate": 0.4345615883187369,
          "streamCancellation": true,
          "throughput": {
            "p50": 158,
            "p75": 134,
            "p90": 102.9,
            "p95": 88,
            "p99": 59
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
          "cacheHitRate": 0.7959192869811831,
          "streamCancellation": false,
          "throughput": {
            "p50": 370,
            "p75": 241,
            "p90": 155.6,
            "p95": 111.8,
            "p99": 78.61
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
            "p50": 33.5,
            "p75": 28,
            "p90": 25.9,
            "p95": 24.8,
            "p99": 17.16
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
          "endpointId": "3e3da00f-bda9-4758-9b95-0743c3b8c727",
          "cacheHitRate": 0.19405286165100108,
          "streamCancellation": false,
          "throughput": {
            "p50": 107,
            "p75": 66,
            "p90": 36,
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
          "endpointId": "a3bb7748-8088-4463-a894-4b19c64045bd",
          "cacheHitRate": 0.5735751678404801,
          "streamCancellation": true,
          "throughput": {
            "p50": 60,
            "p75": 47,
            "p90": 36,
            "p95": 30,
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
          "endpointId": "29b94af5-d8f8-419a-9cf1-ae1f2831142b",
          "cacheHitRate": 0.3929687205003119,
          "streamCancellation": true,
          "throughput": {
            "p50": 38,
            "p75": 30,
            "p90": 23,
            "p95": 19,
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
          "endpointId": "5a7d69c8-0cb3-4b4b-995d-c711e42bd42e",
          "cacheHitRate": 0.5353634637499907,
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
          "cacheHitRate": 0.25793357849556453,
          "streamCancellation": false,
          "throughput": {
            "p50": 89,
            "p75": 60,
            "p90": 43,
            "p95": 34,
            "p99": 19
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
          "cacheHitRate": 0.45789466480511004,
          "streamCancellation": true,
          "throughput": {
            "p50": 47,
            "p75": 37,
            "p90": 30,
            "p95": 25,
            "p99": 15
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
          "cacheHitRate": 0.2583584374969495,
          "streamCancellation": true,
          "throughput": {
            "p50": 43,
            "p75": 30,
            "p90": 19,
            "p95": 14,
            "p99": 9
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
          "cacheHitRate": 0.14257975745438872,
          "streamCancellation": true,
          "throughput": {
            "p50": 85,
            "p75": 64,
            "p90": 47,
            "p95": 39,
            "p99": 24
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
          "cacheHitRate": 0.31444493192717277,
          "streamCancellation": true,
          "throughput": {
            "p50": 48,
            "p75": 35,
            "p90": 26,
            "p95": 22,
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
          "endpointId": "424ae6be-ab06-4823-826f-a8c89a59f598",
          "cacheHitRate": 0,
          "streamCancellation": true,
          "throughput": {
            "p50": 27,
            "p75": 23,
            "p90": 16.8,
            "p95": 11,
            "p99": 7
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
          "cacheHitRate": 0.34475273669521517,
          "streamCancellation": false,
          "throughput": {
            "p50": 42,
            "p75": 21,
            "p90": 10,
            "p95": 8.85,
            "p99": 4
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
            "p50": 22,
            "p75": 16,
            "p90": 11,
            "p95": 9,
            "p99": 7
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
          "status": -2,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "986bb35d-836c-407a-b6e6-7a6d7ec9e682",
          "cacheHitRate": 0,
          "streamCancellation": true,
          "throughput": {
            "p50": 20,
            "p75": 13,
            "p90": 9,
            "p95": 7.4,
            "p99": 3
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
          "cacheHitRate": 0.2917550155097901,
          "streamCancellation": true,
          "throughput": {
            "p50": 129,
            "p75": 93,
            "p90": 66,
            "p95": 54,
            "p99": 38.75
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
            "p50": 167,
            "p75": 111.5,
            "p90": 79.8,
            "p95": 51.4,
            "p99": 26.56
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
          "cacheHitRate": 0.561519900743261,
          "streamCancellation": true,
          "throughput": {
            "p50": 207,
            "p75": 170,
            "p90": 130,
            "p95": 102,
            "p99": 63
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
          "cacheHitRate": 0.14179318683722092,
          "streamCancellation": false,
          "throughput": {
            "p50": 46,
            "p75": 38,
            "p90": 31.5,
            "p95": 27.75,
            "p99": 23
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
          "endpointId": "05f7ae8d-5a6b-4ad0-98f0-6761bf580ada",
          "cacheHitRate": 0.5928317323561846,
          "streamCancellation": false,
          "throughput": {
            "p50": 131,
            "p75": 106,
            "p90": 79,
            "p95": 52.75,
            "p99": 33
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
          "cacheHitRate": 0.9646370234030419,
          "streamCancellation": false,
          "throughput": {
            "p50": 140,
            "p75": 108,
            "p90": 79,
            "p95": 60,
            "p99": 31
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
          "cacheHitRate": 0.9465385821134609,
          "streamCancellation": true,
          "throughput": {
            "p50": 208,
            "p75": 172,
            "p90": 133,
            "p95": 113.35,
            "p99": 79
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
          "cacheHitRate": 0.9623407963774256,
          "streamCancellation": false,
          "throughput": {
            "p50": 167,
            "p75": 138,
            "p90": 110,
            "p95": 91.3,
            "p99": 37.86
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
          "cacheHitRate": 0.8972491096650098,
          "streamCancellation": true,
          "throughput": {
            "p50": 194,
            "p75": 158,
            "p90": 119.9,
            "p95": 94,
            "p99": 43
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
          "cacheHitRate": 0.6134611434573343,
          "streamCancellation": false,
          "throughput": {
            "p50": 180,
            "p75": 151,
            "p90": 126.4,
            "p95": 107,
            "p99": 82.08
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
          "cacheHitRate": 0.6164863407477272,
          "streamCancellation": true,
          "throughput": {
            "p50": 233,
            "p75": 182,
            "p90": 139,
            "p95": 114,
            "p99": 65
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
          "cacheHitRate": 0.9329429250441582,
          "streamCancellation": true,
          "throughput": {
            "p50": 248,
            "p75": 185,
            "p90": 134.7,
            "p95": 109,
            "p99": 66.17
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
          "endpointId": "38496bf2-cd9b-44a3-a49d-fdc850780cef",
          "cacheHitRate": 0.5507946348619361,
          "streamCancellation": false,
          "throughput": {
            "p50": 39,
            "p75": 27,
            "p90": 20,
            "p95": 14,
            "p99": 8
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
          "cacheHitRate": 0.9137743938761783,
          "streamCancellation": false,
          "throughput": {
            "p50": 160,
            "p75": 110,
            "p90": 76,
            "p95": 53,
            "p99": 26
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
          "cacheHitRate": 0.9202596845563704,
          "streamCancellation": false,
          "throughput": {
            "p50": 119,
            "p75": 82,
            "p90": 59,
            "p95": 45,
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
          "cacheHitRate": 0.9290377123527213,
          "streamCancellation": true,
          "throughput": {
            "p50": 185.5,
            "p75": 135,
            "p90": 97,
            "p95": 75,
            "p99": 43.99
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
          "cacheHitRate": 0.5573842191514664,
          "streamCancellation": true,
          "throughput": {
            "p50": 51,
            "p75": 43,
            "p90": 39,
            "p95": 32.7,
            "p99": 17.9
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
          "cacheHitRate": 0.890499095054905,
          "streamCancellation": false,
          "throughput": {
            "p50": 207,
            "p75": 116.5,
            "p90": 71,
            "p95": 55,
            "p99": 30.3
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
          "endpointId": "32731525-634b-41b6-a582-5f6a1a95fc9d",
          "cacheHitRate": 0.8413957437571362,
          "streamCancellation": true,
          "throughput": {
            "p50": 23,
            "p75": 14,
            "p90": 6,
            "p95": 4,
            "p99": 1.14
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
          "cacheHitRate": 0.8180789655141466,
          "streamCancellation": true,
          "throughput": {
            "p50": 173,
            "p75": 123,
            "p90": 85.4,
            "p95": 63,
            "p99": 33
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
          "status": -2,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "b7674b48-d188-4cd1-96af-e7cf9643d3c8",
          "cacheHitRate": 0.8301829847810059,
          "streamCancellation": true,
          "throughput": {
            "p50": 36,
            "p75": 24,
            "p90": 12,
            "p95": 7,
            "p99": 2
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
          "cacheHitRate": 0.7714695254470607,
          "streamCancellation": true,
          "throughput": {
            "p50": 61,
            "p75": 27,
            "p90": 12,
            "p95": 7,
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
          "endpointId": "20cc2ca2-c6bd-40f6-8ad9-ad93bc8d20a7",
          "cacheHitRate": 0.7866955649097594,
          "streamCancellation": true,
          "throughput": {
            "p50": 94,
            "p75": 54.75,
            "p90": 35,
            "p95": 25,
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
          "cacheHitRate": 0.8684942045083182,
          "streamCancellation": true,
          "throughput": {
            "p50": 54,
            "p75": 28,
            "p90": 13,
            "p95": 8,
            "p99": 3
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
          "endpointId": "3a7bd110-77e6-43b7-aa15-c18f1f68feb8",
          "cacheHitRate": 0.5198392627003724,
          "streamCancellation": true,
          "throughput": {
            "p50": 47,
            "p75": 40,
            "p90": 33,
            "p95": 29,
            "p99": 17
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
            "p75": 28,
            "p90": 20,
            "p95": 16,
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
            "p50": 38,
            "p75": 32,
            "p90": 28,
            "p95": 26,
            "p99": 22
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
          "cacheHitRate": 0.37533175598326496,
          "streamCancellation": false,
          "throughput": {
            "p50": 41,
            "p75": 36,
            "p90": 30,
            "p95": 26,
            "p99": 11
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
          "cacheHitRate": 0.10861620283273396,
          "streamCancellation": true,
          "throughput": {
            "p50": 81,
            "p75": 63,
            "p90": 46,
            "p95": 29,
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
          "endpointId": "7976d48d-5d84-4f0f-b54f-336663ad26d7",
          "cacheHitRate": 0.7947490335515379,
          "streamCancellation": false,
          "throughput": {
            "p50": 101,
            "p75": 78,
            "p90": 53.2,
            "p95": 37,
            "p99": 30.52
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
          "endpointId": "cb90ebe8-debc-4bf6-a79f-c1f0f2fbbe88",
          "cacheHitRate": 0.3648045333178309,
          "streamCancellation": true,
          "throughput": {
            "p50": 72,
            "p75": 51,
            "p90": 41,
            "p95": 31,
            "p99": 16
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
          "cacheHitRate": 0.8852692859427225,
          "streamCancellation": true,
          "throughput": {
            "p50": 42,
            "p75": 35,
            "p90": 25.2,
            "p95": 21.1,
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
          "cacheHitRate": 0.18480452477828563,
          "streamCancellation": true,
          "throughput": {
            "p50": 88,
            "p75": 68,
            "p90": 54,
            "p95": 48,
            "p99": 38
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
          "cacheHitRate": 0.286415388141717,
          "streamCancellation": true,
          "throughput": {
            "p50": 86,
            "p75": 76,
            "p90": 66,
            "p95": 60,
            "p99": 48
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
          "cacheHitRate": 0.4151236612010184,
          "streamCancellation": true,
          "throughput": {
            "p50": 17,
            "p75": 13,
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
          "endpointId": "77161aa8-a8ac-484e-b8b5-641de35b4af9",
          "cacheHitRate": 0.44979501036334973,
          "streamCancellation": true,
          "throughput": {
            "p50": 201,
            "p75": 162,
            "p90": 133,
            "p95": 116,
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
          "endpointId": "f731010c-7359-4b80-b327-eea871e58f55",
          "cacheHitRate": 0.46430901453313594,
          "streamCancellation": true,
          "throughput": {
            "p50": 58,
            "p75": 53.5,
            "p90": 49,
            "p95": 47,
            "p99": 41.12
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
          "cacheHitRate": 0.25884828331671494,
          "streamCancellation": true,
          "throughput": {
            "p50": 68,
            "p75": 49,
            "p90": 39,
            "p95": 34.5,
            "p99": 28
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
          "cacheHitRate": 0.4772695482700493,
          "streamCancellation": false,
          "throughput": {
            "p50": 208,
            "p75": 186.75,
            "p90": 151.1,
            "p95": 129,
            "p99": 80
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
          "cacheHitRate": 0.5404583865091388,
          "streamCancellation": true,
          "throughput": {
            "p50": 182,
            "p75": 155,
            "p90": 126,
            "p95": 112,
            "p99": 90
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
          "cacheHitRate": 0.4288610383728551,
          "streamCancellation": true,
          "throughput": {
            "p50": 176,
            "p75": 149,
            "p90": 123,
            "p95": 110,
            "p99": 88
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
          "cacheHitRate": 0.5467182904880128,
          "streamCancellation": true,
          "throughput": {
            "p50": 151,
            "p75": 118.75,
            "p90": 96,
            "p95": 80,
            "p99": 61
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
            "p50": 359,
            "p75": 237.75,
            "p90": 101.7,
            "p95": 65.95,
            "p99": 20.39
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
          "privacy": "private",
          "endpointId": "151ba641-96d7-4ca0-9c40-f687f5813242",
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
          "endpointId": "eda49f69-50b8-4385-9ecd-8452c15a8253",
          "cacheHitRate": 0,
          "streamCancellation": false,
          "throughput": {
            "p50": 181,
            "p75": 152,
            "p90": 122,
            "p95": 100,
            "p99": 63.7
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
          "cacheHitRate": 0.7254131746124327,
          "streamCancellation": false,
          "throughput": {
            "p50": 202,
            "p75": 154,
            "p90": 122,
            "p95": 100,
            "p99": 79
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
          "status": -2,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "b3f80c05-e31a-44f6-b63f-414467b87553",
          "cacheHitRate": 0,
          "streamCancellation": false,
          "throughput": {
            "p50": 202,
            "p75": 179,
            "p90": 147,
            "p95": 122.9,
            "p99": 69.58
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
            "p75": 54,
            "p90": 41,
            "p95": 36,
            "p99": 26.64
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
          "cacheHitRate": 0.5222108925214787,
          "streamCancellation": true,
          "throughput": {
            "p50": 111,
            "p75": 99,
            "p90": 88,
            "p95": 81,
            "p99": 69.09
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
          "cacheHitRate": 0.3440111007148372,
          "streamCancellation": false,
          "throughput": {
            "p50": 333,
            "p75": 255,
            "p90": 181,
            "p95": 139,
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
          "cacheHitRate": 0.3806306620765036,
          "streamCancellation": true,
          "throughput": {
            "p50": 205,
            "p75": 163,
            "p90": 123,
            "p95": 107,
            "p99": 89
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
          "cacheHitRate": 0.5969838435557085,
          "streamCancellation": false,
          "throughput": {
            "p50": 141,
            "p75": 103,
            "p90": 74,
            "p95": 61,
            "p99": 28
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
          "cacheHitRate": 0.6059484640255224,
          "streamCancellation": true,
          "throughput": {
            "p50": 605.5,
            "p75": 367,
            "p90": 234,
            "p95": 178,
            "p99": 120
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
          "endpointId": "b39a588a-b338-43ba-b046-226b9e24afa8",
          "cacheHitRate": 0.6212322782628013,
          "streamCancellation": false,
          "throughput": {
            "p50": 15,
            "p75": 12,
            "p90": 9,
            "p95": 7,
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
          "cacheHitRate": 0.6033212683445816,
          "streamCancellation": true,
          "throughput": {
            "p50": 22,
            "p75": 19,
            "p90": 16,
            "p95": 14,
            "p99": 11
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
          "cacheHitRate": 0.7360877057810288,
          "streamCancellation": true,
          "throughput": {
            "p50": 24,
            "p75": 20,
            "p90": 16,
            "p95": 14,
            "p99": 10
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
          "cacheHitRate": 0.6490102341457072,
          "streamCancellation": true,
          "throughput": {
            "p50": 29,
            "p75": 25,
            "p90": 21,
            "p95": 19,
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
          "cacheHitRate": 0.5843816481029973,
          "streamCancellation": true,
          "throughput": {
            "p50": 39,
            "p75": 27.5,
            "p90": 18,
            "p95": 14,
            "p99": 8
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
          "endpointId": "f7fc4000-7bc0-4724-9f77-49f3b5a43926",
          "cacheHitRate": 0.6115716793875542,
          "streamCancellation": false,
          "throughput": {
            "p50": 50,
            "p75": 37,
            "p90": 25,
            "p95": 20,
            "p99": 11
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
          "endpointId": "36402cf4-40a3-4188-b964-5625d8052cc0",
          "cacheHitRate": 0.7794864396484507,
          "streamCancellation": true,
          "throughput": {
            "p50": 79,
            "p75": 51,
            "p90": 31,
            "p95": 17,
            "p99": 4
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
          "cacheHitRate": 0.23559078310997822,
          "streamCancellation": false,
          "throughput": {
            "p50": 70,
            "p75": 53,
            "p90": 36,
            "p95": 26,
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
          "endpointId": "b61e45c4-cd4f-49c1-945f-fbfc22213878",
          "cacheHitRate": 0.33600524355685546,
          "streamCancellation": true,
          "throughput": {
            "p50": 68,
            "p75": 54,
            "p90": 44,
            "p95": 39,
            "p99": 30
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
          "cacheHitRate": 0.3839704638104761,
          "streamCancellation": true,
          "throughput": {
            "p50": 71,
            "p75": 53,
            "p90": 44.2,
            "p95": 33.6,
            "p99": 25.84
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
          "cacheHitRate": 0.1510121899228214,
          "streamCancellation": true,
          "throughput": {
            "p50": 229,
            "p75": 196,
            "p90": 169,
            "p95": 146,
            "p99": 107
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
          "cacheHitRate": 0.4363804269439697,
          "streamCancellation": true,
          "throughput": {
            "p50": 85,
            "p75": 60,
            "p90": 41,
            "p95": 22,
            "p99": 9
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
          "cacheHitRate": 0.4864090891517289,
          "streamCancellation": true,
          "throughput": {
            "p50": 17,
            "p75": 12,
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
          "endpointId": "73e031d2-12fd-49a3-8284-44d902295c23",
          "cacheHitRate": 0,
          "streamCancellation": false,
          "throughput": {
            "p50": 38,
            "p75": 24,
            "p90": 19,
            "p95": 17,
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
            "p50": 132,
            "p75": 84,
            "p90": 51,
            "p95": 41,
            "p99": 29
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
            "p50": 408,
            "p75": 298,
            "p90": 193,
            "p95": 163,
            "p99": 104.62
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
          "cacheHitRate": 0.31977343572408995,
          "streamCancellation": false,
          "throughput": {
            "p50": 420,
            "p75": 255,
            "p90": 160,
            "p95": 122,
            "p99": 74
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
          "cacheHitRate": 0.42937837275092844,
          "streamCancellation": false,
          "throughput": {
            "p50": 161,
            "p75": 133,
            "p90": 109,
            "p95": 93,
            "p99": 42.32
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
          "endpointId": "e114048d-f073-4ea2-be12-05d113480be9",
          "cacheHitRate": 0.060533227815625604,
          "streamCancellation": false,
          "throughput": {
            "p50": 26,
            "p75": 19,
            "p90": 16,
            "p95": 14,
            "p99": 9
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
          "cacheHitRate": 0.3491080311528911,
          "streamCancellation": true,
          "throughput": {
            "p50": 190,
            "p75": 163,
            "p90": 137,
            "p95": 123.4,
            "p99": 81.96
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
          "cacheHitRate": 0.4280200369078174,
          "streamCancellation": false,
          "throughput": {
            "p50": 60.5,
            "p75": 43,
            "p90": 33,
            "p95": 25.6,
            "p99": 16.89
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
          "cacheHitRate": 0.7406836314582242,
          "streamCancellation": true,
          "throughput": {
            "p50": 295,
            "p75": 180,
            "p90": 93.3,
            "p95": 66.65,
            "p99": 30.93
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
          "status": -5,
          "quantization": "nvfp4",
          "privacy": "private",
          "endpointId": "1ac1274f-e860-4220-b129-d295f0f43da0",
          "cacheHitRate": 0.7842254222166445,
          "streamCancellation": false,
          "throughput": {
            "p50": 125,
            "p75": 93.75,
            "p90": 65.4,
            "p95": 51.7,
            "p99": 28.76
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
          "cacheHitRate": 0.4741882013425607,
          "streamCancellation": true,
          "throughput": {
            "p50": 276,
            "p75": 158,
            "p90": 108.7,
            "p95": 88.35,
            "p99": 54.47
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
          "cacheHitRate": 0.5843787871732269,
          "streamCancellation": true,
          "throughput": {
            "p50": 157,
            "p75": 123.5,
            "p90": 77,
            "p95": 62.55,
            "p99": 39.23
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
          "cacheHitRate": 0.7355755601567623,
          "streamCancellation": true,
          "throughput": {
            "p50": 143,
            "p75": 112,
            "p90": 79.2,
            "p95": 58,
            "p99": 29.92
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
          "cacheHitRate": 0.7950979173942267,
          "streamCancellation": true,
          "throughput": {
            "p50": 416,
            "p75": 339.5,
            "p90": 249,
            "p95": 138.6,
            "p99": 40.72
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
          "cacheHitRate": 0.5316898104258674,
          "streamCancellation": false,
          "throughput": {
            "p50": 290,
            "p75": 186,
            "p90": 118,
            "p95": 89,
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
          "endpointId": "e8814018-a4b1-47b7-b428-0ee09ed36de6",
          "cacheHitRate": 0.7459260184145875,
          "streamCancellation": true,
          "throughput": {
            "p50": 97,
            "p75": 85,
            "p90": 73,
            "p95": 61.6,
            "p99": 39.3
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
          "endpointId": "28ebd5d9-ead0-4950-b885-42cc91eac251",
          "cacheHitRate": 0.49818340363402225,
          "streamCancellation": false,
          "throughput": {
            "p50": 101,
            "p75": 85,
            "p90": 69,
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
          "endpointId": "6f2011e4-e17d-433a-9030-2bc4a40662f6",
          "cacheHitRate": 0.41023988289134455,
          "streamCancellation": true,
          "throughput": {
            "p50": 148.5,
            "p75": 113,
            "p90": 81,
            "p95": 64,
            "p99": 41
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
          "endpointId": "540e63db-cc7c-4556-bb67-d449579bcf1a",
          "cacheHitRate": 0.964851768122798,
          "streamCancellation": false,
          "throughput": {
            "p50": 69,
            "p75": 49,
            "p90": 30,
            "p95": 21,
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
          "endpointId": "844b115f-0b70-4262-a75f-4b8ae3e6ba2b",
          "cacheHitRate": 0.9514525410645277,
          "streamCancellation": false,
          "throughput": {
            "p50": 70,
            "p75": 46,
            "p90": 29,
            "p95": 18.45,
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
          "endpointId": "b16f9c10-99ee-4a75-bd5f-7f9b8b2b2b06",
          "cacheHitRate": 0.5458855480040117,
          "streamCancellation": true,
          "throughput": {
            "p50": 33,
            "p75": 25,
            "p90": 20,
            "p95": 17,
            "p99": 11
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
          "cacheHitRate": 0.5651263683445321,
          "streamCancellation": true,
          "throughput": {
            "p50": 40,
            "p75": 37,
            "p90": 34.4,
            "p95": 32,
            "p99": 28.28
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
          "cacheHitRate": 0.20116745926354054,
          "streamCancellation": true,
          "throughput": {
            "p50": 43,
            "p75": 34.75,
            "p90": 28,
            "p95": 25,
            "p99": 20.75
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
          "cacheHitRate": 0.51932947889669,
          "streamCancellation": true,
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
          "endpointId": "9bdd7d54-5cfa-4fa8-988b-345ef4b9fd68",
          "cacheHitRate": 0.6202139621790925,
          "streamCancellation": false,
          "throughput": {
            "p50": 77,
            "p75": 63,
            "p90": 51,
            "p95": 44,
            "p99": 28.9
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
          "cacheHitRate": 0.5923826184866533,
          "streamCancellation": true,
          "throughput": {
            "p50": 93,
            "p75": 62,
            "p90": 42,
            "p95": 33,
            "p99": 17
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
          "cacheHitRate": 0.5040874659446695,
          "streamCancellation": true,
          "throughput": {
            "p50": 58,
            "p75": 49,
            "p90": 41,
            "p95": 34,
            "p99": 19.65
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
          "cacheHitRate": 0.7490694303957613,
          "streamCancellation": true,
          "throughput": {
            "p50": 76,
            "p75": 62,
            "p90": 50,
            "p95": 42,
            "p99": 25.85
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
          "cacheHitRate": 0.48674774666598053,
          "streamCancellation": true,
          "throughput": {
            "p50": 41,
            "p75": 27,
            "p90": 20,
            "p95": 16,
            "p99": 7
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
          "cacheHitRate": 0.48436423517668786,
          "streamCancellation": true,
          "throughput": {
            "p50": 40,
            "p75": 29,
            "p90": 19,
            "p95": 12,
            "p99": 10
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
          "cacheHitRate": 0.5684731040695272,
          "streamCancellation": false,
          "throughput": {
            "p50": 18,
            "p75": 14.5,
            "p90": 12,
            "p95": 12,
            "p99": 8.5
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
          "cacheHitRate": 0.7418627423401191,
          "streamCancellation": true,
          "throughput": {
            "p50": 29,
            "p75": 24,
            "p90": 18,
            "p95": 15,
            "p99": 10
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
          "cacheHitRate": 0.6433960088489283,
          "streamCancellation": true,
          "throughput": {
            "p50": 42,
            "p75": 24,
            "p90": 17,
            "p95": 14,
            "p99": 8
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
          "endpointId": "c1b4dced-1eb7-474c-bd0e-f4ea9d2d789d",
          "cacheHitRate": 0.5458856682657718,
          "streamCancellation": true,
          "throughput": {
            "p50": 209,
            "p75": 141,
            "p90": 84,
            "p95": 57,
            "p99": 27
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
          "endpointId": "2ae2016d-4913-47c3-8f95-3e0870ff2da6",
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
          "endpointId": "53d3d2f0-295e-4fcc-8031-a4f19d41a9cd",
          "cacheHitRate": 0.8729050790171045,
          "streamCancellation": true,
          "throughput": {
            "p50": 33,
            "p75": 24,
            "p90": 15,
            "p95": 9.6,
            "p99": 3.92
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
          "endpointId": "712a7e6c-9757-47c6-850a-a5212ae40554",
          "cacheHitRate": 0.8451923069304569,
          "streamCancellation": true,
          "throughput": {
            "p50": 15,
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
          "endpointId": "e8970c45-7333-4e54-8456-7c8e696474c0",
          "cacheHitRate": 0.8182840723356507,
          "streamCancellation": true,
          "throughput": {
            "p50": 99,
            "p75": 74,
            "p90": 58.3,
            "p95": 51,
            "p99": 35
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
          "cacheHitRate": 0.8052818498660735,
          "streamCancellation": false,
          "throughput": {
            "p50": 58,
            "p75": 47,
            "p90": 38,
            "p95": 32,
            "p99": 17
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
          "cacheHitRate": 0.8823611743494498,
          "streamCancellation": true,
          "throughput": {
            "p50": 72,
            "p75": 55,
            "p90": 27,
            "p95": 19,
            "p99": 11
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
          "cacheHitRate": 0.8831755545150047,
          "streamCancellation": false,
          "throughput": {
            "p50": 21,
            "p75": 16,
            "p90": 13.3,
            "p95": 12.15,
            "p99": 11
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
          "cacheHitRate": 0.875217189145041,
          "streamCancellation": false,
          "throughput": {
            "p50": 84,
            "p75": 78,
            "p90": 68,
            "p95": 55.45,
            "p99": 32.49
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
          "cacheHitRate": 0.8156893581235918,
          "streamCancellation": true,
          "throughput": {
            "p50": 75,
            "p75": 63,
            "p90": 42,
            "p95": 30,
            "p99": 15.57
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
          "cacheHitRate": 0.8392489375871279,
          "streamCancellation": true,
          "throughput": {
            "p50": 152,
            "p75": 125,
            "p90": 87,
            "p95": 76,
            "p99": 41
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
          "endpointId": "012f7d1f-23d4-4d03-9aa3-432d8ad82757",
          "cacheHitRate": 0.47204662395920166,
          "streamCancellation": true,
          "throughput": {
            "p50": 30,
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
          "endpointId": "5d5c9c1d-af0d-4e4a-8aee-c5cd2b3883f3",
          "cacheHitRate": 0.6437756582915178,
          "streamCancellation": false,
          "throughput": {
            "p50": 17,
            "p75": 15,
            "p90": 13,
            "p95": 11.1,
            "p99": 10.28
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
          "cacheHitRate": 0.6630505035677591,
          "streamCancellation": true,
          "throughput": {
            "p50": 84,
            "p75": 71,
            "p90": 60,
            "p95": 54,
            "p99": 35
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
          "endpointId": "9ada1928-cfa6-495d-9f13-5eaca58b041f",
          "cacheHitRate": 0.9241148607254112,
          "streamCancellation": true,
          "throughput": {
            "p50": 180,
            "p75": 115,
            "p90": 21,
            "p95": 12,
            "p99": 10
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
          "cacheHitRate": 0.9475192651904137,
          "streamCancellation": true,
          "throughput": {
            "p50": 110,
            "p75": 64,
            "p90": 43,
            "p95": 33.6,
            "p99": 23.12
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
          "cacheHitRate": 0.7724455596985981,
          "streamCancellation": false,
          "throughput": {
            "p50": 230.5,
            "p75": 155.5,
            "p90": 98.1,
            "p95": 64.4,
            "p99": 50.57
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
          "cacheHitRate": 0.6239765987967197,
          "streamCancellation": true,
          "throughput": {
            "p50": 188,
            "p75": 148,
            "p90": 109,
            "p95": 89,
            "p99": 56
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
          "cacheHitRate": 0.8669469865611344,
          "streamCancellation": true,
          "throughput": {
            "p50": 466.5,
            "p75": 343.25,
            "p90": 204.8,
            "p95": 128.3,
            "p99": 85.45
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
          "endpointId": "74e6c8bb-6e8e-4c7c-b3ab-e64ade49b329",
          "cacheHitRate": 0,
          "streamCancellation": true,
          "throughput": {
            "p50": 19,
            "p75": 14,
            "p90": 10,
            "p95": 9,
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
          "status": -2,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "3e3e2284-a12c-46b5-b3db-bc4eb148c7d9",
          "cacheHitRate": 0,
          "streamCancellation": true,
          "throughput": {
            "p50": 10,
            "p75": 6,
            "p90": 4,
            "p95": 4,
            "p99": 2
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
            "p50": 9,
            "p75": 5,
            "p90": 4,
            "p95": 3,
            "p99": 2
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
          "cacheHitRate": 0.5322103292302048,
          "streamCancellation": true,
          "throughput": {
            "p50": 45,
            "p75": 37,
            "p90": 30,
            "p95": 25,
            "p99": 17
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
          "cacheHitRate": 0.41237142076952743,
          "streamCancellation": true,
          "throughput": {
            "p50": 43,
            "p75": 33,
            "p90": 20,
            "p95": 9,
            "p99": 4.12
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
          "endpointId": "51effe82-cb2a-45b4-9955-4321e6b0e37e",
          "cacheHitRate": 0.8784987300685736,
          "streamCancellation": false,
          "throughput": {
            "p50": 69,
            "p75": 48,
            "p90": 38,
            "p95": 33,
            "p99": 25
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
          "endpointId": "2883e3cd-4c2b-43e1-89a9-79ec53226813",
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
          "endpointId": "180484a2-e24b-495a-ba41-b34b680d5a9f",
          "cacheHitRate": 0,
          "streamCancellation": false,
          "throughput": {
            "p50": 54,
            "p75": 53,
            "p90": 51,
            "p95": 50,
            "p99": 47.39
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
          "cacheHitRate": 0.48333523592321503,
          "streamCancellation": true,
          "throughput": {
            "p50": 48,
            "p75": 40,
            "p90": 32,
            "p95": 31,
            "p99": 26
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
          "cacheHitRate": 0.25464477048792633,
          "streamCancellation": true,
          "throughput": {
            "p50": 86,
            "p75": 80,
            "p90": 73,
            "p95": 68,
            "p99": 48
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
          "cacheHitRate": 0.0356582827418935,
          "streamCancellation": true,
          "throughput": {
            "p50": 36,
            "p75": 25,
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
          "endpointId": "8e7515d3-4907-4d36-a4ad-0e3c9c1fc33d",
          "cacheHitRate": 0.3219196056058824,
          "streamCancellation": true,
          "throughput": {
            "p50": 46,
            "p75": 34,
            "p90": 30,
            "p95": 26,
            "p99": 21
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
          "cacheHitRate": 0.38465607083435105,
          "streamCancellation": true,
          "throughput": {
            "p50": 45,
            "p75": 34,
            "p90": 29,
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
          "endpointId": "4ebb1303-aefa-4362-ba3c-25ff7e8093a3",
          "cacheHitRate": 0.9384795768245696,
          "streamCancellation": false,
          "throughput": {
            "p50": 65,
            "p75": 43,
            "p90": 35.7,
            "p95": 32.35,
            "p99": 26.27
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
          "cacheHitRate": 0.9132789314034697,
          "streamCancellation": false,
          "throughput": {
            "p50": 31,
            "p75": 23,
            "p90": 18,
            "p95": 12.6,
            "p99": 6.92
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
          "cacheHitRate": 0.9458399397901949,
          "streamCancellation": true,
          "throughput": {
            "p50": 55,
            "p75": 42,
            "p90": 28.4,
            "p95": 22.7,
            "p99": 14.88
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
          "endpointId": "ce2f31de-296c-48f7-bb11-cd4cf51abc12",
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
          "cacheHitRate": 0.5844931863025541,
          "streamCancellation": false,
          "throughput": {
            "p50": 71.5,
            "p75": 50.5,
            "p90": 29.5,
            "p95": 23.75,
            "p99": 4.75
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
          "cacheHitRate": 0.5841283154124198,
          "streamCancellation": false,
          "throughput": {
            "p50": 168,
            "p75": 113,
            "p90": 73,
            "p95": 53,
            "p99": 28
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
          "cacheHitRate": 0.010077213195258845,
          "streamCancellation": false,
          "throughput": {
            "p50": 25,
            "p75": 19,
            "p90": 12,
            "p95": 10,
            "p99": 8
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
            "p50": 19,
            "p75": 16,
            "p90": 14,
            "p95": 13,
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
          "endpointId": "02b618a1-b3fa-4b5c-8626-45c0e7c157d0",
          "cacheHitRate": 0.18510329577769785,
          "streamCancellation": true,
          "throughput": {
            "p50": 108,
            "p75": 87,
            "p90": 52,
            "p95": 29.75,
            "p99": 12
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
            "p50": 17,
            "p75": 15,
            "p90": 13,
            "p95": 13,
            "p99": 10.91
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
          "cacheHitRate": 0.040990310108114575,
          "streamCancellation": false,
          "throughput": {
            "p50": 238,
            "p75": 144,
            "p90": 87.7,
            "p95": 68.85,
            "p99": 38.74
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
          "cacheHitRate": 0.6721594795912562,
          "streamCancellation": true,
          "throughput": {
            "p50": 109,
            "p75": 76,
            "p90": 48.2,
            "p95": 40.2,
            "p99": 29.02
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
          "endpointId": "bed67b5d-455d-4b49-9937-8661f7cec4bd",
          "cacheHitRate": 0.8758713888745355,
          "streamCancellation": false,
          "throughput": {
            "p50": 195,
            "p75": 131,
            "p90": 92.6,
            "p95": 71,
            "p99": 40.96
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
          "cacheHitRate": 0.9463340505187452,
          "streamCancellation": true,
          "throughput": {
            "p50": 116,
            "p75": 65,
            "p90": 42.3,
            "p95": 33.3,
            "p99": 22.63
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
          "cacheHitRate": 0.7875158123958171,
          "streamCancellation": true,
          "throughput": {
            "p50": 176.5,
            "p75": 123,
            "p90": 91,
            "p95": 67,
            "p99": 30.45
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
          "cacheHitRate": 0.23602517603919562,
          "streamCancellation": true,
          "throughput": {
            "p50": 488,
            "p75": 398,
            "p90": 337,
            "p95": 298,
            "p99": 210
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
          "cacheHitRate": 0.7176532093924605,
          "streamCancellation": true,
          "throughput": {
            "p50": 236,
            "p75": 176.75,
            "p90": 119.4,
            "p95": 99.35,
            "p99": 57.44
          }
        }
      ]
    }
  ],
  "refreshedAt": "2026-11-28T15:46:34.882Z"
};
