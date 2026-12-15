window.OPEN_MODEL_DATA = {
  "weekThrough": "2026-12-14",
  "pricingDate": "2026-12-15",
  "models": [
    {
      "id": "deepseek/deepseek-v4.1-flash-1017",
      "name": "DeepSeek V4.1 Flash 1017",
      "rank": 1,
      "volume": "86.1T",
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
          "cacheHitRate": 0.929494559799014,
          "streamCancellation": true,
          "throughput": {
            "p50": 182,
            "p75": 138,
            "p90": 104,
            "p95": 86,
            "p99": 52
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
          "cacheHitRate": 0.911714322991102,
          "streamCancellation": true,
          "throughput": {
            "p50": 143,
            "p75": 111,
            "p90": 85,
            "p95": 66,
            "p99": 34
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
          "cacheHitRate": 0.8140420814888644,
          "streamCancellation": false,
          "throughput": {
            "p50": 44,
            "p75": 31,
            "p90": 22,
            "p95": 18,
            "p99": 13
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
          "cacheHitRate": 0.8904600623803636,
          "streamCancellation": true,
          "throughput": {
            "p50": 58,
            "p75": 45,
            "p90": 32,
            "p95": 26,
            "p99": 14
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
          "cacheHitRate": 0.9364394904074522,
          "streamCancellation": false,
          "throughput": {
            "p50": 151,
            "p75": 108,
            "p90": 75,
            "p95": 58,
            "p99": 33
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
          "cacheHitRate": 0.970315076190703,
          "streamCancellation": true,
          "throughput": {
            "p50": 198,
            "p75": 144,
            "p90": 102,
            "p95": 82,
            "p99": 48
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
          "status": -5,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "5e82002e-2a82-4c83-accd-d39ace4d0d87",
          "cacheHitRate": 0.7827477650170668,
          "streamCancellation": false,
          "throughput": {
            "p50": 69,
            "p75": 47,
            "p90": 27,
            "p95": 17,
            "p99": 6
          }
        },
        {
          "provider": "ModelRun",
          "tag": "modelrun/fp4",
          "tier": null,
          "rates": [
            0.055,
            0.001,
            0.29
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "8151dfde-838e-419d-95a3-f71683de8579",
          "cacheHitRate": 0.9591219669160573,
          "streamCancellation": true,
          "throughput": {
            "p50": 80,
            "p75": 61,
            "p90": 39,
            "p95": 25,
            "p99": 11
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
          "cacheHitRate": 0.9218617786975553,
          "streamCancellation": true,
          "throughput": {
            "p50": 155,
            "p75": 123,
            "p90": 92,
            "p95": 75,
            "p99": 42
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
          "cacheHitRate": 0.9566095297054363,
          "streamCancellation": true,
          "throughput": {
            "p50": 143,
            "p75": 100,
            "p90": 66,
            "p95": 49,
            "p99": 28
          }
        },
        {
          "provider": "Sail Research",
          "tag": "sail-research/fp4/us",
          "tier": null,
          "rates": [
            0.07,
            0.0005,
            0.3
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "8f31c510-c6ab-4ce3-9c0d-162d2d78fe02",
          "cacheHitRate": 0.9672471189426072,
          "streamCancellation": true,
          "throughput": {
            "p50": 115,
            "p75": 74,
            "p90": 39,
            "p95": 27,
            "p99": 12
          }
        },
        {
          "provider": "Sail Research",
          "tag": "sail-research/fp4",
          "tier": null,
          "rates": [
            0.07,
            0.0005,
            0.3
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "a79e9269-183e-4bf8-8d54-6f667d8be0b0",
          "cacheHitRate": 0.9364443698447465,
          "streamCancellation": true,
          "throughput": {
            "p50": 127,
            "p75": 85,
            "p90": 52,
            "p95": 36,
            "p99": 15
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
          "cacheHitRate": 0.5667007421584273,
          "streamCancellation": true,
          "throughput": {
            "p50": 87,
            "p75": 47,
            "p90": 20,
            "p95": 13,
            "p99": 5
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
          "cacheHitRate": 0.9467259160604856,
          "streamCancellation": true,
          "throughput": {
            "p50": 200,
            "p75": 141,
            "p90": 94,
            "p95": 70.55,
            "p99": 36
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
          "cacheHitRate": 0.8964197587943755,
          "streamCancellation": true,
          "throughput": {
            "p50": 98,
            "p75": 69,
            "p90": 44,
            "p95": 32,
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
          "endpointId": "fab84a92-0dba-4e03-a334-79d7c9c233c6",
          "cacheHitRate": 0.9588300429360407,
          "streamCancellation": true,
          "throughput": {
            "p50": 104,
            "p75": 76,
            "p90": 48,
            "p95": 32,
            "p99": 11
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
          "cacheHitRate": 0.774463259620907,
          "streamCancellation": true,
          "throughput": {
            "p50": 88,
            "p75": 58,
            "p90": 41.4,
            "p95": 35,
            "p99": 27.96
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
          "cacheHitRate": 0.9557887155376993,
          "streamCancellation": true,
          "throughput": {
            "p50": 190,
            "p75": 156,
            "p90": 117,
            "p95": 94,
            "p99": 55.91
          }
        },
        {
          "provider": "InferenceNet",
          "tag": "inference-net/us",
          "tier": null,
          "rates": [
            0.088,
            0.009,
            0.698
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "a74ca7c9-69a5-461d-ad10-93e3c04267b9",
          "cacheHitRate": 0.9229177639206743,
          "streamCancellation": true,
          "throughput": {
            "p50": 162,
            "p75": 132,
            "p90": 103,
            "p95": 85,
            "p99": 55.91
          }
        },
        {
          "provider": "InferenceNet",
          "tag": "inference-net/fp8",
          "tier": null,
          "rates": [
            0.088,
            0.009,
            0.698
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "4231aea9-73af-4a2f-bd14-660b1d8b13b2",
          "cacheHitRate": 0.9110194431556369,
          "streamCancellation": true,
          "throughput": {
            "p50": 153,
            "p75": 129,
            "p90": 108,
            "p95": 95,
            "p99": 69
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
          "cacheHitRate": 0.9576822039268074,
          "streamCancellation": true,
          "throughput": {
            "p50": 126,
            "p75": 99,
            "p90": 77,
            "p95": 65,
            "p99": 44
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
          "cacheHitRate": 0.9585720897293898,
          "streamCancellation": true,
          "throughput": {
            "p50": 120,
            "p75": 89,
            "p90": 61,
            "p95": 47,
            "p99": 29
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
          "cacheHitRate": 0.9324244559181609,
          "streamCancellation": false,
          "throughput": {
            "p50": 146,
            "p75": 97,
            "p90": 64,
            "p95": 50,
            "p99": 30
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
          "cacheHitRate": 0.8687038768986585,
          "streamCancellation": true,
          "throughput": {
            "p50": 49,
            "p75": 38,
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
          "cacheHitRate": 0.9657055476524796,
          "streamCancellation": false,
          "throughput": {
            "p50": 166,
            "p75": 132,
            "p90": 96,
            "p95": 75,
            "p99": 43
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
          "cacheHitRate": 0.9473185679608375,
          "streamCancellation": true,
          "throughput": {
            "p50": 103,
            "p75": 76,
            "p90": 52.1,
            "p95": 37,
            "p99": 20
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
          "cacheHitRate": 0.702917428951682,
          "streamCancellation": false,
          "throughput": {
            "p50": 72,
            "p75": 49,
            "p90": 27,
            "p95": 18,
            "p99": 13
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
          "cacheHitRate": 0.9139004625954683,
          "streamCancellation": true,
          "throughput": {
            "p50": 115,
            "p75": 76,
            "p90": 36,
            "p95": 18,
            "p99": 6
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
          "cacheHitRate": 0.8847998965173943,
          "streamCancellation": false,
          "throughput": {
            "p50": 71,
            "p75": 51,
            "p90": 38,
            "p95": 33,
            "p99": 20.14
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
          "cacheHitRate": 0.957555645788312,
          "streamCancellation": true,
          "throughput": {
            "p50": 132,
            "p75": 74,
            "p90": 44,
            "p95": 30.25,
            "p99": 12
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
          "cacheHitRate": 0.9684775798292308,
          "streamCancellation": false,
          "throughput": {
            "p50": 104,
            "p75": 68,
            "p90": 43,
            "p95": 34,
            "p99": 21
          }
        },
        {
          "provider": "AnyScale",
          "tag": "anyscale",
          "tier": null,
          "rates": [
            0.18,
            0.0036,
            0.72
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "logs",
          "endpointId": "079a58bc-0184-40b5-87ad-235e08a7ae5b",
          "cacheHitRate": 0.48924195808734205,
          "streamCancellation": false,
          "throughput": {
            "p50": 185,
            "p75": 123,
            "p90": 88,
            "p95": 66,
            "p99": 35
          }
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
          "cacheHitRate": 0.8568373910537019,
          "streamCancellation": true,
          "throughput": {
            "p50": 115.5,
            "p75": 77,
            "p90": 42,
            "p95": 27.15,
            "p99": 14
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
          "cacheHitRate": 0.9572865070011779,
          "streamCancellation": false,
          "throughput": {
            "p50": 146,
            "p75": 115,
            "p90": 73,
            "p95": 56,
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
          "cacheHitRate": 0.7902978712190485,
          "streamCancellation": false,
          "throughput": {
            "p50": 151,
            "p75": 121,
            "p90": 97,
            "p95": 81,
            "p99": 41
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
          "cacheHitRate": 0.9418117291605157,
          "streamCancellation": true,
          "throughput": {
            "p50": 166,
            "p75": 126,
            "p90": 88,
            "p95": 65,
            "p99": 28.91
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
          "cacheHitRate": 0.9390977909120917,
          "streamCancellation": true,
          "throughput": {
            "p50": 209,
            "p75": 153,
            "p90": 104,
            "p95": 76,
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
          "endpointId": "97877a2b-db8c-463c-be76-91fe6a7ecd64",
          "cacheHitRate": 0.9707139858989383,
          "streamCancellation": true,
          "throughput": {
            "p50": 213,
            "p75": 148,
            "p90": 97,
            "p95": 74,
            "p99": 43.91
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
          "cacheHitRate": 0.8998782113938929,
          "streamCancellation": true,
          "throughput": {
            "p50": 183,
            "p75": 132,
            "p90": 92,
            "p95": 74,
            "p99": 45.77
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
          "cacheHitRate": 0.9387185615957798,
          "streamCancellation": true,
          "throughput": {
            "p50": 179,
            "p75": 117,
            "p90": 39.1,
            "p95": 19,
            "p99": 8
          }
        },
        {
          "provider": "Doubleword",
          "tag": "doubleword/fp8",
          "tier": null,
          "rates": [
            0.23,
            0.0046,
            0.92
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "0952b9e3-8358-4245-b7a1-93e7dafbd81a",
          "cacheHitRate": 0.8435868892238778,
          "streamCancellation": false,
          "throughput": {
            "p50": 206,
            "p75": 153,
            "p90": 111,
            "p95": 88,
            "p99": 45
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
          "cacheHitRate": 0.9276640094724657,
          "streamCancellation": true,
          "throughput": {
            "p50": 112,
            "p75": 82,
            "p90": 56,
            "p95": 42,
            "p99": 22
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
          "cacheHitRate": 0.24776093354593556,
          "streamCancellation": false,
          "throughput": {
            "p50": 94,
            "p75": 79,
            "p90": 63,
            "p95": 52,
            "p99": 29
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
          "cacheHitRate": 0.9345930520456707,
          "streamCancellation": false,
          "throughput": {
            "p50": 121,
            "p75": 90,
            "p90": 67,
            "p95": 55,
            "p99": 34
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
          "cacheHitRate": 0.9368792981848856,
          "streamCancellation": false,
          "throughput": {
            "p50": 307.5,
            "p75": 199,
            "p90": 120,
            "p95": 84,
            "p99": 38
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
          "cacheHitRate": 0.923952354000607,
          "streamCancellation": true,
          "throughput": {
            "p50": 234,
            "p75": 191,
            "p90": 127,
            "p95": 96,
            "p99": 30.91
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
          "cacheHitRate": 0.13295998554782765,
          "streamCancellation": true,
          "throughput": {
            "p50": 50,
            "p75": 33,
            "p90": 24,
            "p95": 20,
            "p99": 14.21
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
          "cacheHitRate": 0.9600618792763356,
          "streamCancellation": false,
          "throughput": {
            "p50": 180,
            "p75": 113.25,
            "p90": 68,
            "p95": 49,
            "p99": 28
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
          "cacheHitRate": 0.9454083405286422,
          "streamCancellation": true,
          "throughput": {
            "p50": 196,
            "p75": 155,
            "p90": 108,
            "p95": 81,
            "p99": 44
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
          "cacheHitRate": 0.9179443695321011,
          "streamCancellation": true,
          "throughput": {
            "p50": 142,
            "p75": 100,
            "p90": 69,
            "p95": 52.85,
            "p99": 31.77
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
          "cacheHitRate": 0.9761503108269167,
          "streamCancellation": true,
          "throughput": {
            "p50": 210,
            "p75": 151,
            "p90": 97,
            "p95": 74,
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
          "endpointId": "737cf791-2d65-4bd3-9e3c-c6f6be358ef3",
          "cacheHitRate": 0.9430493142614842,
          "streamCancellation": true,
          "throughput": {
            "p50": 190,
            "p75": 154,
            "p90": 118,
            "p95": 98,
            "p99": 61.79
          }
        },
        {
          "provider": "BaseTen",
          "tag": "baseten",
          "tier": null,
          "rates": [
            0.39,
            0.0091,
            1.56
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "b7371050-21e6-47a4-b538-ff56d9aa2eb6",
          "cacheHitRate": 0.9493212079821981,
          "streamCancellation": true,
          "throughput": {
            "p50": 201,
            "p75": 143,
            "p90": 94,
            "p95": 68,
            "p99": 27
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
          "cacheHitRate": 0.902230854919815,
          "streamCancellation": true,
          "throughput": {
            "p50": 142,
            "p75": 106,
            "p90": 30,
            "p95": 19,
            "p99": 9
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
          "cacheHitRate": 0.9556339454428026,
          "streamCancellation": true,
          "throughput": {
            "p50": 471,
            "p75": 349,
            "p90": 248,
            "p95": 194,
            "p99": 110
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
          "cacheHitRate": 0.9385779297624754,
          "streamCancellation": true,
          "throughput": {
            "p50": 412,
            "p75": 225,
            "p90": 172.1,
            "p95": 141,
            "p99": 74.71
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
          "cacheHitRate": 0.9194394316511773,
          "streamCancellation": true,
          "throughput": {
            "p50": 503,
            "p75": 395,
            "p90": 287,
            "p95": 210.55,
            "p99": 131.91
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
          "cacheHitRate": 0.9165599434377008,
          "streamCancellation": true,
          "throughput": {
            "p50": 368,
            "p75": 234,
            "p90": 142.9,
            "p95": 112.9,
            "p99": 73.29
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
          "cacheHitRate": 0.875553791730636,
          "streamCancellation": true,
          "throughput": {
            "p50": 432.5,
            "p75": 314.25,
            "p90": 239,
            "p95": 193,
            "p99": 120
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
          "cacheHitRate": 0.8793787842056969,
          "streamCancellation": true,
          "throughput": {
            "p50": 695,
            "p75": 481,
            "p90": 288,
            "p95": 206,
            "p99": 110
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
          "cacheHitRate": 0.9254922587761671,
          "streamCancellation": true,
          "throughput": {
            "p50": 600,
            "p75": 383,
            "p90": 277.2,
            "p95": 219.4,
            "p99": 116.08
          }
        }
      ]
    },
    {
      "id": "z-ai/glm-5.3-flash",
      "name": "GLM 5.3 Flash",
      "rank": 2,
      "volume": "14.3T",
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
          "cacheHitRate": 0.7276639604063895,
          "streamCancellation": true,
          "throughput": {
            "p50": 77,
            "p75": 64,
            "p90": 54,
            "p95": 47,
            "p99": 32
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
          "cacheHitRate": 0.44216021762312613,
          "streamCancellation": true,
          "throughput": {
            "p50": 76,
            "p75": 62,
            "p90": 47,
            "p95": 37,
            "p99": 4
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
          "cacheHitRate": 0.8477735426931777,
          "streamCancellation": true,
          "throughput": {
            "p50": 108,
            "p75": 76,
            "p90": 49.1,
            "p95": 28,
            "p99": 2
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
          "cacheHitRate": 0.9203777001243396,
          "streamCancellation": false,
          "throughput": {
            "p50": 42,
            "p75": 28,
            "p90": 18,
            "p95": 12,
            "p99": 5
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
          "cacheHitRate": 0.3763385644326992,
          "streamCancellation": false,
          "throughput": {
            "p50": 33,
            "p75": 24,
            "p90": 14,
            "p95": 10.9,
            "p99": 6.67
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
          "cacheHitRate": 0.8059330987528689,
          "streamCancellation": true,
          "throughput": {
            "p50": 142,
            "p75": 88,
            "p90": 49,
            "p95": 29,
            "p99": 10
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
          "cacheHitRate": 0.9316049679573944,
          "streamCancellation": false,
          "throughput": {
            "p50": 86,
            "p75": 60,
            "p90": 35,
            "p95": 24,
            "p99": 10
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
          "cacheHitRate": 0.8839096204855382,
          "streamCancellation": true,
          "throughput": {
            "p50": 153,
            "p75": 96,
            "p90": 61.1,
            "p95": 46,
            "p99": 25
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
          "cacheHitRate": 0.8065357346761016,
          "streamCancellation": true,
          "throughput": {
            "p50": 123,
            "p75": 86,
            "p90": 55,
            "p95": 40,
            "p99": 17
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
          "status": -5,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "9ac61de3-7520-4676-85fd-5d07fec79e4f",
          "cacheHitRate": 0.5298338475578512,
          "streamCancellation": true,
          "throughput": {
            "p50": 87,
            "p75": 72,
            "p90": 61,
            "p95": 44,
            "p99": 12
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
          "cacheHitRate": 0.5168095648192156,
          "streamCancellation": false,
          "throughput": {
            "p50": 51,
            "p75": 44,
            "p90": 35,
            "p95": 31,
            "p99": 25
          }
        },
        {
          "provider": "Particle AI",
          "tag": "particle-ai/global/flex",
          "tier": "flex",
          "rates": [
            0.075,
            0.03,
            0.425
          ],
          "status": 0,
          "quantization": "nvfp4",
          "privacy": "private",
          "endpointId": "e39c50a4-037c-4589-a292-e90340ee742e",
          "cacheHitRate": 0.7563324535515766,
          "streamCancellation": true,
          "throughput": {
            "p50": 206,
            "p75": 145,
            "p90": 101.2,
            "p95": 81.6,
            "p99": 35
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
          "cacheHitRate": 0.1663703976866166,
          "streamCancellation": true,
          "throughput": {
            "p50": 94,
            "p75": 78,
            "p90": 63,
            "p95": 53,
            "p99": 39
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
          "cacheHitRate": 0.6811054522341248,
          "streamCancellation": true,
          "throughput": {
            "p50": 35,
            "p75": 25,
            "p90": 17,
            "p95": 12,
            "p99": 6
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
          "cacheHitRate": 0.6916542007971116,
          "streamCancellation": false,
          "throughput": {
            "p50": 44,
            "p75": 31,
            "p90": 21,
            "p95": 17,
            "p99": 10.56
          }
        },
        {
          "provider": "Particle AI",
          "tag": "particle-ai/global",
          "tier": null,
          "rates": [
            0.11,
            0.02,
            0.6
          ],
          "status": 0,
          "quantization": "nvfp4",
          "privacy": "private",
          "endpointId": "3e790977-f2fa-4fb1-b730-90e5b61d5042",
          "cacheHitRate": 0.8871692402916659,
          "streamCancellation": true,
          "throughput": {
            "p50": 193,
            "p75": 137,
            "p90": 92,
            "p95": 72,
            "p99": 42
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
          "cacheHitRate": 0.8963959104889453,
          "streamCancellation": true,
          "throughput": {
            "p50": 193,
            "p75": 134,
            "p90": 93,
            "p95": 73,
            "p99": 43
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
          "cacheHitRate": 0.7549303321745655,
          "streamCancellation": true,
          "throughput": {
            "p50": 151,
            "p75": 96,
            "p90": 56,
            "p95": 41,
            "p99": 23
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
          "cacheHitRate": 0.8204518568039474,
          "streamCancellation": true,
          "throughput": {
            "p50": 96,
            "p75": 76,
            "p90": 58,
            "p95": 46,
            "p99": 24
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
          "cacheHitRate": 0.9172578726100464,
          "streamCancellation": true,
          "throughput": {
            "p50": 76,
            "p75": 57,
            "p90": 41,
            "p95": 34,
            "p99": 20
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
          "cacheHitRate": 0.8476977375119559,
          "streamCancellation": true,
          "throughput": {
            "p50": 73,
            "p75": 53,
            "p90": 40,
            "p95": 33,
            "p99": 20.67
          }
        },
        {
          "provider": "BaseTen",
          "tag": "baseten/fp8",
          "tier": null,
          "rates": [
            0.1155,
            0.0231,
            0.385
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "1a652828-0813-4a86-8af1-b13f503b59ce",
          "cacheHitRate": 0.8288121504048395,
          "streamCancellation": true,
          "throughput": {
            "p50": 76,
            "p75": 62,
            "p90": 47,
            "p95": 38,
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
          "status": -2,
          "quantization": "nvfp4",
          "privacy": "private",
          "endpointId": "107375f6-fb9f-4dd5-bbdf-fa7957caabab",
          "cacheHitRate": 0.7785531621546107,
          "streamCancellation": true,
          "throughput": {
            "p50": 86,
            "p75": 41,
            "p90": 16,
            "p95": 9,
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
          "cacheHitRate": 0.7721886751453984,
          "streamCancellation": false,
          "throughput": {
            "p50": 54,
            "p75": 25,
            "p90": 13,
            "p95": 8,
            "p99": 4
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
          "cacheHitRate": 0.7635463346790755,
          "streamCancellation": true,
          "throughput": {
            "p50": 107,
            "p75": 89,
            "p90": 69,
            "p95": 57,
            "p99": 39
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
          "cacheHitRate": 0.8513119289658756,
          "streamCancellation": false,
          "throughput": {
            "p50": 83,
            "p75": 59,
            "p90": 39,
            "p95": 28,
            "p99": 13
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
          "cacheHitRate": 0.8193376396015524,
          "streamCancellation": true,
          "throughput": {
            "p50": 120,
            "p75": 90,
            "p90": 66,
            "p95": 53,
            "p99": 36.91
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
          "cacheHitRate": 0.8990269736116795,
          "streamCancellation": true,
          "throughput": {
            "p50": 130,
            "p75": 102.5,
            "p90": 59.5,
            "p95": 54,
            "p99": 37.2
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
          "cacheHitRate": 0.5682371760370694,
          "streamCancellation": true,
          "throughput": {
            "p50": 33.5,
            "p75": 28,
            "p90": 23,
            "p95": 21.15,
            "p99": 16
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
          "cacheHitRate": 0.8035242147597423,
          "streamCancellation": false,
          "throughput": {
            "p50": 97,
            "p75": 66,
            "p90": 47,
            "p95": 38.6,
            "p99": 21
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
          "cacheHitRate": 0.8375276647248354,
          "streamCancellation": false,
          "throughput": {
            "p50": 155,
            "p75": 112,
            "p90": 81,
            "p95": 64.7,
            "p99": 31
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
          "cacheHitRate": 0.6026037956544275,
          "streamCancellation": false,
          "throughput": {
            "p50": 53,
            "p75": 21.5,
            "p90": 11,
            "p95": 7.1,
            "p99": 3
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
          "cacheHitRate": 0.8812836726298999,
          "streamCancellation": true,
          "throughput": {
            "p50": 125,
            "p75": 91,
            "p90": 66,
            "p95": 51.55,
            "p99": 30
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
          "cacheHitRate": 0.822140371548929,
          "streamCancellation": true,
          "throughput": {
            "p50": 119,
            "p75": 84,
            "p90": 51,
            "p95": 32,
            "p99": 9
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
          "cacheHitRate": 0.8950088520556105,
          "streamCancellation": true,
          "throughput": {
            "p50": 227,
            "p75": 158,
            "p90": 107,
            "p95": 86,
            "p99": 48.92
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
          "cacheHitRate": 0.8176517875230757,
          "streamCancellation": true,
          "throughput": {
            "p50": 156,
            "p75": 126,
            "p90": 95,
            "p95": 77,
            "p99": 43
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
          "cacheHitRate": 0.586457701699283,
          "streamCancellation": true,
          "throughput": {
            "p50": 143,
            "p75": 104,
            "p90": 75,
            "p95": 60,
            "p99": 39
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
          "cacheHitRate": 0.847918926819425,
          "streamCancellation": true,
          "throughput": {
            "p50": 67,
            "p75": 47,
            "p90": 25.3,
            "p95": 18,
            "p99": 11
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
          "cacheHitRate": 0.8671572291161551,
          "streamCancellation": true,
          "throughput": {
            "p50": 82,
            "p75": 68,
            "p90": 53,
            "p95": 45,
            "p99": 28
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
          "cacheHitRate": 0.6152409164585355,
          "streamCancellation": true,
          "throughput": {
            "p50": 43,
            "p75": 37,
            "p90": 30,
            "p95": 25,
            "p99": 17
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
          "cacheHitRate": 0.9267611868153577,
          "streamCancellation": true,
          "throughput": {
            "p50": 35,
            "p75": 28,
            "p90": 24,
            "p95": 20,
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
          "cacheHitRate": 0.9371431714670814,
          "streamCancellation": true,
          "throughput": {
            "p50": 31,
            "p75": 25,
            "p90": 20.9,
            "p95": 18.45,
            "p99": 14.76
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
          "cacheHitRate": 0.8717251115908649,
          "streamCancellation": true,
          "throughput": {
            "p50": 178,
            "p75": 117,
            "p90": 73.2,
            "p95": 57,
            "p99": 31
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
          "cacheHitRate": 0.9137143159558047,
          "streamCancellation": true,
          "throughput": {
            "p50": 202.5,
            "p75": 115,
            "p90": 76.1,
            "p95": 65,
            "p99": 48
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
          "cacheHitRate": 0.6841648182197392,
          "streamCancellation": true,
          "throughput": {
            "p50": 121,
            "p75": 77,
            "p90": 56,
            "p95": 46,
            "p99": 34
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
          "cacheHitRate": 0.6639699868530315,
          "streamCancellation": true,
          "throughput": {
            "p50": 245,
            "p75": 178,
            "p90": 117,
            "p95": 85,
            "p99": 40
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
          "cacheHitRate": 0.8000796361488649,
          "streamCancellation": true,
          "throughput": {
            "p50": 195,
            "p75": 164,
            "p90": 134,
            "p95": 113,
            "p99": 78.78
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
          "cacheHitRate": 0.8560516819530518,
          "streamCancellation": true,
          "throughput": {
            "p50": 255,
            "p75": 184,
            "p90": 135,
            "p95": 110,
            "p99": 69.91
          }
        }
      ]
    },
    {
      "id": "deepseek/deepseek-v4.1-flash",
      "name": "DeepSeek V4.1 Flash",
      "rank": 3,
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
          "cacheHitRate": 0.8795398802814188,
          "streamCancellation": true,
          "throughput": {
            "p50": 165,
            "p75": 131,
            "p90": 108,
            "p95": 91,
            "p99": 61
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
          "cacheHitRate": 0.8283115827115412,
          "streamCancellation": true,
          "throughput": {
            "p50": 149,
            "p75": 107,
            "p90": 75,
            "p95": 61,
            "p99": 41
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
          "cacheHitRate": 0.9127023124360654,
          "streamCancellation": true,
          "throughput": {
            "p50": 182,
            "p75": 138,
            "p90": 108,
            "p95": 92.55,
            "p99": 62.91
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
          "cacheHitRate": 0.8900673613391061,
          "streamCancellation": true,
          "throughput": {
            "p50": 179,
            "p75": 141,
            "p90": 108,
            "p95": 93,
            "p99": 63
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
          "cacheHitRate": 0.8390140798435709,
          "streamCancellation": true,
          "throughput": {
            "p50": 160,
            "p75": 123,
            "p90": 96,
            "p95": 74.6,
            "p99": 42.32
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
          "cacheHitRate": 0.9289163714098299,
          "streamCancellation": false,
          "throughput": {
            "p50": 167,
            "p75": 120,
            "p90": 81,
            "p95": 62.55,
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
          "cacheHitRate": 0.920058669950716,
          "streamCancellation": true,
          "throughput": {
            "p50": 104,
            "p75": 80,
            "p90": 59,
            "p95": 45,
            "p99": 16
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
          "cacheHitRate": 0.9080882189627715,
          "streamCancellation": true,
          "throughput": {
            "p50": 214,
            "p75": 136,
            "p90": 92,
            "p95": 74,
            "p99": 42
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
          "cacheHitRate": 0.8901554501739575,
          "streamCancellation": true,
          "throughput": {
            "p50": 150,
            "p75": 107,
            "p90": 80,
            "p95": 69,
            "p99": 50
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
          "cacheHitRate": 0.849655057582131,
          "streamCancellation": true,
          "throughput": {
            "p50": 157,
            "p75": 127,
            "p90": 100,
            "p95": 85,
            "p99": 61.91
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
          "cacheHitRate": 0.8895074707464089,
          "streamCancellation": true,
          "throughput": {
            "p50": 123,
            "p75": 90,
            "p90": 66,
            "p95": 50,
            "p99": 19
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
          "cacheHitRate": 0.9384886161848938,
          "streamCancellation": false,
          "throughput": {
            "p50": 125,
            "p75": 88,
            "p90": 59,
            "p95": 48,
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
          "cacheHitRate": 0.878020354221291,
          "streamCancellation": true,
          "throughput": {
            "p50": 144,
            "p75": 99,
            "p90": 77,
            "p95": 67,
            "p99": 40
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
          "cacheHitRate": 0.924141025405133,
          "streamCancellation": true,
          "throughput": {
            "p50": 152,
            "p75": 122,
            "p90": 92,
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
            0.015,
            0.7
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "a7390b74-5de0-4826-90c2-511f1da016e1",
          "cacheHitRate": 0.9109428907469429,
          "streamCancellation": true,
          "throughput": {
            "p50": 180.5,
            "p75": 131,
            "p90": 97,
            "p95": 81,
            "p99": 50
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
          "cacheHitRate": 0.9202960911846716,
          "streamCancellation": true,
          "throughput": {
            "p50": 177,
            "p75": 139,
            "p90": 107,
            "p95": 91,
            "p99": 63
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
          "cacheHitRate": 0.9261148680094072,
          "streamCancellation": true,
          "throughput": {
            "p50": 189,
            "p75": 146,
            "p90": 113,
            "p95": 93,
            "p99": 54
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
          "cacheHitRate": 0.8576066254006669,
          "streamCancellation": true,
          "throughput": {
            "p50": 195,
            "p75": 143,
            "p90": 104,
            "p95": 82,
            "p99": 45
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
          "cacheHitRate": 0.9284360421481085,
          "streamCancellation": true,
          "throughput": {
            "p50": 72,
            "p75": 58,
            "p90": 50,
            "p95": 45,
            "p99": 33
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
          "cacheHitRate": 0.8979215550657189,
          "streamCancellation": true,
          "throughput": {
            "p50": 127,
            "p75": 113,
            "p90": 95,
            "p95": 82,
            "p99": 54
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
          "cacheHitRate": 0.43123589238512744,
          "streamCancellation": false,
          "throughput": {
            "p50": 64,
            "p75": 46,
            "p90": 31.5,
            "p95": 22,
            "p99": 11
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
          "cacheHitRate": 0.6748432288790585,
          "streamCancellation": true,
          "throughput": {
            "p50": 213,
            "p75": 168,
            "p90": 122,
            "p95": 95.6,
            "p99": 55.52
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
          "cacheHitRate": 0.7558586080203705,
          "streamCancellation": true,
          "throughput": {
            "p50": 176,
            "p75": 134,
            "p90": 95.1,
            "p95": 69,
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
          "cacheHitRate": 0.6043305511037184,
          "streamCancellation": false,
          "throughput": {
            "p50": 64,
            "p75": 40,
            "p90": 32.9,
            "p95": 29.95,
            "p99": 24.17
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
          "cacheHitRate": 0.6037864265007318,
          "streamCancellation": true,
          "throughput": {
            "p50": 87,
            "p75": 67,
            "p90": 57,
            "p95": 52,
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
          "endpointId": "1df51a79-4ff9-4291-9317-7aa2855d8c3a",
          "cacheHitRate": 0.9203721489568126,
          "streamCancellation": true,
          "throughput": {
            "p50": 213,
            "p75": 164,
            "p90": 116,
            "p95": 91,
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
          "cacheHitRate": 0.8374484420984357,
          "streamCancellation": true,
          "throughput": {
            "p50": 150,
            "p75": 119,
            "p90": 88,
            "p95": 68,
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
          "cacheHitRate": 0.9533350247393472,
          "streamCancellation": true,
          "throughput": {
            "p50": 118,
            "p75": 89.5,
            "p90": 54.2,
            "p95": 41,
            "p99": 16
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
          "cacheHitRate": 0.9406773882978163,
          "streamCancellation": true,
          "throughput": {
            "p50": 182,
            "p75": 130,
            "p90": 84,
            "p95": 60,
            "p99": 35.55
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
          "cacheHitRate": 0.8330585246077618,
          "streamCancellation": true,
          "throughput": {
            "p50": 118,
            "p75": 84,
            "p90": 48,
            "p95": 32,
            "p99": 14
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
          "cacheHitRate": 0.8893852670907868,
          "streamCancellation": true,
          "throughput": {
            "p50": 169,
            "p75": 142.5,
            "p90": 112.4,
            "p95": 94,
            "p99": 64.7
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
          "cacheHitRate": 0.89590386410335,
          "streamCancellation": true,
          "throughput": {
            "p50": 201,
            "p75": 162,
            "p90": 129,
            "p95": 101,
            "p99": 49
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
          "cacheHitRate": 0.8920000069910827,
          "streamCancellation": true,
          "throughput": {
            "p50": 214,
            "p75": 156,
            "p90": 108,
            "p95": 88,
            "p99": 59
          }
        }
      ]
    },
    {
      "id": "moonshotai/kimi-k3.1-pro",
      "name": "Kimi K3.1 Pro",
      "rank": 4,
      "volume": "8.31T",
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
          "cacheHitRate": 0.9244948231055323,
          "streamCancellation": true,
          "throughput": {
            "p50": 112,
            "p75": 93,
            "p90": 70,
            "p95": 50,
            "p99": 22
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
          "cacheHitRate": 0.8566148184986275,
          "streamCancellation": true,
          "throughput": {
            "p50": 97,
            "p75": 83,
            "p90": 62,
            "p95": 47,
            "p99": 25.88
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
          "cacheHitRate": 0.7599277020301246,
          "streamCancellation": false,
          "throughput": {
            "p50": 91,
            "p75": 67,
            "p90": 50,
            "p95": 40,
            "p99": 18.8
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
          "cacheHitRate": 0.8088681000639384,
          "streamCancellation": true,
          "throughput": {
            "p50": 41,
            "p75": 30,
            "p90": 23,
            "p95": 20,
            "p99": 13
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
          "cacheHitRate": 0.9574289405663946,
          "streamCancellation": true,
          "throughput": {
            "p50": 108,
            "p75": 81,
            "p90": 63,
            "p95": 50,
            "p99": 41.3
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
          "cacheHitRate": 0.856753232245768,
          "streamCancellation": true,
          "throughput": {
            "p50": 98,
            "p75": 72,
            "p90": 50,
            "p95": 43,
            "p99": 28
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
          "cacheHitRate": 0.920916173975261,
          "streamCancellation": true,
          "throughput": {
            "p50": 97,
            "p75": 75,
            "p90": 51,
            "p95": 39,
            "p99": 21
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
          "cacheHitRate": 0.9414168286691644,
          "streamCancellation": true,
          "throughput": {
            "p50": 140,
            "p75": 104.25,
            "p90": 82,
            "p95": 62.05,
            "p99": 13.01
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
          "cacheHitRate": 0.958907589044913,
          "streamCancellation": true,
          "throughput": {
            "p50": 156,
            "p75": 118,
            "p90": 91,
            "p95": 78,
            "p99": 31.9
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
          "cacheHitRate": 0.709869934625635,
          "streamCancellation": false,
          "throughput": {
            "p50": 59,
            "p75": 45,
            "p90": 31,
            "p95": 25.85,
            "p99": 9.74
          }
        },
        {
          "provider": "PrimaLabs",
          "tag": "primalabs/mxfp4",
          "tier": null,
          "rates": [
            1.4,
            0.14,
            7
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "ebc840ab-8c6a-4b8f-96cd-82b3fb2694c9",
          "cacheHitRate": 0.9166236881366951,
          "streamCancellation": false,
          "throughput": {
            "p50": 111,
            "p75": 70,
            "p90": 46,
            "p95": 36.65,
            "p99": 19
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
          "cacheHitRate": 0.9160784457139194,
          "streamCancellation": false,
          "throughput": {
            "p50": 113,
            "p75": 90,
            "p90": 75,
            "p95": 66,
            "p99": 44
          }
        },
        {
          "provider": "Particle AI",
          "tag": "particle-ai/mxfp4",
          "tier": null,
          "rates": [
            1.48,
            0.148,
            7.4
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "e22f144a-bc42-4bd9-a90d-98048c552b2b",
          "cacheHitRate": 0.950529113330811,
          "streamCancellation": true,
          "throughput": {
            "p50": 168,
            "p75": 139,
            "p90": 112,
            "p95": 91,
            "p99": 56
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
          "cacheHitRate": 0.7573219396227304,
          "streamCancellation": true,
          "throughput": {
            "p50": 58,
            "p75": 36,
            "p90": 21.8,
            "p95": 12.6,
            "p99": 9.88
          }
        },
        {
          "provider": "Morph",
          "tag": "morph/fp8",
          "tier": null,
          "rates": [
            1.686,
            0.211,
            11.034
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "55900d51-3ed1-4f16-b2d6-c0a74c98d37b",
          "cacheHitRate": 0.8021449878693416,
          "streamCancellation": true,
          "throughput": {
            "p50": 51,
            "p75": 48,
            "p90": 45,
            "p95": 44,
            "p99": 41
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
          "cacheHitRate": 0.302068638730727,
          "streamCancellation": true,
          "throughput": {
            "p50": 25,
            "p75": 19,
            "p90": 15,
            "p95": 14,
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
          "cacheHitRate": 0.9221103705940633,
          "streamCancellation": true,
          "throughput": {
            "p50": 105,
            "p75": 88,
            "p90": 68,
            "p95": 52.45,
            "p99": 30.69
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
          "cacheHitRate": 0.676046593399026,
          "streamCancellation": true,
          "throughput": {
            "p50": 47,
            "p75": 37,
            "p90": 26,
            "p95": 20,
            "p99": 11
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
          "cacheHitRate": 0.9400251796299948,
          "streamCancellation": true,
          "throughput": {
            "p50": 139,
            "p75": 102,
            "p90": 68,
            "p95": 54,
            "p99": 31.52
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
          "cacheHitRate": 0.7122718103412714,
          "streamCancellation": true,
          "throughput": {
            "p50": 102,
            "p75": 76,
            "p90": 55,
            "p95": 50.6,
            "p99": 33.28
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
          "cacheHitRate": 0.854017200288746,
          "streamCancellation": false,
          "throughput": {
            "p50": 157.5,
            "p75": 124.75,
            "p90": 96,
            "p95": 78.3,
            "p99": 51.69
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
          "cacheHitRate": 0.9304674365914145,
          "streamCancellation": false,
          "throughput": {
            "p50": 128,
            "p75": 91.75,
            "p90": 56,
            "p95": 36,
            "p99": 12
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
          "cacheHitRate": 0.9333288907673714,
          "streamCancellation": true,
          "throughput": {
            "p50": 127,
            "p75": 79,
            "p90": 44,
            "p95": 29,
            "p99": 12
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
          "cacheHitRate": 0.9399360864969175,
          "streamCancellation": false,
          "throughput": {
            "p50": 163,
            "p75": 121,
            "p90": 78,
            "p95": 57,
            "p99": 26.91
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
          "cacheHitRate": 0.8918280863441103,
          "streamCancellation": false,
          "throughput": {
            "p50": 72,
            "p75": 57,
            "p90": 41,
            "p95": 31,
            "p99": 14.52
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
          "cacheHitRate": 0.8955053406411603,
          "streamCancellation": true,
          "throughput": {
            "p50": 46,
            "p75": 36,
            "p90": 28,
            "p95": 23.65,
            "p99": 17.06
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
          "cacheHitRate": 0.909919807896765,
          "streamCancellation": true,
          "throughput": {
            "p50": 134,
            "p75": 102.75,
            "p90": 80,
            "p95": 63,
            "p99": 24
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
          "cacheHitRate": 0.8918515478504172,
          "streamCancellation": true,
          "throughput": {
            "p50": 135,
            "p75": 102,
            "p90": 80.8,
            "p95": 69,
            "p99": 52.96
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
          "cacheHitRate": 0.32195652572712735,
          "streamCancellation": true,
          "throughput": {
            "p50": 71,
            "p75": 51,
            "p90": 39,
            "p95": 30,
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
          "endpointId": "42406f15-f64c-4bae-95b7-d03877cfff58",
          "cacheHitRate": 0.8035438824599092,
          "streamCancellation": true,
          "throughput": {
            "p50": 133,
            "p75": 114,
            "p90": 94,
            "p95": 82,
            "p99": 54.03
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
          "cacheHitRate": 0.8786313406212115,
          "streamCancellation": true,
          "throughput": {
            "p50": 79,
            "p75": 70,
            "p90": 65,
            "p95": 61,
            "p99": 45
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
          "cacheHitRate": 0.746613856177503,
          "streamCancellation": true,
          "throughput": {
            "p50": 47,
            "p75": 35.25,
            "p90": 22,
            "p95": 17,
            "p99": 9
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
          "cacheHitRate": 0.9429259128649069,
          "streamCancellation": true,
          "throughput": {
            "p50": 26,
            "p75": 21,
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
          "cacheHitRate": 0.3822255817736699,
          "streamCancellation": false,
          "throughput": {
            "p50": 32,
            "p75": 23,
            "p90": 17.1,
            "p95": 16,
            "p99": 9.24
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
          "cacheHitRate": 0.8810138500958067,
          "streamCancellation": true,
          "throughput": {
            "p50": 71,
            "p75": 55,
            "p90": 38,
            "p95": 29,
            "p99": 18
          }
        },
        {
          "provider": "Particle AI",
          "tag": "particle-ai/mxfp4/fast",
          "tier": "priority",
          "rates": [
            2.875,
            0.193,
            12.721
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "aac3e2a5-7624-4690-8406-fa243f2a774c",
          "cacheHitRate": 0.9515795976927109,
          "streamCancellation": true,
          "throughput": {
            "p50": 176,
            "p75": 143,
            "p90": 110,
            "p95": 88,
            "p99": 30.87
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
          "cacheHitRate": 0.5679592013381854,
          "streamCancellation": false,
          "throughput": {
            "p50": 97.5,
            "p75": 61.25,
            "p90": 45,
            "p95": 39.45,
            "p99": 30.69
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
          "cacheHitRate": 0.970841494902387,
          "streamCancellation": true,
          "throughput": {
            "p50": 60,
            "p75": 44,
            "p90": 33.6,
            "p95": 27,
            "p99": 19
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
          "cacheHitRate": 0.47274952146241306,
          "streamCancellation": false,
          "throughput": {
            "p50": 134,
            "p75": 105,
            "p90": 90,
            "p95": 86,
            "p99": 71.85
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
          "cacheHitRate": 0.9158794656079212,
          "streamCancellation": false,
          "throughput": {
            "p50": 88,
            "p75": 48,
            "p90": 34,
            "p95": 25,
            "p99": 17.28
          }
        }
      ]
    },
    {
      "id": "tencent/hy4-flash",
      "name": "Hy4 flash",
      "rank": 5,
      "volume": "7.1T",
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
          "cacheHitRate": 0.8157253096584551,
          "streamCancellation": true,
          "throughput": {
            "p50": 90,
            "p75": 73,
            "p90": 40,
            "p95": 31,
            "p99": 21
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
          "cacheHitRate": 0.8791712541836311,
          "streamCancellation": false,
          "throughput": {
            "p50": 78,
            "p75": 55,
            "p90": 39,
            "p95": 32,
            "p99": 19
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
          "cacheHitRate": 0.9196246371926505,
          "streamCancellation": true,
          "throughput": {
            "p50": 81,
            "p75": 48,
            "p90": 29,
            "p95": 21,
            "p99": 11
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
          "cacheHitRate": 0.8926655044588073,
          "streamCancellation": true,
          "throughput": {
            "p50": 41,
            "p75": 26,
            "p90": 16,
            "p95": 12,
            "p99": 7.17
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
          "cacheHitRate": 0.9189704605121538,
          "streamCancellation": false,
          "throughput": {
            "p50": 69,
            "p75": 37,
            "p90": 22,
            "p95": 15,
            "p99": 8
          }
        }
      ]
    },
    {
      "id": "minimax/minimax-m3.1-flash",
      "name": "MiniMax M3.1 Flash",
      "rank": 6,
      "volume": "4.14T",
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
          "cacheHitRate": 0.872148513163801,
          "streamCancellation": true,
          "throughput": {
            "p50": 126,
            "p75": 83,
            "p90": 56,
            "p95": 46,
            "p99": 20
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
          "cacheHitRate": 0.9081051531014899,
          "streamCancellation": false,
          "throughput": {
            "p50": 156,
            "p75": 120,
            "p90": 92,
            "p95": 74,
            "p99": 47
          }
        },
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
          "cacheHitRate": 0.9532155145333951,
          "streamCancellation": true,
          "throughput": {
            "p50": 299,
            "p75": 191,
            "p90": 109.9,
            "p95": 76,
            "p99": 40.49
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
          "cacheHitRate": 0.7397162412373841,
          "streamCancellation": false,
          "throughput": {
            "p50": 143,
            "p75": 101,
            "p90": 82,
            "p95": 68,
            "p99": 48.51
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
          "cacheHitRate": 0.8336301276781424,
          "streamCancellation": false,
          "throughput": {
            "p50": 172.5,
            "p75": 121,
            "p90": 89,
            "p95": 70,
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
          "cacheHitRate": 0.7564868071119099,
          "streamCancellation": true,
          "throughput": {
            "p50": 102,
            "p75": 86,
            "p90": 74,
            "p95": 60,
            "p99": 24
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
          "cacheHitRate": 0.6559690874328978,
          "streamCancellation": true,
          "throughput": {
            "p50": 53,
            "p75": 33,
            "p90": 17,
            "p95": 13,
            "p99": 8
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
          "cacheHitRate": 0.9576542757871295,
          "streamCancellation": true,
          "throughput": {
            "p50": 245,
            "p75": 159,
            "p90": 66,
            "p95": 41,
            "p99": 21.52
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
          "cacheHitRate": 0.035814526917729766,
          "streamCancellation": false,
          "throughput": {
            "p50": 91,
            "p75": 57,
            "p90": 36.2,
            "p95": 26,
            "p99": 11.04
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
          "cacheHitRate": 0.9649568925606617,
          "streamCancellation": true,
          "throughput": {
            "p50": 138,
            "p75": 99,
            "p90": 69,
            "p95": 53,
            "p99": 30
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
          "cacheHitRate": 0.956514990384525,
          "streamCancellation": true,
          "throughput": {
            "p50": 73,
            "p75": 61,
            "p90": 45,
            "p95": 36.25,
            "p99": 20.05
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
          "cacheHitRate": 0.9602689442043649,
          "streamCancellation": true,
          "throughput": {
            "p50": 99,
            "p75": 88,
            "p90": 77,
            "p95": 68,
            "p99": 55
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
          "cacheHitRate": 0.9127024537289862,
          "streamCancellation": false,
          "throughput": {
            "p50": 94,
            "p75": 66,
            "p90": 46,
            "p95": 35,
            "p99": 20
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
      "rank": 7,
      "volume": "3.66T",
      "endpoints": [
        {
          "provider": "Particle AI",
          "tag": "particle-ai/mxfp4/flex",
          "tier": "flex",
          "rates": [
            0.5,
            0.015,
            1.5
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "13bcc6a4-504e-4247-9aa7-3d992d83982f",
          "cacheHitRate": 0.14688699716241027,
          "streamCancellation": true,
          "throughput": {
            "p50": 211.5,
            "p75": 186.25,
            "p90": 150.7,
            "p95": 138.85,
            "p99": 129.37
          }
        },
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
          "cacheHitRate": 0.5732510174289137,
          "streamCancellation": true,
          "throughput": {
            "p50": 40,
            "p75": 23,
            "p90": 13,
            "p95": 9,
            "p99": 4
          }
        },
        {
          "provider": "Io Net",
          "tag": "io-net/fp4",
          "tier": null,
          "rates": [
            0.75,
            0.027,
            2.3
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "a9ce8961-905b-44db-a130-7868924ea273",
          "cacheHitRate": 0.9234263688718719,
          "streamCancellation": true,
          "throughput": {
            "p50": 235,
            "p75": 163,
            "p90": 94.2,
            "p95": 59.8,
            "p99": 39.76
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
          "cacheHitRate": 0.9748766404477849,
          "streamCancellation": false,
          "throughput": {
            "p50": 200,
            "p75": 156,
            "p90": 69.6,
            "p95": 53,
            "p99": 42.6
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
          "cacheHitRate": 0.9779004535430471,
          "streamCancellation": true,
          "throughput": {
            "p50": 182,
            "p75": 134.75,
            "p90": 89,
            "p95": 66,
            "p99": 39.91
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
          "cacheHitRate": 0.9487733242779737,
          "streamCancellation": true,
          "throughput": {
            "p50": 158,
            "p75": 122,
            "p90": 88,
            "p95": 66,
            "p99": 27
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
          "cacheHitRate": 0.9460355972604141,
          "streamCancellation": true,
          "throughput": {
            "p50": 167,
            "p75": 128,
            "p90": 90,
            "p95": 66,
            "p99": 26.22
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
          "cacheHitRate": 0.9585051236836039,
          "streamCancellation": false,
          "throughput": {
            "p50": 127,
            "p75": 91,
            "p90": 59,
            "p95": 43,
            "p99": 28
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
          "cacheHitRate": 0.8946447187064855,
          "streamCancellation": true,
          "throughput": {
            "p50": 199,
            "p75": 146,
            "p90": 101,
            "p95": 76,
            "p99": 44.45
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
          "cacheHitRate": 0.9536117264052648,
          "streamCancellation": true,
          "throughput": {
            "p50": 167,
            "p75": 116,
            "p90": 77,
            "p95": 60,
            "p99": 34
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
          "cacheHitRate": 0.9757074369101795,
          "streamCancellation": true,
          "throughput": {
            "p50": 119.5,
            "p75": 97,
            "p90": 73.7,
            "p95": 61.7,
            "p99": 45.01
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
          "cacheHitRate": 0.9549477676398913,
          "streamCancellation": false,
          "throughput": {
            "p50": 171,
            "p75": 146.5,
            "p90": 113.8,
            "p95": 103.9,
            "p99": 79.88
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
          "cacheHitRate": 0.982978723333888,
          "streamCancellation": true,
          "throughput": {
            "p50": 231,
            "p75": 168.5,
            "p90": 126.8,
            "p95": 112.9,
            "p99": 79.74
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
          "cacheHitRate": 0.8088633457497081,
          "streamCancellation": true,
          "throughput": {
            "p50": 86,
            "p75": 51,
            "p90": 33,
            "p95": 22,
            "p99": 15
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
          "cacheHitRate": 0.9234968591231156,
          "streamCancellation": true,
          "throughput": {
            "p50": 143,
            "p75": 110,
            "p90": 79,
            "p95": 62,
            "p99": 40.18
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
          "cacheHitRate": 0.9326287444834475,
          "streamCancellation": false,
          "throughput": {
            "p50": 175,
            "p75": 79,
            "p90": 39,
            "p95": 27,
            "p99": 14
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
          "cacheHitRate": 0.9396031226443271,
          "streamCancellation": false,
          "throughput": {
            "p50": 160,
            "p75": 72,
            "p90": 32,
            "p95": 24.3,
            "p99": 18.86
          }
        }
      ]
    },
    {
      "id": "nvidia/nemotron-3-ultra-550b-a55b:free",
      "name": "Nemotron 3 Ultra (free)",
      "rank": 8,
      "volume": "3.55T",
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
          "cacheHitRate": 0.8574245547875798,
          "streamCancellation": true,
          "throughput": {
            "p50": 28,
            "p75": 21,
            "p90": 16,
            "p95": 12,
            "p99": 5
          }
        }
      ]
    },
    {
      "id": "z-ai/glm-5.3",
      "name": "GLM 5.3",
      "rank": 9,
      "volume": "2.64T",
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
          "cacheHitRate": 0.824221159132148,
          "streamCancellation": true,
          "throughput": {
            "p50": 87,
            "p75": 68,
            "p90": 54,
            "p95": 46,
            "p99": 22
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
          "cacheHitRate": 0.7321036517113811,
          "streamCancellation": true,
          "throughput": {
            "p50": 60,
            "p75": 50,
            "p90": 41,
            "p95": 37,
            "p99": 30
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
          "cacheHitRate": 0.8138071125719633,
          "streamCancellation": true,
          "throughput": {
            "p50": 95,
            "p75": 75,
            "p90": 60,
            "p95": 51,
            "p99": 21.91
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
          "cacheHitRate": 0.794737057576084,
          "streamCancellation": true,
          "throughput": {
            "p50": 133,
            "p75": 93,
            "p90": 59,
            "p95": 43,
            "p99": 27.84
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
          "cacheHitRate": 0.900138433023076,
          "streamCancellation": true,
          "throughput": {
            "p50": 89,
            "p75": 70,
            "p90": 52,
            "p95": 40,
            "p99": 18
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
          "cacheHitRate": 0.883545804030374,
          "streamCancellation": true,
          "throughput": {
            "p50": 85,
            "p75": 67,
            "p90": 52,
            "p95": 40,
            "p99": 19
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
          "cacheHitRate": 0.8987899831799392,
          "streamCancellation": true,
          "throughput": {
            "p50": 105,
            "p75": 92,
            "p90": 68,
            "p95": 50.8,
            "p99": 28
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
          "cacheHitRate": 0.7402841668576785,
          "streamCancellation": false,
          "throughput": {
            "p50": 68,
            "p75": 53,
            "p90": 38,
            "p95": 29,
            "p99": 20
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
          "cacheHitRate": 0.059193726751784456,
          "streamCancellation": true,
          "throughput": {
            "p50": 70,
            "p75": 50,
            "p90": 34,
            "p95": 26,
            "p99": 11.22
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
          "cacheHitRate": 0.9290963514417523,
          "streamCancellation": false,
          "throughput": {
            "p50": 59,
            "p75": 47,
            "p90": 41,
            "p95": 36,
            "p99": 24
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
          "cacheHitRate": 0.6534425337503831,
          "streamCancellation": true,
          "throughput": {
            "p50": 113,
            "p75": 95,
            "p90": 76,
            "p95": 61,
            "p99": 25.91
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
          "cacheHitRate": 0.8684929224785477,
          "streamCancellation": true,
          "throughput": {
            "p50": 72,
            "p75": 52,
            "p90": 42,
            "p95": 37,
            "p99": 28.21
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
          "cacheHitRate": 0.9704995631216786,
          "streamCancellation": false,
          "throughput": {
            "p50": 138,
            "p75": 105,
            "p90": 82,
            "p95": 68.8,
            "p99": 46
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
          "cacheHitRate": 0.9255439124144055,
          "streamCancellation": true,
          "throughput": {
            "p50": 72,
            "p75": 54,
            "p90": 40,
            "p95": 30,
            "p99": 13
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
          "cacheHitRate": 0.8183634122187736,
          "streamCancellation": true,
          "throughput": {
            "p50": 109,
            "p75": 93,
            "p90": 69,
            "p95": 55,
            "p99": 34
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
          "cacheHitRate": 0.7783090864252793,
          "streamCancellation": false,
          "throughput": {
            "p50": 92,
            "p75": 74,
            "p90": 63,
            "p95": 57,
            "p99": 37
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
          "cacheHitRate": 0.8538748256456713,
          "streamCancellation": false,
          "throughput": {
            "p50": 72,
            "p75": 58.5,
            "p90": 52,
            "p95": 46,
            "p99": 29.72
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
          "cacheHitRate": 0.23779478365563983,
          "streamCancellation": true,
          "throughput": {
            "p50": 90,
            "p75": 63,
            "p90": 42.2,
            "p95": 31,
            "p99": 17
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
          "cacheHitRate": 0.8541412703790849,
          "streamCancellation": true,
          "throughput": {
            "p50": 70,
            "p75": 51,
            "p90": 40,
            "p95": 30.35,
            "p99": 15.67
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
          "cacheHitRate": 0.8900714244919621,
          "streamCancellation": true,
          "throughput": {
            "p50": 101,
            "p75": 79,
            "p90": 67,
            "p95": 61,
            "p99": 49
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
          "cacheHitRate": 0.8272138233044175,
          "streamCancellation": true,
          "throughput": {
            "p50": 52,
            "p75": 41,
            "p90": 33,
            "p95": 27.4,
            "p99": 17.08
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
          "cacheHitRate": 0.7270574927418924,
          "streamCancellation": true,
          "throughput": {
            "p50": 65,
            "p75": 46,
            "p90": 32.4,
            "p95": 24,
            "p99": 12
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
          "cacheHitRate": 0.8771785252347838,
          "streamCancellation": false,
          "throughput": {
            "p50": 115,
            "p75": 79,
            "p90": 50,
            "p95": 34,
            "p99": 17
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
          "cacheHitRate": 0.9545873574820736,
          "streamCancellation": true,
          "throughput": {
            "p50": 178,
            "p75": 124,
            "p90": 59.6,
            "p95": 44.65,
            "p99": 31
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
          "cacheHitRate": 0.49318431256686057,
          "streamCancellation": true,
          "throughput": {
            "p50": 65,
            "p75": 54,
            "p90": 46,
            "p95": 40,
            "p99": 25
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
          "cacheHitRate": 0.868995131324413,
          "streamCancellation": true,
          "throughput": {
            "p50": 82,
            "p75": 69,
            "p90": 62,
            "p95": 56,
            "p99": 35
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
          "cacheHitRate": 0.6293505042464184,
          "streamCancellation": true,
          "throughput": {
            "p50": 51,
            "p75": 47,
            "p90": 40,
            "p95": 31,
            "p99": 14.74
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
          "cacheHitRate": 0.7192163228861292,
          "streamCancellation": false,
          "throughput": {
            "p50": 42,
            "p75": 31,
            "p90": 24,
            "p95": 17,
            "p99": 8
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
          "cacheHitRate": 0.5713988911476432,
          "streamCancellation": true,
          "throughput": {
            "p50": 77,
            "p75": 58,
            "p90": 48,
            "p95": 41,
            "p99": 16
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
          "cacheHitRate": 0.8954081108450976,
          "streamCancellation": true,
          "throughput": {
            "p50": 117,
            "p75": 86,
            "p90": 72,
            "p95": 64,
            "p99": 33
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
          "cacheHitRate": 0.65559794297524,
          "streamCancellation": true,
          "throughput": {
            "p50": 79,
            "p75": 70,
            "p90": 59,
            "p95": 51,
            "p99": 35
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
          "cacheHitRate": 0.06548058969267194,
          "streamCancellation": true,
          "throughput": {
            "p50": 119,
            "p75": 68.5,
            "p90": 46.4,
            "p95": 37.35,
            "p99": 28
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
          "cacheHitRate": 0.03028747324810756,
          "streamCancellation": false,
          "throughput": {
            "p50": 55,
            "p75": 44.25,
            "p90": 37,
            "p95": 33,
            "p99": 20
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
          "cacheHitRate": 0.7809843497953866,
          "streamCancellation": false,
          "throughput": {
            "p50": 106,
            "p75": 87,
            "p90": 72,
            "p95": 58,
            "p99": 28.24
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
          "cacheHitRate": 0.8924336630079581,
          "streamCancellation": true,
          "throughput": {
            "p50": 105,
            "p75": 75,
            "p90": 51,
            "p95": 42,
            "p99": 28.88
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
          "cacheHitRate": 0.5497974112186907,
          "streamCancellation": false,
          "throughput": {
            "p50": 157,
            "p75": 78,
            "p90": 64,
            "p95": 57,
            "p99": 49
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
          "cacheHitRate": 0.8985148785626946,
          "streamCancellation": true,
          "throughput": {
            "p50": 143,
            "p75": 98,
            "p90": 74,
            "p95": 61.7,
            "p99": 43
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
          "cacheHitRate": 0.8361809771886651,
          "streamCancellation": true,
          "throughput": {
            "p50": 67.5,
            "p75": 50.5,
            "p90": 37.9,
            "p95": 30.6,
            "p99": 21.41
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
          "cacheHitRate": 0.7724860082660642,
          "streamCancellation": true,
          "throughput": {
            "p50": 127,
            "p75": 71,
            "p90": 52,
            "p95": 46,
            "p99": 28.8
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
          "cacheHitRate": 0.8631003437028125,
          "streamCancellation": true,
          "throughput": {
            "p50": 71,
            "p75": 52,
            "p90": 43,
            "p95": 40,
            "p99": 31.85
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
          "cacheHitRate": 0.8211659783769133,
          "streamCancellation": true,
          "throughput": {
            "p50": 71,
            "p75": 47,
            "p90": 32,
            "p95": 25,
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
          "cacheHitRate": 0.7654106114948079,
          "streamCancellation": false,
          "throughput": {
            "p50": 103,
            "p75": 72,
            "p90": 47,
            "p95": 32,
            "p99": 12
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
          "cacheHitRate": 0.9418318545236972,
          "streamCancellation": true,
          "throughput": {
            "p50": 121,
            "p75": 85,
            "p90": 72,
            "p95": 63,
            "p99": 47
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
          "cacheHitRate": 0.9782778190672611,
          "streamCancellation": false,
          "throughput": {
            "p50": 96,
            "p75": 54,
            "p90": 28,
            "p95": 20,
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
          "endpointId": "49171932-b2e3-4df4-80f9-53eadd830db9",
          "cacheHitRate": 0.8921230796701489,
          "streamCancellation": false,
          "throughput": {
            "p50": 77,
            "p75": 46,
            "p90": 31.5,
            "p95": 24,
            "p99": 19.4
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
          "cacheHitRate": 0.9837232251328978,
          "streamCancellation": false,
          "throughput": {
            "p50": 107,
            "p75": 61,
            "p90": 52,
            "p95": 44.55,
            "p99": 36.71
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
          "cacheHitRate": 0.9678487312224214,
          "streamCancellation": true,
          "throughput": {
            "p50": 129,
            "p75": 90,
            "p90": 61,
            "p95": 50,
            "p99": 22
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
          "cacheHitRate": 0.9561642036012188,
          "streamCancellation": true,
          "throughput": {
            "p50": 196,
            "p75": 100,
            "p90": 70,
            "p95": 57.8,
            "p99": 37.56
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
          "status": -2,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "a8f798b5-02d2-4271-81cf-d44b073aeab0",
          "cacheHitRate": 0.7717005912650104,
          "streamCancellation": true,
          "throughput": {
            "p50": 138,
            "p75": 89,
            "p90": 50,
            "p95": 32,
            "p99": 10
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
          "cacheHitRate": 0.8425557365538746,
          "streamCancellation": true,
          "throughput": {
            "p50": 177,
            "p75": 152.5,
            "p90": 106,
            "p95": 83,
            "p99": 38.3
          }
        }
      ]
    },
    {
      "id": "z-ai/glm-5.4",
      "name": "GLM 5.4",
      "rank": 10,
      "volume": "2.2T",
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
          "cacheHitRate": 0.8999904022521099,
          "streamCancellation": false,
          "throughput": {
            "p50": 93,
            "p75": 76,
            "p90": 60,
            "p95": 52,
            "p99": 37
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
          "cacheHitRate": 0.9515580123557451,
          "streamCancellation": false,
          "throughput": {
            "p50": 102,
            "p75": 63,
            "p90": 33,
            "p95": 20,
            "p99": 9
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
          "cacheHitRate": 0.9236393172022298,
          "streamCancellation": false,
          "throughput": {
            "p50": 74,
            "p75": 53,
            "p90": 36.2,
            "p95": 30,
            "p99": 12.84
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
          "cacheHitRate": 0.8951455413553403,
          "streamCancellation": false,
          "throughput": {
            "p50": 59,
            "p75": 43,
            "p90": 30,
            "p95": 23,
            "p99": 13.53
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
          "cacheHitRate": 0.9637473305272248,
          "streamCancellation": false,
          "throughput": {
            "p50": 38,
            "p75": 24,
            "p90": 14.6,
            "p95": 12,
            "p99": 7.92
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
          "cacheHitRate": 0.9436895971353685,
          "streamCancellation": false,
          "throughput": {
            "p50": 89,
            "p75": 66,
            "p90": 43,
            "p95": 30,
            "p99": 11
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
          "cacheHitRate": 0.9475393397107393,
          "streamCancellation": false,
          "throughput": {
            "p50": 105,
            "p75": 68,
            "p90": 36,
            "p95": 22,
            "p99": 9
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
          "cacheHitRate": 0.9522958566493073,
          "streamCancellation": true,
          "throughput": {
            "p50": 196,
            "p75": 140,
            "p90": 106,
            "p95": 89,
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
          "endpointId": "1cf6e159-9c68-461d-9268-94f8e952eb83",
          "cacheHitRate": 0.943942031350199,
          "streamCancellation": true,
          "throughput": {
            "p50": 89,
            "p75": 71,
            "p90": 49,
            "p95": 35,
            "p99": 21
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
          "cacheHitRate": 0.9149663572580412,
          "streamCancellation": true,
          "throughput": {
            "p50": 82,
            "p75": 65,
            "p90": 47,
            "p95": 36,
            "p99": 19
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
          "cacheHitRate": 0.9619222548105845,
          "streamCancellation": true,
          "throughput": {
            "p50": 85,
            "p75": 55,
            "p90": 28,
            "p95": 18,
            "p99": 6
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
          "cacheHitRate": 0.9357580999037136,
          "streamCancellation": true,
          "throughput": {
            "p50": 73,
            "p75": 55,
            "p90": 40,
            "p95": 35,
            "p99": 22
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
          "cacheHitRate": 0.9434704796964813,
          "streamCancellation": false,
          "throughput": {
            "p50": 69,
            "p75": 52,
            "p90": 36,
            "p95": 28,
            "p99": 14.57
          },
          "write": 1.925
        }
      ]
    },
    {
      "id": "nvidia/nemotron-3.5-super-vl:free",
      "name": "Nemotron 3.5 Super VL (free)",
      "rank": 11,
      "volume": "2.15T",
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
          "cacheHitRate": 0.8530097054346177,
          "streamCancellation": true,
          "throughput": {
            "p50": 93,
            "p75": 69,
            "p90": 44,
            "p95": 31,
            "p99": 12
          }
        }
      ]
    },
    {
      "id": "deepseek/deepseek-v4-flash-0731",
      "name": "DeepSeek V4 Flash 0731",
      "rank": 12,
      "volume": "2.11T",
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
          "cacheHitRate": 0.48803113494284756,
          "streamCancellation": true,
          "throughput": {
            "p50": 58,
            "p75": 44,
            "p90": 29,
            "p95": 15,
            "p99": 8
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
          "cacheHitRate": 0.6030775240921339,
          "streamCancellation": true,
          "throughput": {
            "p50": 168,
            "p75": 72.75,
            "p90": 30,
            "p95": 12,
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
          "cacheHitRate": 0.6333253247760432,
          "streamCancellation": true,
          "throughput": {
            "p50": 117,
            "p75": 75,
            "p90": 56,
            "p95": 45,
            "p99": 24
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
          "cacheHitRate": 0.6621041873630622,
          "streamCancellation": true,
          "throughput": {
            "p50": 137,
            "p75": 104,
            "p90": 76,
            "p95": 57,
            "p99": 23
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
          "cacheHitRate": 0.5456109864331332,
          "streamCancellation": false,
          "throughput": {
            "p50": 57,
            "p75": 44,
            "p90": 29,
            "p95": 26,
            "p99": 16.8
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
          "cacheHitRate": 0.5510492726478933,
          "streamCancellation": true,
          "throughput": {
            "p50": 78,
            "p75": 61,
            "p90": 46,
            "p95": 35,
            "p99": 18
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
          "cacheHitRate": 0.7535402677201086,
          "streamCancellation": true,
          "throughput": {
            "p50": 133,
            "p75": 90,
            "p90": 60,
            "p95": 47,
            "p99": 28.91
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
          "cacheHitRate": 0.791188517392356,
          "streamCancellation": true,
          "throughput": {
            "p50": 164,
            "p75": 125,
            "p90": 98.7,
            "p95": 84,
            "p99": 52.87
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
          "cacheHitRate": 0.4323041927795597,
          "streamCancellation": true,
          "throughput": {
            "p50": 146,
            "p75": 79,
            "p90": 47,
            "p95": 35,
            "p99": 20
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
          "cacheHitRate": 0.4491491136891579,
          "streamCancellation": true,
          "throughput": {
            "p50": 109,
            "p75": 56,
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
            0.13,
            0.028,
            0.26
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "f45eb809-95d6-4a0b-8b13-7f56a7b86375",
          "cacheHitRate": 0.7755377159756636,
          "streamCancellation": true,
          "throughput": {
            "p50": 165,
            "p75": 109,
            "p90": 71,
            "p95": 53,
            "p99": 30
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
          "cacheHitRate": 0.6311458218497742,
          "streamCancellation": true,
          "throughput": {
            "p50": 134,
            "p75": 106,
            "p90": 83,
            "p95": 72,
            "p99": 47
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
          "cacheHitRate": 0.8673173304087154,
          "streamCancellation": true,
          "throughput": {
            "p50": 77,
            "p75": 57,
            "p90": 38,
            "p95": 30,
            "p99": 18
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
          "cacheHitRate": 0.7347032326141845,
          "streamCancellation": true,
          "throughput": {
            "p50": 190,
            "p75": 140,
            "p90": 105,
            "p95": 85,
            "p99": 54.91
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
          "cacheHitRate": 0.5268085906987012,
          "streamCancellation": true,
          "throughput": {
            "p50": 48,
            "p75": 30,
            "p90": 21,
            "p95": 16,
            "p99": 8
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
          "cacheHitRate": 0.6299160994327092,
          "streamCancellation": true,
          "throughput": {
            "p50": 34,
            "p75": 25,
            "p90": 19,
            "p95": 17,
            "p99": 15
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
          "cacheHitRate": 0.49906358144426005,
          "streamCancellation": true,
          "throughput": {
            "p50": 48,
            "p75": 33,
            "p90": 20,
            "p95": 14,
            "p99": 9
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
          "cacheHitRate": 0.7988477937412071,
          "streamCancellation": false,
          "throughput": {
            "p50": 22,
            "p75": 19,
            "p90": 15,
            "p95": 13,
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
          "cacheHitRate": 0.9481629217037585,
          "streamCancellation": false,
          "throughput": {
            "p50": 104,
            "p75": 49.5,
            "p90": 31,
            "p95": 22,
            "p99": 17.3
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
          "cacheHitRate": 0.7299434462628093,
          "streamCancellation": false,
          "throughput": {
            "p50": 105,
            "p75": 65,
            "p90": 44,
            "p95": 38,
            "p99": 27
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
      "id": "deepseek/deepseek-v4.1-flash-1214",
      "name": "DeepSeek V4.1 Flash 1214",
      "rank": 13,
      "volume": "2.06T",
      "endpoints": [
        {
          "provider": "Relace",
          "tag": "relace/prime",
          "tier": "priority",
          "rates": [
            0.017,
            0.017,
            0.5
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "bc3ed409-f3e8-4375-b992-5514e13ac661",
          "cacheHitRate": 0.939433031826628,
          "streamCancellation": true,
          "throughput": {
            "p50": 205,
            "p75": 159,
            "p90": 116,
            "p95": 91,
            "p99": 55
          }
        },
        {
          "provider": "Inferact vLLM",
          "tag": "inferact-vllm",
          "tier": null,
          "rates": [
            0.018,
            0.004,
            0.45
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "bb3b49f0-f0dd-434d-a7f1-32fea2d44a3a",
          "cacheHitRate": 0,
          "streamCancellation": false,
          "throughput": {
            "p50": 235,
            "p75": 154,
            "p90": 125,
            "p95": 105,
            "p99": 71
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
          "cacheHitRate": 0.9181247842010426,
          "streamCancellation": true,
          "throughput": {
            "p50": 218,
            "p75": 149,
            "p90": 94,
            "p95": 63,
            "p99": 29
          }
        },
        {
          "provider": "InferenceNet",
          "tag": "inference-net/fp8/us",
          "tier": null,
          "rates": [
            0.088,
            0.009,
            0.698
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "1113c015-024c-494b-b9ae-1a0733e93edc",
          "cacheHitRate": 0.9733189221518952,
          "streamCancellation": true,
          "throughput": {
            "p50": 129,
            "p75": 108,
            "p90": 88,
            "p95": 76,
            "p99": 54
          }
        },
        {
          "provider": "InferenceNet",
          "tag": "inference-net/fp8",
          "tier": null,
          "rates": [
            0.088,
            0.009,
            0.698
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "d033dd49-d7a4-4bba-abb7-ba47cc77da18",
          "cacheHitRate": 0.9663576819710685,
          "streamCancellation": true,
          "throughput": {
            "p50": 125,
            "p75": 101,
            "p90": 75,
            "p95": 61,
            "p99": 31.91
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
          "cacheHitRate": 0.9458389716728786,
          "streamCancellation": true,
          "throughput": {
            "p50": 127,
            "p75": 102,
            "p90": 76,
            "p95": 61,
            "p99": 36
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
          "cacheHitRate": 0.9303097603003422,
          "streamCancellation": true,
          "throughput": {
            "p50": 143,
            "p75": 122,
            "p90": 95,
            "p95": 76,
            "p99": 39
          }
        },
        {
          "provider": "Relace",
          "tag": "relace/fp4",
          "tier": null,
          "rates": [
            0.1,
            0.002,
            0.4
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "282d505c-339b-4cb7-a395-b69903911f82",
          "cacheHitRate": 0.9488471141727138,
          "streamCancellation": true,
          "throughput": {
            "p50": 204,
            "p75": 152,
            "p90": 106,
            "p95": 82,
            "p99": 46.91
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
          "cacheHitRate": 0.9630892874992018,
          "streamCancellation": true,
          "throughput": {
            "p50": 131,
            "p75": 95,
            "p90": 60,
            "p95": 44,
            "p99": 23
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
          "cacheHitRate": 0.910885733857061,
          "streamCancellation": true,
          "throughput": {
            "p50": 97,
            "p75": 74,
            "p90": 50,
            "p95": 35,
            "p99": 13
          }
        },
        {
          "provider": "Featherless",
          "tag": "featherless/fp8",
          "tier": null,
          "rates": [
            0.1,
            0.004,
            0.6
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "cb59c060-29e4-479a-8b55-a06dceeb64f2",
          "cacheHitRate": 0.9012645358771247,
          "streamCancellation": true,
          "throughput": {
            "p50": 163,
            "p75": 96,
            "p90": 59,
            "p95": 42.25,
            "p99": 20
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
          "cacheHitRate": 0.9408719931537765,
          "streamCancellation": true,
          "throughput": {
            "p50": 247,
            "p75": 149,
            "p90": 80,
            "p95": 52,
            "p99": 25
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
          "cacheHitRate": 0.9492904575899604,
          "streamCancellation": false,
          "throughput": {
            "p50": 96,
            "p75": 70,
            "p90": 47,
            "p95": 36,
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
          "cacheHitRate": 0.7809821705198987,
          "streamCancellation": true,
          "throughput": {
            "p50": 54,
            "p75": 28,
            "p90": 20,
            "p95": 14,
            "p99": 7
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
          "cacheHitRate": 0.9555188477983393,
          "streamCancellation": true,
          "throughput": {
            "p50": 128,
            "p75": 97,
            "p90": 67,
            "p95": 51,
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
          "endpointId": "921b04bd-57d8-4ea5-a4f4-ebce959b19b8",
          "cacheHitRate": 0.9520908195760136,
          "streamCancellation": true,
          "throughput": {
            "p50": 206,
            "p75": 163,
            "p90": 119,
            "p95": 95,
            "p99": 58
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
          "cacheHitRate": 0.93220407562615,
          "streamCancellation": true,
          "throughput": {
            "p50": 55,
            "p75": 39,
            "p90": 30,
            "p95": 25,
            "p99": 16.32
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
          "endpointId": "e7ede340-9e3d-4cc4-a34f-ef157733eb04",
          "cacheHitRate": 0.9535210519204936,
          "streamCancellation": true,
          "throughput": {
            "p50": 163,
            "p75": 111,
            "p90": 78,
            "p95": 64,
            "p99": 43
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
        }
      ]
    },
    {
      "id": "qwen/qwen4-35b-a3b",
      "name": "Qwen4 35B A3B",
      "rank": 14,
      "volume": "1.81T",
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
          "cacheHitRate": 0.28047813394710525,
          "streamCancellation": false,
          "throughput": {
            "p50": 99,
            "p75": 68,
            "p90": 41,
            "p95": 29,
            "p99": 10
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
          "cacheHitRate": 0.44594683635487475,
          "streamCancellation": true,
          "throughput": {
            "p50": 70,
            "p75": 42,
            "p90": 24,
            "p95": 17,
            "p99": 7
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
          "cacheHitRate": 0.8328940125252842,
          "streamCancellation": false,
          "throughput": {
            "p50": 224,
            "p75": 171,
            "p90": 134,
            "p95": 113,
            "p99": 72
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
            "p50": 201,
            "p75": 143,
            "p90": 96,
            "p95": 75,
            "p99": 42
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
          "cacheHitRate": 0.4371121824755123,
          "streamCancellation": true,
          "throughput": {
            "p50": 117,
            "p75": 88,
            "p90": 65,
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
            0.35
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "10e68a09-d2a8-4d72-9d3e-88bff7643c08",
          "cacheHitRate": 0.8225502461326099,
          "streamCancellation": true,
          "throughput": {
            "p50": 219,
            "p75": 171,
            "p90": 135,
            "p95": 112,
            "p99": 65.82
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
          "cacheHitRate": 0.8023875341534079,
          "streamCancellation": true,
          "throughput": {
            "p50": 191,
            "p75": 140,
            "p90": 102,
            "p95": 83,
            "p99": 53.91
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
          "cacheHitRate": 0.8781799465770688,
          "streamCancellation": true,
          "throughput": {
            "p50": 125,
            "p75": 96,
            "p90": 72,
            "p95": 58,
            "p99": 27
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
          "cacheHitRate": 0.8426151555742707,
          "streamCancellation": true,
          "throughput": {
            "p50": 85,
            "p75": 66,
            "p90": 51,
            "p95": 43,
            "p99": 29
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
          "cacheHitRate": 0.8546566054708685,
          "streamCancellation": false,
          "throughput": {
            "p50": 254,
            "p75": 184,
            "p90": 132,
            "p95": 105,
            "p99": 49.91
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
          "cacheHitRate": 0.9673435395022685,
          "streamCancellation": true,
          "throughput": {
            "p50": 71,
            "p75": 46,
            "p90": 24,
            "p95": 15,
            "p99": 7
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
          "cacheHitRate": 0.5744089610528537,
          "streamCancellation": true,
          "throughput": {
            "p50": 62,
            "p75": 45,
            "p90": 26,
            "p95": 18,
            "p99": 9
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
          "cacheHitRate": 0.893703752218116,
          "streamCancellation": false,
          "throughput": {
            "p50": 81,
            "p75": 62,
            "p90": 47,
            "p95": 36,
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
          "cacheHitRate": 0.858145366878965,
          "streamCancellation": false,
          "throughput": {
            "p50": 215,
            "p75": 164.25,
            "p90": 118.9,
            "p95": 83.45,
            "p99": 32.98
          }
        }
      ]
    },
    {
      "id": "deepseek/deepseek-v4-flash",
      "name": "DeepSeek V4 Flash 0423",
      "rank": 15,
      "volume": "1.66T",
      "endpoints": [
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
          "cacheHitRate": 0.6675224821585617,
          "streamCancellation": true,
          "throughput": {
            "p50": 102,
            "p75": 77,
            "p90": 57,
            "p95": 46,
            "p99": 27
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
          "cacheHitRate": 0.8361797990126938,
          "streamCancellation": true,
          "throughput": {
            "p50": 102,
            "p75": 80,
            "p90": 64,
            "p95": 55,
            "p99": 39
          }
        },
        {
          "provider": "StreamLake",
          "tag": "streamlake/fp8",
          "tier": null,
          "rates": [
            0.0826,
            0.01652,
            0.1652
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "13515b01-fed6-4afb-a382-ca3b4d7d7b8b",
          "cacheHitRate": 0.6328507878621119,
          "streamCancellation": true,
          "throughput": {
            "p50": 103,
            "p75": 70,
            "p90": 49,
            "p95": 39,
            "p99": 28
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
          "cacheHitRate": 0.5974360105173914,
          "streamCancellation": true,
          "throughput": {
            "p50": 155,
            "p75": 118,
            "p90": 92,
            "p95": 77,
            "p99": 52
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
          "cacheHitRate": 0.7222739486702775,
          "streamCancellation": false,
          "throughput": {
            "p50": 102,
            "p75": 68,
            "p90": 52,
            "p95": 46,
            "p99": 33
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
          "cacheHitRate": 0.7000254749547656,
          "streamCancellation": true,
          "throughput": {
            "p50": 147,
            "p75": 109,
            "p90": 83,
            "p95": 68,
            "p99": 46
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
          "cacheHitRate": 0,
          "streamCancellation": true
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
          "cacheHitRate": 0.2947511561169229,
          "streamCancellation": true,
          "throughput": {
            "p50": 24,
            "p75": 18,
            "p90": 13,
            "p95": 10,
            "p99": 7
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
          "cacheHitRate": 0.3612616023429772,
          "streamCancellation": true,
          "throughput": {
            "p50": 91,
            "p75": 65,
            "p90": 46,
            "p95": 38,
            "p99": 16
          }
        }
      ]
    },
    {
      "id": "xiaomi/mimo-v2.6-flash",
      "name": "MiMo-V2.6-Flash",
      "rank": 16,
      "volume": "1.33T",
      "endpoints": [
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
          "cacheHitRate": 0.9200508715387733,
          "streamCancellation": true,
          "throughput": {
            "p50": 45,
            "p75": 30,
            "p90": 19,
            "p95": 15,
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
          "cacheHitRate": 0.8227288468052292,
          "streamCancellation": true,
          "throughput": {
            "p50": 56,
            "p75": 37,
            "p90": 21,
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
          "cacheHitRate": 0.9240584429134685,
          "streamCancellation": false,
          "throughput": {
            "p50": 36,
            "p75": 26,
            "p90": 19,
            "p95": 15,
            "p99": 9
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
          "cacheHitRate": 0.6055303160707552,
          "streamCancellation": true,
          "throughput": {
            "p50": 296,
            "p75": 125,
            "p90": 76.2,
            "p95": 61.8,
            "p99": 43.6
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
          "cacheHitRate": 0.6870039145939977,
          "streamCancellation": true,
          "throughput": {
            "p50": 248,
            "p75": 165,
            "p90": 88,
            "p95": 46,
            "p99": 17
          }
        }
      ]
    },
    {
      "id": "tencent/hy4",
      "name": "Hy4",
      "rank": 17,
      "volume": "1.3T",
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
          "cacheHitRate": 0.9692319032895519,
          "streamCancellation": false,
          "throughput": {
            "p50": 39,
            "p75": 24,
            "p90": 15,
            "p95": 12,
            "p99": 7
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
          "cacheHitRate": 0.9348037416981866,
          "streamCancellation": true,
          "throughput": {
            "p50": 59,
            "p75": 44,
            "p90": 26,
            "p95": 16,
            "p99": 8.97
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
          "cacheHitRate": 0.9228506404529941,
          "streamCancellation": true,
          "throughput": {
            "p50": 116,
            "p75": 89,
            "p90": 60,
            "p95": 44,
            "p99": 24.21
          }
        }
      ]
    },
    {
      "id": "thinkingmachines/inkling-2-small",
      "name": "Inkling 2 Small",
      "rank": 18,
      "volume": "1.23T",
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
          "cacheHitRate": 0.9870265598487815,
          "streamCancellation": false,
          "throughput": {
            "p50": 92,
            "p75": 61,
            "p90": 41,
            "p95": 34,
            "p99": 24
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
          "cacheHitRate": 0.9688624953061489,
          "streamCancellation": false,
          "throughput": {
            "p50": 122,
            "p75": 82,
            "p90": 48,
            "p95": 33,
            "p99": 20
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
          "cacheHitRate": 0.9068963378828937,
          "streamCancellation": true,
          "throughput": {
            "p50": 146,
            "p75": 100,
            "p90": 74,
            "p95": 60,
            "p99": 38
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
          "cacheHitRate": 0.938907578152658,
          "streamCancellation": true,
          "throughput": {
            "p50": 143,
            "p75": 84,
            "p90": 58,
            "p95": 48,
            "p99": 35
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
          "cacheHitRate": 0.9574610323686313,
          "streamCancellation": true,
          "throughput": {
            "p50": 147,
            "p75": 99,
            "p90": 62,
            "p95": 40,
            "p99": 20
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
          "cacheHitRate": 0.8943501647751021,
          "streamCancellation": true,
          "throughput": {
            "p50": 107,
            "p75": 81,
            "p90": 56,
            "p95": 41,
            "p99": 16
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
          "cacheHitRate": 0.9634366142754365,
          "streamCancellation": true,
          "throughput": {
            "p50": 85,
            "p75": 61,
            "p90": 46,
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
          "endpointId": "20d97dcb-e388-4982-898f-6093d42edc1b",
          "cacheHitRate": 0.9819175535341306,
          "streamCancellation": false,
          "throughput": {
            "p50": 134,
            "p75": 102,
            "p90": 69,
            "p95": 53,
            "p99": 33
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
          "cacheHitRate": 0.9675607889385643,
          "streamCancellation": true,
          "throughput": {
            "p50": 79,
            "p75": 67,
            "p90": 59,
            "p95": 53,
            "p99": 40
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
          "cacheHitRate": 0.9007243024263937,
          "streamCancellation": false,
          "throughput": {
            "p50": 72,
            "p75": 41,
            "p90": 28,
            "p95": 18,
            "p99": 8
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
          "cacheHitRate": 0.39680372598892427,
          "streamCancellation": true,
          "throughput": {
            "p50": 135,
            "p75": 66,
            "p90": 35,
            "p95": 22,
            "p99": 8
          }
        }
      ]
    },
    {
      "id": "xiaomi/mimo-v2.6-pro",
      "name": "MiMo-V2.6-Pro",
      "rank": 19,
      "volume": "832B",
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
          "cacheHitRate": 0.5897912254161088,
          "streamCancellation": true,
          "throughput": {
            "p50": 34,
            "p75": 24,
            "p90": 18,
            "p95": 14,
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
          "cacheHitRate": 0.899921433853582,
          "streamCancellation": false,
          "throughput": {
            "p50": 36,
            "p75": 28,
            "p90": 22,
            "p95": 18,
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
          "cacheHitRate": 0.8014365291952381,
          "streamCancellation": false,
          "throughput": {
            "p50": 107,
            "p75": 70,
            "p90": 37,
            "p95": 24,
            "p99": 11
          }
        }
      ]
    },
    {
      "id": "qwen/qwen3.8-27b",
      "name": "Qwen3.8 27B",
      "rank": 20,
      "volume": "705B",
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
          "cacheHitRate": 0.372189829055905,
          "streamCancellation": false,
          "throughput": {
            "p50": 46,
            "p75": 36,
            "p90": 28,
            "p95": 25,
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
          "endpointId": "c3111adb-ce3c-4a9b-9055-f66c1d7b9423",
          "cacheHitRate": 0.5051120585267906,
          "streamCancellation": true,
          "throughput": {
            "p50": 116,
            "p75": 57,
            "p90": 31,
            "p95": 21,
            "p99": 8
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
          "cacheHitRate": 0.5509106105527085,
          "streamCancellation": true,
          "throughput": {
            "p50": 196,
            "p75": 149,
            "p90": 102,
            "p95": 80,
            "p99": 49.91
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
          "cacheHitRate": 0.7537768899679411,
          "streamCancellation": true,
          "throughput": {
            "p50": 40,
            "p75": 31,
            "p90": 24,
            "p95": 19,
            "p99": 6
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
          "cacheHitRate": 0.7165722240901681,
          "streamCancellation": false,
          "throughput": {
            "p50": 178,
            "p75": 101,
            "p90": 63,
            "p95": 41,
            "p99": 16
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
          "cacheHitRate": 0.6204917118374831,
          "streamCancellation": true,
          "throughput": {
            "p50": 227,
            "p75": 153,
            "p90": 85,
            "p95": 59,
            "p99": 27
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
          "cacheHitRate": 0.8238912693879429,
          "streamCancellation": false,
          "throughput": {
            "p50": 109,
            "p75": 76,
            "p90": 60,
            "p95": 52,
            "p99": 40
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
          "cacheHitRate": 0.08421112518165416,
          "streamCancellation": false,
          "throughput": {
            "p50": 110,
            "p75": 83,
            "p90": 65,
            "p95": 46,
            "p99": 31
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
          "cacheHitRate": 0.7019707988277015,
          "streamCancellation": false,
          "throughput": {
            "p50": 126,
            "p75": 96,
            "p90": 64,
            "p95": 48,
            "p99": 26.34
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
          "cacheHitRate": 0.6206298094195194,
          "streamCancellation": true,
          "throughput": {
            "p50": 55,
            "p75": 46,
            "p90": 39,
            "p95": 35,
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
          "endpointId": "7be5e9de-8a58-47e8-ae55-9aae2c3de86a",
          "cacheHitRate": 0.09020928554245851,
          "streamCancellation": true,
          "throughput": {
            "p50": 54,
            "p75": 47.5,
            "p90": 39,
            "p95": 27.4,
            "p99": 19.08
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
          "cacheHitRate": 0.7710615176350369,
          "streamCancellation": true,
          "throughput": {
            "p50": 150,
            "p75": 131,
            "p90": 111,
            "p95": 93,
            "p99": 64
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
          "cacheHitRate": 0.5326877789014858,
          "streamCancellation": true,
          "throughput": {
            "p50": 160,
            "p75": 123,
            "p90": 84,
            "p95": 66,
            "p99": 38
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
          "cacheHitRate": 0.20262763176785284,
          "streamCancellation": true,
          "throughput": {
            "p50": 30,
            "p75": 24,
            "p90": 18,
            "p95": 15,
            "p99": 10.79
          }
        },
        {
          "provider": "PrimeIntellect",
          "tag": "primeintellect/fp8",
          "tier": null,
          "rates": [
            0.234,
            0.049,
            2.145
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "a5d87341-6ae9-4c73-94c3-447f3c3b6373",
          "cacheHitRate": 0.11038317831532621,
          "streamCancellation": false,
          "throughput": {
            "p50": 151,
            "p75": 121,
            "p90": 90.7,
            "p95": 74,
            "p99": 47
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
          "cacheHitRate": 0.7974193142213025,
          "streamCancellation": true,
          "throughput": {
            "p50": 47.5,
            "p75": 38.25,
            "p90": 31,
            "p95": 26,
            "p99": 20.06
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
          "cacheHitRate": 0.8897661492036008,
          "streamCancellation": true,
          "throughput": {
            "p50": 71,
            "p75": 55,
            "p90": 45,
            "p95": 41,
            "p99": 37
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
            "p75": 15,
            "p90": 10,
            "p95": 6,
            "p99": 3.33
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
          "cacheHitRate": 0.8053479669331192,
          "streamCancellation": false,
          "throughput": {
            "p50": 54,
            "p75": 42,
            "p90": 31,
            "p95": 25,
            "p99": 14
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
          "cacheHitRate": 0.7625250119625463,
          "streamCancellation": false,
          "throughput": {
            "p50": 189,
            "p75": 124.75,
            "p90": 76,
            "p95": 58.15,
            "p99": 40.03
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
          "cacheHitRate": 0.13829984122821504,
          "streamCancellation": false,
          "throughput": {
            "p50": 174,
            "p75": 139,
            "p90": 88.8,
            "p95": 67.2,
            "p99": 27.16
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
            "p50": 35,
            "p75": 28,
            "p90": 13.6,
            "p95": 6.8,
            "p99": 2.76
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
          "cacheHitRate": 0.6697107556533741,
          "streamCancellation": true,
          "throughput": {
            "p50": 391,
            "p75": 244,
            "p90": 172.6,
            "p95": 144,
            "p99": 104.52
          }
        }
      ]
    },
    {
      "id": "qwen/qwen3.8-flash",
      "name": "Qwen3.8 Flash",
      "rank": 21,
      "volume": "644B",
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
          "cacheHitRate": 0.6139706005695835,
          "streamCancellation": false,
          "throughput": {
            "p50": 44,
            "p75": 32,
            "p90": 24,
            "p95": 20,
            "p99": 12
          },
          "write": 0.2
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
          "cacheHitRate": 0.7796154070137352,
          "streamCancellation": false,
          "throughput": {
            "p50": 73,
            "p75": 51,
            "p90": 33,
            "p95": 25,
            "p99": 16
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
          "cacheHitRate": 0.26792337624665674,
          "streamCancellation": true,
          "throughput": {
            "p50": 35,
            "p75": 32,
            "p90": 29,
            "p95": 18.9,
            "p99": 11.58
          }
        }
      ]
    },
    {
      "id": "google/gemma-4-31b-it",
      "name": "Gemma 4 31B",
      "rank": 22,
      "volume": "642B",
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
          "cacheHitRate": 0.30061475593010695,
          "streamCancellation": true,
          "throughput": {
            "p50": 36,
            "p75": 23,
            "p90": 15,
            "p95": 12,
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
          "cacheHitRate": 0,
          "streamCancellation": true,
          "throughput": {
            "p50": 48,
            "p75": 40,
            "p90": 16,
            "p95": 8,
            "p99": 5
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
          "cacheHitRate": 0.25074351797345296,
          "streamCancellation": false,
          "throughput": {
            "p50": 181,
            "p75": 130,
            "p90": 75,
            "p95": 50,
            "p99": 22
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
          "cacheHitRate": 0.7115760943517463,
          "streamCancellation": true,
          "throughput": {
            "p50": 90,
            "p75": 73,
            "p90": 59,
            "p95": 51,
            "p99": 36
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
          "cacheHitRate": 0.2727311855173061,
          "streamCancellation": true,
          "throughput": {
            "p50": 125,
            "p75": 86,
            "p90": 59.1,
            "p95": 44,
            "p99": 19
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
          "cacheHitRate": 0.3180815023050132,
          "streamCancellation": false,
          "throughput": {
            "p50": 95,
            "p75": 70,
            "p90": 56,
            "p95": 49,
            "p99": 35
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
          "cacheHitRate": 0.4041962347234831,
          "streamCancellation": true,
          "throughput": {
            "p50": 139,
            "p75": 108,
            "p90": 83,
            "p95": 65.55,
            "p99": 32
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
          "cacheHitRate": 0.42920136888170274,
          "streamCancellation": true,
          "throughput": {
            "p50": 51,
            "p75": 41,
            "p90": 33,
            "p95": 29,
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
          "cacheHitRate": 0.05065528010428739,
          "streamCancellation": false,
          "throughput": {
            "p50": 111,
            "p75": 86,
            "p90": 66,
            "p95": 54,
            "p99": 27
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
          "cacheHitRate": 0.8613639488671857,
          "streamCancellation": true,
          "throughput": {
            "p50": 109,
            "p75": 68,
            "p90": 48.6,
            "p95": 31.8,
            "p99": 13.76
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
          "cacheHitRate": 0.1281261511453767,
          "streamCancellation": true,
          "throughput": {
            "p50": 109,
            "p75": 81,
            "p90": 55,
            "p95": 43,
            "p99": 23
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
          "cacheHitRate": 0.4508050221757193,
          "streamCancellation": true,
          "throughput": {
            "p50": 38.5,
            "p75": 28,
            "p90": 22,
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
          "endpointId": "424ae6be-ab06-4823-826f-a8c89a59f598",
          "cacheHitRate": 0,
          "streamCancellation": true,
          "throughput": {
            "p50": 67,
            "p75": 47,
            "p90": 31,
            "p95": 26,
            "p99": 13.21
          }
        },
        {
          "provider": "Inferact vLLM",
          "tag": "inferact-vllm/openrouter",
          "tier": null,
          "rates": [
            0.16,
            0.08,
            0.45
          ],
          "status": 0,
          "quantization": "nvfp4",
          "privacy": "private",
          "endpointId": "fdfd3588-eceb-4498-ba3d-cc25d18b8e88",
          "cacheHitRate": 0.314008987360866,
          "streamCancellation": false,
          "throughput": {
            "p50": 132,
            "p75": 83,
            "p90": 51,
            "p95": 38,
            "p99": 18
          }
        },
        {
          "provider": "Inferact vLLM",
          "tag": "inferact-vllm/nvfp4",
          "tier": null,
          "rates": [
            0.16,
            0.08,
            0.45
          ],
          "status": 0,
          "quantization": "nvfp4",
          "privacy": "private",
          "endpointId": "3c3aede2-98ca-44d7-bd33-bf64a1d63a70",
          "cacheHitRate": 0.34252470800070495,
          "streamCancellation": false,
          "throughput": {
            "p50": 132,
            "p75": 84,
            "p90": 52.3,
            "p95": 36,
            "p99": 18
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
          "cacheHitRate": 0.31680456578526844,
          "streamCancellation": true,
          "throughput": {
            "p50": 52,
            "p75": 49,
            "p90": 45,
            "p95": 43,
            "p99": 30.76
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
          "cacheHitRate": 0.3796730575532729,
          "streamCancellation": false,
          "throughput": {
            "p50": 91,
            "p75": 74,
            "p90": 60,
            "p95": 51,
            "p99": 30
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
            "p50": 51,
            "p75": 34,
            "p90": 24,
            "p95": 20,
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
            "p50": 61,
            "p75": 42,
            "p90": 28,
            "p95": 22,
            "p99": 13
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
          "cacheHitRate": 0.33849866029932335,
          "streamCancellation": true,
          "throughput": {
            "p50": 175,
            "p75": 115,
            "p90": 76.4,
            "p95": 60,
            "p99": 42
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
            "p50": 84,
            "p75": 42,
            "p90": 24,
            "p95": 18,
            "p99": 10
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
          "cacheHitRate": 0.09825504115551133,
          "streamCancellation": false,
          "throughput": {
            "p50": 48,
            "p75": 41,
            "p90": 35,
            "p95": 30,
            "p99": 15
          }
        }
      ]
    },
    {
      "id": "deepseek/deepseek-v4-pro-0813",
      "name": "DeepSeek V4 Pro 0813",
      "rank": 23,
      "volume": "639B",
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
          "cacheHitRate": 0.4169164742149885,
          "streamCancellation": true,
          "throughput": {
            "p50": 28,
            "p75": 24,
            "p90": 21,
            "p95": 20,
            "p99": 16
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
          "cacheHitRate": 0.6847808278181259,
          "streamCancellation": true,
          "throughput": {
            "p50": 56,
            "p75": 43,
            "p90": 30,
            "p95": 23,
            "p99": 10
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
          "cacheHitRate": 0.6276770474221653,
          "streamCancellation": true,
          "throughput": {
            "p50": 72,
            "p75": 66,
            "p90": 60,
            "p95": 55,
            "p99": 40.68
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
          "cacheHitRate": 0.8356833160846027,
          "streamCancellation": true,
          "throughput": {
            "p50": 85,
            "p75": 64,
            "p90": 46,
            "p95": 36,
            "p99": 16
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
          "status": -5,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "ad29d296-177b-42da-8d62-dd507d9ec1be",
          "streamCancellation": true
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
          "cacheHitRate": 0.9156864389006295,
          "streamCancellation": true,
          "throughput": {
            "p50": 61,
            "p75": 51,
            "p90": 44,
            "p95": 39.4,
            "p99": 34.12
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
          "cacheHitRate": 0.8016292677096161,
          "streamCancellation": false,
          "throughput": {
            "p50": 44,
            "p75": 35,
            "p90": 28,
            "p95": 24,
            "p99": 11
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
          "cacheHitRate": 0.6322050873296853,
          "streamCancellation": false,
          "throughput": {
            "p50": 19,
            "p75": 17,
            "p90": 15,
            "p95": 14,
            "p99": 10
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
          "cacheHitRate": 0.7955711206697806,
          "streamCancellation": true,
          "throughput": {
            "p50": 61,
            "p75": 40.5,
            "p90": 29,
            "p95": 25,
            "p99": 17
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
          "cacheHitRate": 0.3950459049375793,
          "streamCancellation": true,
          "throughput": {
            "p50": 78,
            "p75": 49,
            "p90": 32,
            "p95": 22,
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
          "cacheHitRate": 0.07115624880181792,
          "streamCancellation": true,
          "throughput": {
            "p50": 29,
            "p75": 22,
            "p90": 14,
            "p95": 9,
            "p99": 6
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
          "cacheHitRate": 0.03462223916935415,
          "streamCancellation": false,
          "throughput": {
            "p50": 36,
            "p75": 32,
            "p90": 29,
            "p95": 27,
            "p99": 24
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
          "cacheHitRate": 0.7147878780795409,
          "streamCancellation": false,
          "throughput": {
            "p50": 44,
            "p75": 34,
            "p90": 24,
            "p95": 18,
            "p99": 8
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
          "cacheHitRate": 0.6761301827344979,
          "streamCancellation": true,
          "throughput": {
            "p50": 52,
            "p75": 45,
            "p90": 40,
            "p95": 36,
            "p99": 25.4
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
          "cacheHitRate": 0.8346716561175331,
          "streamCancellation": true,
          "throughput": {
            "p50": 92,
            "p75": 70,
            "p90": 53,
            "p95": 44,
            "p99": 19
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
          "cacheHitRate": 0.7491738228545731,
          "streamCancellation": false,
          "throughput": {
            "p50": 43,
            "p75": 39,
            "p90": 36,
            "p95": 33,
            "p99": 24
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
          "cacheHitRate": 0.7904353957494841,
          "streamCancellation": true,
          "throughput": {
            "p50": 60,
            "p75": 40,
            "p90": 31,
            "p95": 27,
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
          "cacheHitRate": 0.1191599838586703,
          "streamCancellation": true,
          "throughput": {
            "p50": 32,
            "p75": 27,
            "p90": 22,
            "p95": 20,
            "p99": 10.42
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
          "cacheHitRate": 0.7129606745004553,
          "streamCancellation": true,
          "throughput": {
            "p50": 73.5,
            "p75": 64,
            "p90": 55,
            "p95": 50,
            "p99": 39.33
          }
        }
      ]
    },
    {
      "id": "z-ai/glm-5.2",
      "name": "GLM 5.2",
      "rank": 24,
      "volume": "635B",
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
          "cacheHitRate": 0.6357729903264933,
          "streamCancellation": true,
          "throughput": {
            "p50": 66.5,
            "p75": 56,
            "p90": 45,
            "p95": 39,
            "p99": 27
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
          "cacheHitRate": 0.7186285236812331,
          "streamCancellation": true,
          "throughput": {
            "p50": 146,
            "p75": 117,
            "p90": 82,
            "p95": 58,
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
          "cacheHitRate": 0.6430201904392622,
          "streamCancellation": true,
          "throughput": {
            "p50": 144,
            "p75": 115.25,
            "p90": 82,
            "p95": 59,
            "p99": 29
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
          "status": -2,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "58d896f7-129c-4687-9f6b-8fe19dba81b8",
          "cacheHitRate": 0.692718359823104,
          "streamCancellation": true,
          "throughput": {
            "p50": 50,
            "p75": 36,
            "p90": 21.8,
            "p95": 13,
            "p99": 7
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
          "cacheHitRate": 0.5406839805335019,
          "streamCancellation": true,
          "throughput": {
            "p50": 70,
            "p75": 54,
            "p90": 35,
            "p95": 25,
            "p99": 9
          }
        },
        {
          "provider": "StreamLake",
          "tag": "streamlake/fp8",
          "tier": null,
          "rates": [
            0.61306,
            0.113854,
            1.92676
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "d3402db2-8df2-4611-8495-9c1c08ebc154",
          "cacheHitRate": 0.8988295289616904,
          "streamCancellation": true,
          "throughput": {
            "p50": 42,
            "p75": 26,
            "p90": 19,
            "p95": 16,
            "p99": 11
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
          "cacheHitRate": 0.5841263080009239,
          "streamCancellation": true,
          "throughput": {
            "p50": 191,
            "p75": 142,
            "p90": 73,
            "p95": 61,
            "p99": 49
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
          "cacheHitRate": 0.8521175097780567,
          "streamCancellation": false,
          "throughput": {
            "p50": 75,
            "p75": 66,
            "p90": 59,
            "p95": 46.7,
            "p99": 33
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
          "cacheHitRate": 0.8796830118840809,
          "streamCancellation": true,
          "throughput": {
            "p50": 64,
            "p75": 28,
            "p90": 4,
            "p95": 3,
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
          "cacheHitRate": 0.19788292617332875,
          "streamCancellation": true,
          "throughput": {
            "p50": 59,
            "p75": 40,
            "p90": 26.4,
            "p95": 21,
            "p99": 12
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
          "cacheHitRate": 0.7508008452150244,
          "streamCancellation": true,
          "throughput": {
            "p50": 69,
            "p75": 42,
            "p90": 17,
            "p95": 11,
            "p99": 4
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
          "cacheHitRate": 0.92671854926739,
          "streamCancellation": false,
          "throughput": {
            "p50": 58,
            "p75": 51,
            "p90": 41,
            "p95": 34,
            "p99": 18.33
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
          "cacheHitRate": 0.44744398704189114,
          "streamCancellation": false,
          "throughput": {
            "p50": 76,
            "p75": 52,
            "p90": 38,
            "p95": 33,
            "p99": 21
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
          "cacheHitRate": 0.5958130320604573,
          "streamCancellation": false,
          "throughput": {
            "p50": 130,
            "p75": 86,
            "p90": 49,
            "p95": 41,
            "p99": 30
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
          "cacheHitRate": 0.6595332379194415,
          "streamCancellation": true,
          "throughput": {
            "p50": 114,
            "p75": 87,
            "p90": 67,
            "p95": 56,
            "p99": 38.96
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
          "cacheHitRate": 0.6881115514440328,
          "streamCancellation": true,
          "throughput": {
            "p50": 162,
            "p75": 106,
            "p90": 69,
            "p95": 45,
            "p99": 27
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
          "cacheHitRate": 0.7926437383912155,
          "streamCancellation": true,
          "throughput": {
            "p50": 107,
            "p75": 87,
            "p90": 74.4,
            "p95": 65,
            "p99": 53.88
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
          "cacheHitRate": 0.6575212561638043,
          "streamCancellation": true,
          "throughput": {
            "p50": 148,
            "p75": 82,
            "p90": 50,
            "p95": 40,
            "p99": 31.68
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
          "cacheHitRate": 0.8453008410841363,
          "streamCancellation": true,
          "throughput": {
            "p50": 104,
            "p75": 79,
            "p90": 59,
            "p95": 46,
            "p99": 27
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
          "cacheHitRate": 0.887603480768685,
          "streamCancellation": true,
          "throughput": {
            "p50": 66,
            "p75": 55,
            "p90": 47,
            "p95": 38,
            "p99": 23.86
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
          "cacheHitRate": 0.6539250194152761,
          "streamCancellation": true,
          "throughput": {
            "p50": 141,
            "p75": 102,
            "p90": 76,
            "p95": 61,
            "p99": 32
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
          "cacheHitRate": 0.6395303065602178,
          "streamCancellation": true,
          "throughput": {
            "p50": 235.5,
            "p75": 162,
            "p90": 116,
            "p95": 94.65,
            "p99": 46.53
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
          "cacheHitRate": 0.8289369349225377,
          "streamCancellation": false,
          "throughput": {
            "p50": 100,
            "p75": 67,
            "p90": 44.4,
            "p95": 41.2,
            "p99": 27.56
          }
        }
      ]
    },
    {
      "id": "moonshotai/kimi-k3",
      "name": "Kimi K3",
      "rank": 25,
      "volume": "602B",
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
          "cacheHitRate": 0.9157244414489485,
          "streamCancellation": true,
          "throughput": {
            "p50": 95,
            "p75": 74,
            "p90": 54,
            "p95": 44,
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
            15.9
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "7ca93c5c-e560-4e12-b256-d362cbaf2bca",
          "cacheHitRate": 0.9019026931254306,
          "streamCancellation": true,
          "throughput": {
            "p50": 98,
            "p75": 80,
            "p90": 62,
            "p95": 49,
            "p99": 27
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
          "cacheHitRate": 0.9394481916320312,
          "streamCancellation": true,
          "throughput": {
            "p50": 97,
            "p75": 79,
            "p90": 58,
            "p95": 43,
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
          "cacheHitRate": 0.8297824752034314,
          "streamCancellation": true,
          "throughput": {
            "p50": 91,
            "p75": 75,
            "p90": 59,
            "p95": 47,
            "p99": 30.2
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
          "cacheHitRate": 0.8797651812317356,
          "streamCancellation": true,
          "throughput": {
            "p50": 56,
            "p75": 44,
            "p90": 33,
            "p95": 27,
            "p99": 16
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
          "cacheHitRate": 0.9527871818674976,
          "streamCancellation": true,
          "throughput": {
            "p50": 68,
            "p75": 54,
            "p90": 40,
            "p95": 31,
            "p99": 16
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
          "cacheHitRate": 0.8803520315803521,
          "streamCancellation": true,
          "throughput": {
            "p50": 79,
            "p75": 56,
            "p90": 39,
            "p95": 28.55,
            "p99": 11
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
          "cacheHitRate": 0.8754098872795693,
          "streamCancellation": true,
          "throughput": {
            "p50": 91,
            "p75": 62.5,
            "p90": 40,
            "p95": 33.3,
            "p99": 17.72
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
          "cacheHitRate": 0.896246540434324,
          "streamCancellation": true,
          "throughput": {
            "p50": 56,
            "p75": 46,
            "p90": 35,
            "p95": 28.85,
            "p99": 14.77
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
          "cacheHitRate": 0.7141603302707831,
          "streamCancellation": true,
          "throughput": {
            "p50": 39,
            "p75": 32,
            "p90": 23.8,
            "p95": 19.2,
            "p99": 15.12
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
          "cacheHitRate": 0.8703868931330268,
          "streamCancellation": true,
          "throughput": {
            "p50": 86,
            "p75": 54,
            "p90": 40.9,
            "p95": 31,
            "p99": 19.07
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
          "cacheHitRate": 0.882330913352132,
          "streamCancellation": true,
          "throughput": {
            "p50": 72,
            "p75": 51,
            "p90": 37.4,
            "p95": 31,
            "p99": 14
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
          "cacheHitRate": 0.9525947293388872,
          "streamCancellation": false,
          "throughput": {
            "p50": 77,
            "p75": 52,
            "p90": 33,
            "p95": 25,
            "p99": 12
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
          "cacheHitRate": 0.9458253883636031,
          "streamCancellation": true,
          "throughput": {
            "p50": 35,
            "p75": 28.25,
            "p90": 15,
            "p95": 10.65,
            "p99": 6.53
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
          "cacheHitRate": 0.8772760417344194,
          "streamCancellation": true,
          "throughput": {
            "p50": 87,
            "p75": 68,
            "p90": 52,
            "p95": 40,
            "p99": 13.45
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
          "cacheHitRate": 0.4477574111460685,
          "streamCancellation": false,
          "throughput": {
            "p50": 66,
            "p75": 62,
            "p90": 56.8,
            "p95": 44.9,
            "p99": 31.74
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
          "cacheHitRate": 0.9531739665878342,
          "streamCancellation": false,
          "throughput": {
            "p50": 81,
            "p75": 54,
            "p90": 38,
            "p95": 29.45,
            "p99": 14.69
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
          "cacheHitRate": 0.8826663096418181,
          "streamCancellation": false,
          "throughput": {
            "p50": 30,
            "p75": 25,
            "p90": 21,
            "p95": 19,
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
          "endpointId": "8af1d210-6170-42c4-bcfc-a6c59a33ebbe",
          "cacheHitRate": 0.8403211007182446,
          "streamCancellation": true,
          "throughput": {
            "p50": 88,
            "p75": 64,
            "p90": 48,
            "p95": 38,
            "p99": 22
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
          "cacheHitRate": 0.5792671511479484,
          "streamCancellation": true,
          "throughput": {
            "p50": 53,
            "p75": 39,
            "p90": 30,
            "p95": 25,
            "p99": 16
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
          "cacheHitRate": 0.9400000245335906,
          "streamCancellation": true,
          "throughput": {
            "p50": 73,
            "p75": 56,
            "p90": 41,
            "p95": 34.2,
            "p99": 22.6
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
          "cacheHitRate": 0.9713145561893476,
          "streamCancellation": true,
          "throughput": {
            "p50": 53,
            "p75": 41,
            "p90": 14,
            "p95": 10,
            "p99": 9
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
          "cacheHitRate": 0.8585765980900902,
          "streamCancellation": true,
          "throughput": {
            "p50": 39,
            "p75": 26,
            "p90": 19,
            "p95": 16.5,
            "p99": 12.4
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
          "cacheHitRate": 0.8832920997593142,
          "streamCancellation": true,
          "throughput": {
            "p50": 49,
            "p75": 41,
            "p90": 30,
            "p95": 24,
            "p99": 17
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
          "cacheHitRate": 0.9096629703458519,
          "streamCancellation": false,
          "throughput": {
            "p50": 80,
            "p75": 54.25,
            "p90": 40,
            "p95": 32,
            "p99": 17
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
          "cacheHitRate": 0.9332107931203814,
          "streamCancellation": false,
          "throughput": {
            "p50": 55,
            "p75": 49,
            "p90": 42.5,
            "p95": 39,
            "p99": 29.5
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
          "cacheHitRate": 0.27284701623849983,
          "streamCancellation": true,
          "throughput": {
            "p50": 113,
            "p75": 84,
            "p90": 56.4,
            "p95": 39,
            "p99": 18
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
          "cacheHitRate": 0.8400504436739715,
          "streamCancellation": true,
          "throughput": {
            "p50": 40,
            "p75": 33,
            "p90": 25,
            "p95": 18,
            "p99": 12.8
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
          "cacheHitRate": 0.9435966818759793,
          "streamCancellation": true,
          "throughput": {
            "p50": 81,
            "p75": 66,
            "p90": 49.6,
            "p95": 39.8,
            "p99": 24.44
          }
        }
      ]
    },
    {
      "id": "openai/gpt-oss-120b",
      "name": "gpt-oss-120b",
      "rank": 26,
      "volume": "584B",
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
          "cacheHitRate": 0.6420946493201557,
          "streamCancellation": true,
          "throughput": {
            "p50": 71,
            "p75": 50,
            "p90": 37,
            "p95": 30,
            "p99": 22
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
          "cacheHitRate": 0.718851356458182,
          "streamCancellation": true,
          "throughput": {
            "p50": 71,
            "p75": 60.25,
            "p90": 51.1,
            "p95": 46,
            "p99": 24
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
          "cacheHitRate": 0.1838036996077936,
          "streamCancellation": true,
          "throughput": {
            "p50": 111,
            "p75": 86,
            "p90": 70,
            "p95": 62,
            "p99": 49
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
          "cacheHitRate": 0.18639000055669494,
          "streamCancellation": true,
          "throughput": {
            "p50": 38,
            "p75": 30,
            "p90": 23,
            "p95": 20,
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
          "cacheHitRate": 0.5156047197403871,
          "streamCancellation": true,
          "throughput": {
            "p50": 209,
            "p75": 160,
            "p90": 137,
            "p95": 125,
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
          "endpointId": "f731010c-7359-4b80-b327-eea871e58f55",
          "cacheHitRate": 0.2288554727345839,
          "streamCancellation": true,
          "throughput": {
            "p50": 33,
            "p75": 30,
            "p90": 27,
            "p95": 25.55,
            "p99": 12.99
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
          "cacheHitRate": 0.2366826226125067,
          "streamCancellation": false,
          "throughput": {
            "p50": 191,
            "p75": 97,
            "p90": 75,
            "p95": 68,
            "p99": 56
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
          "cacheHitRate": 0.3816809605151722,
          "streamCancellation": true,
          "throughput": {
            "p50": 188,
            "p75": 155,
            "p90": 124,
            "p95": 110,
            "p99": 78.18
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
          "cacheHitRate": 0.3029961220805685,
          "streamCancellation": true,
          "throughput": {
            "p50": 176,
            "p75": 137,
            "p90": 118,
            "p95": 107,
            "p99": 83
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
          "cacheHitRate": 0.6589650561564819,
          "streamCancellation": true,
          "throughput": {
            "p50": 175,
            "p75": 134,
            "p90": 110,
            "p95": 96,
            "p99": 73.36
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
          "cacheHitRate": 0.4036346947772249,
          "streamCancellation": false,
          "throughput": {
            "p50": 151,
            "p75": 123,
            "p90": 95,
            "p95": 79,
            "p99": 48.52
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
            "p50": 170,
            "p75": 90.5,
            "p90": 50,
            "p95": 37.6,
            "p99": 21.26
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
          "cacheHitRate": 0.8867680452138647,
          "streamCancellation": false,
          "throughput": {
            "p50": 240,
            "p75": 218,
            "p90": 200,
            "p95": 185,
            "p99": 98.45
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
            "p50": 219,
            "p75": 108,
            "p90": 52,
            "p95": 37,
            "p99": 19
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
            "p50": 74.5,
            "p75": 54,
            "p90": 42,
            "p95": 35,
            "p99": 22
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
          "cacheHitRate": 0.483018960943822,
          "streamCancellation": true,
          "throughput": {
            "p50": 228,
            "p75": 207,
            "p90": 187.8,
            "p95": 174.8,
            "p99": 138.22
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
            "p50": 213,
            "p75": 180,
            "p90": 150,
            "p95": 134.5,
            "p99": 97.9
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
          "cacheHitRate": 0.06290554960899393,
          "streamCancellation": false,
          "throughput": {
            "p50": 343,
            "p75": 255,
            "p90": 179,
            "p95": 139,
            "p99": 74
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
          "cacheHitRate": 0.6829500701383077,
          "streamCancellation": true,
          "throughput": {
            "p50": 1235.5,
            "p75": 878.75,
            "p90": 551.1,
            "p95": 403,
            "p99": 205
          }
        }
      ]
    },
    {
      "id": "google/gemma-4-26b-a4b-it",
      "name": "Gemma 4 26B A4B",
      "rank": 27,
      "volume": "496B",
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
          "cacheHitRate": 0.2318871919845984,
          "streamCancellation": true,
          "throughput": {
            "p50": 34,
            "p75": 25,
            "p90": 18,
            "p95": 14,
            "p99": 10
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
          "cacheHitRate": 0.06862234837037649,
          "streamCancellation": false,
          "throughput": {
            "p50": 82,
            "p75": 69,
            "p90": 55,
            "p95": 44,
            "p99": 25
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
          "cacheHitRate": 0.29391490706489937,
          "streamCancellation": true,
          "throughput": {
            "p50": 81,
            "p75": 62,
            "p90": 47,
            "p95": 41,
            "p99": 32.63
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
          "cacheHitRate": 0.24708909014442842,
          "streamCancellation": true,
          "throughput": {
            "p50": 82,
            "p75": 66,
            "p90": 55,
            "p95": 50,
            "p99": 41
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
            "p50": 78,
            "p75": 63,
            "p90": 49,
            "p95": 43,
            "p99": 36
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
          "cacheHitRate": 0.4658580268963466,
          "streamCancellation": false,
          "throughput": {
            "p50": 118,
            "p75": 92,
            "p90": 70,
            "p95": 59,
            "p99": 39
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
          "cacheHitRate": 0.3856256366699476,
          "streamCancellation": true,
          "throughput": {
            "p50": 184,
            "p75": 133,
            "p90": 99,
            "p95": 89,
            "p99": 69
          }
        },
        {
          "provider": "PrimeIntellect",
          "tag": "primeintellect/bf16",
          "tier": null,
          "rates": [
            0.098,
            0.049,
            0.351
          ],
          "status": 0,
          "quantization": "bf16",
          "privacy": "private",
          "endpointId": "484aa713-3b4b-456a-8586-e666d97114aa",
          "cacheHitRate": 0.00447217490040145,
          "streamCancellation": false,
          "throughput": {
            "p50": 113,
            "p75": 85,
            "p90": 61,
            "p95": 49,
            "p99": 28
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
          "cacheHitRate": 0.34487486848318094,
          "streamCancellation": true,
          "throughput": {
            "p50": 126,
            "p75": 110,
            "p90": 89,
            "p95": 81,
            "p99": 62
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
          "cacheHitRate": 0.032126649885041984,
          "streamCancellation": true,
          "throughput": {
            "p50": 50,
            "p75": 46,
            "p90": 41,
            "p95": 38,
            "p99": 32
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
          "cacheHitRate": 0.012361685330272529,
          "streamCancellation": false,
          "throughput": {
            "p50": 151,
            "p75": 132,
            "p90": 105,
            "p95": 87,
            "p99": 54.95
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
          "cacheHitRate": 0.2448148898915635,
          "streamCancellation": true,
          "throughput": {
            "p50": 40,
            "p75": 29,
            "p90": 24,
            "p95": 21,
            "p99": 17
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
          "cacheHitRate": 0.2666129149403413,
          "streamCancellation": false,
          "throughput": {
            "p50": 69,
            "p75": 44.75,
            "p90": 36,
            "p95": 31,
            "p99": 25.91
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
          "cacheHitRate": 0.3536527453536419,
          "streamCancellation": false,
          "throughput": {
            "p50": 29,
            "p75": 23,
            "p90": 18,
            "p95": 15,
            "p99": 12
          }
        }
      ]
    },
    {
      "id": "deepseek/deepseek-v4-pro",
      "name": "DeepSeek V4 Pro 0423",
      "rank": 28,
      "volume": "448B",
      "endpoints": [
        {
          "provider": "Baidu",
          "tag": "baidu/fp8",
          "tier": null,
          "rates": [
            0.70811,
            0.05866,
            1.41622
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "48f7c1a9-3b0c-4f31-a55b-4650d37e35f3",
          "cacheHitRate": 0.6192729460345648,
          "streamCancellation": true,
          "throughput": {
            "p50": 42,
            "p75": 36,
            "p90": 30,
            "p95": 26,
            "p99": 18
          }
        },
        {
          "provider": "Relace",
          "tag": "relace/fp4",
          "tier": null,
          "rates": [
            0.70825,
            0.3,
            1.5013
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "2ea81970-3427-4ca6-a707-824832e58904",
          "cacheHitRate": 0.8436683920065265,
          "streamCancellation": true,
          "throughput": {
            "p50": 92,
            "p75": 75,
            "p90": 57,
            "p95": 46,
            "p99": 23
          }
        },
        {
          "provider": "StreamLake",
          "tag": "streamlake/fp8",
          "tier": null,
          "rates": [
            0.738456,
            0.061538,
            1.476912
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "b3598fb1-4093-4373-93ec-4c671abaf943",
          "cacheHitRate": 0.868387438000906,
          "streamCancellation": true,
          "throughput": {
            "p50": 44,
            "p75": 39,
            "p90": 33,
            "p95": 29,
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
          "cacheHitRate": 0.8458844960177999,
          "streamCancellation": false,
          "throughput": {
            "p50": 46,
            "p75": 38,
            "p90": 31,
            "p95": 27,
            "p99": 16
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
          "cacheHitRate": 0.6441696698088158,
          "streamCancellation": true,
          "throughput": {
            "p50": 50,
            "p75": 41.25,
            "p90": 33.1,
            "p95": 28.2,
            "p99": 16.67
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
          "cacheHitRate": 0.7685431249593084,
          "streamCancellation": true,
          "throughput": {
            "p50": 66,
            "p75": 51,
            "p90": 38,
            "p95": 29,
            "p99": 16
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
          "cacheHitRate": 0.8259360683260017,
          "streamCancellation": false,
          "throughput": {
            "p50": 42,
            "p75": 37,
            "p90": 30.7,
            "p95": 25,
            "p99": 18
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
          "cacheHitRate": 0.82262505571091,
          "streamCancellation": false,
          "throughput": {
            "p50": 92,
            "p75": 74,
            "p90": 57,
            "p95": 46.35,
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
          "cacheHitRate": 0.8204138628635693,
          "streamCancellation": true,
          "throughput": {
            "p50": 98.5,
            "p75": 66,
            "p90": 43.1,
            "p95": 35.05,
            "p99": 16.81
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
          "cacheHitRate": 0.6835766609446436,
          "streamCancellation": true,
          "throughput": {
            "p50": 58,
            "p75": 47,
            "p90": 34,
            "p95": 25.5,
            "p99": 14.9
          }
        }
      ]
    },
    {
      "id": "mistralai/mistral-nemo",
      "name": "Mistral Nemo",
      "rank": 29,
      "volume": "392B",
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
          "cacheHitRate": 0.44646372057018696,
          "streamCancellation": true,
          "throughput": {
            "p50": 52,
            "p75": 38,
            "p90": 23,
            "p95": 17,
            "p99": 10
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
            "p50": 30,
            "p75": 24,
            "p90": 19.6,
            "p95": 18,
            "p99": 14.86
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
            "p50": 32,
            "p75": 28,
            "p90": 24,
            "p95": 22,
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
          "endpointId": "b965261d-82bb-42e7-8612-c843f41fe0fd",
          "cacheHitRate": 0.5318755434521126,
          "streamCancellation": false,
          "throughput": {
            "p50": 60,
            "p75": 48,
            "p90": 36,
            "p95": 26,
            "p99": 13.52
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
          "cacheHitRate": 0.6006773656711951,
          "streamCancellation": true,
          "throughput": {
            "p50": 35,
            "p75": 26,
            "p90": 19,
            "p95": 14,
            "p99": 9
          }
        }
      ]
    },
    {
      "id": "nvidia/nemotron-3.5-lightning:free",
      "name": "Nemotron 3.5 Lightning (free)",
      "rank": 30,
      "volume": "373B",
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
          "cacheHitRate": 0.7891225585156305,
          "streamCancellation": true,
          "throughput": {
            "p50": 108,
            "p75": 79,
            "p90": 50,
            "p95": 36,
            "p99": 14
          }
        }
      ]
    },
    {
      "id": "minimax/minimax-m3",
      "name": "MiniMax M3",
      "rank": 31,
      "volume": "334B",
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
          "cacheHitRate": 0.37266784537450187,
          "streamCancellation": true,
          "throughput": {
            "p50": 46,
            "p75": 33,
            "p90": 23,
            "p95": 19,
            "p99": 10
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
          "cacheHitRate": 0.7649406232657959,
          "streamCancellation": true,
          "throughput": {
            "p50": 213,
            "p75": 143,
            "p90": 104.4,
            "p95": 83,
            "p99": 56.44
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
          "cacheHitRate": 0.8857294311808224,
          "streamCancellation": true,
          "throughput": {
            "p50": 54,
            "p75": 42,
            "p90": 31,
            "p95": 22,
            "p99": 10.31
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
          "cacheHitRate": 0.7873276576753665,
          "streamCancellation": true,
          "throughput": {
            "p50": 104.5,
            "p75": 83,
            "p90": 72.3,
            "p95": 59.2,
            "p99": 44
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
          "cacheHitRate": 0.9920183315540065,
          "streamCancellation": false,
          "throughput": {
            "p50": 56,
            "p75": 17,
            "p90": 14,
            "p95": 11,
            "p99": 8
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
          "cacheHitRate": 0.7238671712558584,
          "streamCancellation": true,
          "throughput": {
            "p50": 116,
            "p75": 85.25,
            "p90": 58.1,
            "p95": 48,
            "p99": 40
          }
        }
      ]
    },
    {
      "id": "qwen/qwen3.6-35b-a3b",
      "name": "Qwen3.6 35B A3B",
      "rank": 32,
      "volume": "330B",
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
          "cacheHitRate": 0.16631106857665898,
          "streamCancellation": false,
          "throughput": {
            "p50": 49,
            "p75": 41,
            "p90": 34,
            "p95": 29,
            "p99": 18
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
          "cacheHitRate": 0,
          "streamCancellation": false,
          "throughput": {
            "p50": 356,
            "p75": 242,
            "p90": 165,
            "p95": 144,
            "p99": 107.52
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
          "cacheHitRate": 0.35100469594185657,
          "streamCancellation": false,
          "throughput": {
            "p50": 80,
            "p75": 66,
            "p90": 56,
            "p95": 48,
            "p99": 33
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
          "cacheHitRate": 0.3867167285858432,
          "streamCancellation": true,
          "throughput": {
            "p50": 145,
            "p75": 115,
            "p90": 92,
            "p95": 78,
            "p99": 57.91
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
          "cacheHitRate": 0.10569616457372062,
          "streamCancellation": true,
          "throughput": {
            "p50": 39,
            "p75": 28,
            "p90": 22,
            "p95": 19,
            "p99": 13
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
          "cacheHitRate": 0.557992059569847,
          "streamCancellation": true,
          "throughput": {
            "p50": 75,
            "p75": 32,
            "p90": 23,
            "p95": 18,
            "p99": 10
          }
        },
        {
          "provider": "PrimeIntellect",
          "tag": "primeintellect/fp8",
          "tier": null,
          "rates": [
            0.117,
            0.105,
            0.878
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "1c5860b5-80d6-41c5-aea6-70a8bdb7b694",
          "cacheHitRate": 0.8221913943941285,
          "streamCancellation": false,
          "throughput": {
            "p50": 330,
            "p75": 235,
            "p90": 115,
            "p95": 81,
            "p99": 58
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
          "cacheHitRate": 0.10713176404905225,
          "streamCancellation": true,
          "throughput": {
            "p50": 109,
            "p75": 61,
            "p90": 34,
            "p95": 26,
            "p99": 16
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
          "cacheHitRate": 0.9355776697968243,
          "streamCancellation": false,
          "throughput": {
            "p50": 311,
            "p75": 203,
            "p90": 80.4,
            "p95": 52,
            "p99": 38.8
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
            "p75": 36,
            "p90": 28,
            "p95": 21,
            "p99": 6
          }
        }
      ]
    },
    {
      "id": "deepseek/deepseek-v3.2",
      "name": "DeepSeek V3.2",
      "rank": 33,
      "volume": "313B",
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
          "cacheHitRate": 0.6207770242897515,
          "streamCancellation": false,
          "throughput": {
            "p50": 18,
            "p75": 14,
            "p90": 11,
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
          "cacheHitRate": 0.600900119540371,
          "streamCancellation": true,
          "throughput": {
            "p50": 16,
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
            0.9,
            0.1,
            1.6
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "79268b39-fdd2-49ae-bdfc-ef3af90f0c3c",
          "cacheHitRate": 0.349809332112232,
          "streamCancellation": true,
          "throughput": {
            "p50": 17,
            "p75": 10,
            "p90": 8,
            "p95": 7,
            "p99": 5
          }
        }
      ]
    },
    {
      "id": "recursive/flint-v1.1:free",
      "name": "Flint 1.1 (free)",
      "rank": 34,
      "volume": "301B",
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
          "cacheHitRate": 0.6119658972082874,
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
      "id": "thinkingmachines/inkling-2-mini",
      "name": "Inkling 2 Mini",
      "rank": 35,
      "volume": "296B",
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
          "status": -5,
          "quantization": "fp4",
          "privacy": "logs",
          "endpointId": "9d9783fc-310e-43aa-a882-4c4455214ca7",
          "cacheHitRate": 0.7938290175095692,
          "streamCancellation": true,
          "throughput": {
            "p50": 123,
            "p75": 115.75,
            "p90": 102.9,
            "p95": 95.45,
            "p99": 24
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
          "cacheHitRate": 0.2902243781989522,
          "streamCancellation": false,
          "throughput": {
            "p50": 33,
            "p75": 22,
            "p90": 12,
            "p95": 8,
            "p99": 4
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
          "cacheHitRate": 0.5000785517038426,
          "streamCancellation": false,
          "throughput": {
            "p50": 110,
            "p75": 62,
            "p90": 42,
            "p95": 31.65,
            "p99": 20.73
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
          "cacheHitRate": 0.799233838607571,
          "streamCancellation": false,
          "throughput": {
            "p50": 129,
            "p75": 85,
            "p90": 49,
            "p95": 34,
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
          "cacheHitRate": 0.8579640000168826,
          "streamCancellation": false,
          "throughput": {
            "p50": 99,
            "p75": 65.25,
            "p90": 42,
            "p95": 27,
            "p99": 11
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
          "cacheHitRate": 0.8805839412158245,
          "streamCancellation": true,
          "throughput": {
            "p50": 169,
            "p75": 121,
            "p90": 78,
            "p95": 54,
            "p99": 23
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
          "cacheHitRate": 0.8514411297244524,
          "streamCancellation": true,
          "throughput": {
            "p50": 73.5,
            "p75": 52,
            "p90": 31,
            "p95": 19,
            "p99": 5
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
          "cacheHitRate": 0.3954129844446863,
          "streamCancellation": false,
          "throughput": {
            "p50": 252,
            "p75": 184,
            "p90": 131,
            "p95": 109,
            "p99": 82.23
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
          "cacheHitRate": 0.28581400726208467,
          "streamCancellation": false,
          "throughput": {
            "p50": 258,
            "p75": 192,
            "p90": 145,
            "p95": 123,
            "p99": 95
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
          "cacheHitRate": 0.8881253287346722,
          "streamCancellation": false,
          "throughput": {
            "p50": 231.5,
            "p75": 159,
            "p90": 109,
            "p95": 82.85,
            "p99": 48.34
          }
        }
      ]
    },
    {
      "id": "mistralai/mistral-large-4-0",
      "name": "Mistral Large 4",
      "rank": 36,
      "volume": "171B",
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
          "cacheHitRate": 0.8282927104925645,
          "streamCancellation": false,
          "throughput": {
            "p50": 90,
            "p75": 72,
            "p90": 48,
            "p95": 36,
            "p99": 8
          }
        }
      ]
    },
    {
      "id": "nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free",
      "name": "Nemotron 3 Nano Omni (free)",
      "rank": 37,
      "volume": "154B",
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
          "cacheHitRate": 0.7210080259100263,
          "streamCancellation": true,
          "throughput": {
            "p50": 69,
            "p75": 56,
            "p90": 43,
            "p95": 35,
            "p99": 20
          }
        }
      ]
    },
    {
      "id": "openai/gpt-oss-20b",
      "name": "gpt-oss-20b",
      "rank": 38,
      "volume": "121B",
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
          "cacheHitRate": 0.15156800143850277,
          "streamCancellation": false,
          "throughput": {
            "p50": 92,
            "p75": 72.5,
            "p90": 54,
            "p95": 42,
            "p99": 22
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
          "cacheHitRate": 0.4566070505216344,
          "streamCancellation": true,
          "throughput": {
            "p50": 75,
            "p75": 58,
            "p90": 45,
            "p95": 36,
            "p99": 23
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
          "cacheHitRate": 0.487181538421394,
          "streamCancellation": true,
          "throughput": {
            "p50": 77,
            "p75": 56,
            "p90": 46.5,
            "p95": 44,
            "p99": 38.35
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
          "cacheHitRate": 0.11174876313965104,
          "streamCancellation": true,
          "throughput": {
            "p50": 236,
            "p75": 201,
            "p90": 170,
            "p95": 142,
            "p99": 100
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
          "cacheHitRate": 0.8631247150590456,
          "streamCancellation": true,
          "throughput": {
            "p50": 97,
            "p75": 81,
            "p90": 69,
            "p95": 62,
            "p99": 48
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
          "cacheHitRate": 0.35854187316750014,
          "streamCancellation": true,
          "throughput": {
            "p50": 164,
            "p75": 139,
            "p90": 123,
            "p95": 114,
            "p99": 89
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
            "p75": 45,
            "p90": 32,
            "p95": 31,
            "p99": 26.26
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
            "p50": 338,
            "p75": 263,
            "p90": 193.2,
            "p95": 158,
            "p99": 107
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
            "p50": 88,
            "p75": 59,
            "p90": 40,
            "p95": 31,
            "p99": 14.63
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
          "cacheHitRate": 0.4377190430023008,
          "streamCancellation": false,
          "throughput": {
            "p50": 514,
            "p75": 335,
            "p90": 208,
            "p95": 152,
            "p99": 90
          }
        },
        {
          "provider": "PrimeIntellect",
          "tag": "primeintellect/fp4",
          "tier": null,
          "rates": [
            0.194,
            0.175,
            0.292
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "e51a0e22-c86d-4fce-8344-5989e5d68461",
          "cacheHitRate": 0.3498393038731929,
          "streamCancellation": false,
          "throughput": {
            "p50": 270,
            "p75": 231,
            "p90": 191.4,
            "p95": 140.8,
            "p99": 103.76
          }
        }
      ]
    },
    {
      "id": "inclusionai/ling-3.0-flash",
      "name": "Ling 3.0 Flash",
      "rank": 39,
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
          "cacheHitRate": 0.40126319213241496,
          "streamCancellation": false,
          "throughput": {
            "p50": 126,
            "p75": 107,
            "p90": 86,
            "p95": 72,
            "p99": 42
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
          "cacheHitRate": 0.277650756929406,
          "streamCancellation": true,
          "throughput": {
            "p50": 56,
            "p75": 42,
            "p90": 32,
            "p95": 28,
            "p99": 20
          }
        }
      ]
    },
    {
      "id": "moonshotai/kimi-k2.6",
      "name": "Kimi K2.6",
      "rank": 40,
      "volume": "88.3B",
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
          "cacheHitRate": 0.6226126890680704,
          "streamCancellation": true,
          "throughput": {
            "p50": 35,
            "p75": 31,
            "p90": 26,
            "p95": 23,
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
          "streamCancellation": true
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
          "cacheHitRate": 0.7301198211297313,
          "streamCancellation": true,
          "throughput": {
            "p50": 108,
            "p75": 78,
            "p90": 55,
            "p95": 46,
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
          "cacheHitRate": 0.6356425359795344,
          "streamCancellation": true,
          "throughput": {
            "p50": 56,
            "p75": 41,
            "p90": 31,
            "p95": 27,
            "p99": 18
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
          "cacheHitRate": 0.767546834306249,
          "streamCancellation": true,
          "throughput": {
            "p50": 22,
            "p75": 18,
            "p90": 15,
            "p95": 14,
            "p99": 12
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
          "cacheHitRate": 0.7680811661874807,
          "streamCancellation": true,
          "throughput": {
            "p50": 119,
            "p75": 92.75,
            "p90": 70,
            "p95": 55.1,
            "p99": 16.55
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
          "cacheHitRate": 0.6854492246511722,
          "streamCancellation": false,
          "throughput": {
            "p50": 21,
            "p75": 18,
            "p90": 15,
            "p95": 13,
            "p99": 8.6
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
          "cacheHitRate": 0.7330732298969621,
          "streamCancellation": true,
          "throughput": {
            "p50": 30,
            "p75": 27,
            "p90": 23,
            "p95": 21,
            "p99": 11.44
          }
        },
        {
          "provider": "Inceptron",
          "tag": "inceptron/int4",
          "tier": null,
          "rates": [
            0.9975,
            0.16,
            3.5
          ],
          "status": 0,
          "quantization": "int4",
          "privacy": "private",
          "endpointId": "9bdd7d54-5cfa-4fa8-988b-345ef4b9fd68",
          "cacheHitRate": 0.7778880179639865,
          "streamCancellation": false,
          "throughput": {
            "p50": 90,
            "p75": 69,
            "p90": 51.8,
            "p95": 42,
            "p99": 26.28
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
          "cacheHitRate": 0.5256389201207726,
          "streamCancellation": true,
          "throughput": {
            "p50": 15,
            "p75": 13,
            "p90": 11,
            "p95": 10,
            "p99": 6.72
          }
        }
      ]
    },
    {
      "id": "nvidia/nemotron-3.5-super-vl",
      "name": "Nemotron 3.5 Super VL",
      "rank": 41,
      "volume": "87.2B",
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
          "cacheHitRate": 0.031368454063112894,
          "streamCancellation": false,
          "throughput": {
            "p50": 17,
            "p75": 14,
            "p90": 11,
            "p95": 9,
            "p99": 6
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
          "cacheHitRate": 0.4296497420581048,
          "streamCancellation": true,
          "throughput": {
            "p50": 121,
            "p75": 102,
            "p90": 87,
            "p95": 78,
            "p99": 57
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
          "cacheHitRate": 0.3176743713784671,
          "streamCancellation": false,
          "throughput": {
            "p50": 135,
            "p75": 96,
            "p90": 85,
            "p95": 80,
            "p99": 61.88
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
          "cacheHitRate": 0.8254621026334721,
          "streamCancellation": true,
          "throughput": {
            "p50": 288.5,
            "p75": 165,
            "p90": 121,
            "p95": 96,
            "p99": 59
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
          "cacheHitRate": 0.7377778629774787,
          "streamCancellation": false,
          "throughput": {
            "p50": 101,
            "p75": 75,
            "p90": 55,
            "p95": 46,
            "p99": 34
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
          "cacheHitRate": 0.25254331843534056,
          "streamCancellation": true,
          "throughput": {
            "p50": 101,
            "p75": 64,
            "p90": 44,
            "p95": 33,
            "p99": 20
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
          "cacheHitRate": 0.7066509646033629,
          "streamCancellation": true,
          "throughput": {
            "p50": 311,
            "p75": 238,
            "p90": 167.2,
            "p95": 120,
            "p99": 66.52
          }
        },
        {
          "provider": "Io Net",
          "tag": "io-net/nvfp4",
          "tier": null,
          "rates": [
            0.153,
            0.02,
            0.45
          ],
          "status": 0,
          "quantization": "nvfp4",
          "privacy": "private",
          "endpointId": "e8814018-a4b1-47b7-b428-0ee09ed36de6",
          "cacheHitRate": 0.1807044799370108,
          "streamCancellation": true,
          "throughput": {
            "p50": 95,
            "p75": 82,
            "p90": 72,
            "p95": 66,
            "p99": 53.14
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
          "cacheHitRate": 0.8871832170328583,
          "streamCancellation": true,
          "throughput": {
            "p50": 356,
            "p75": 249,
            "p90": 201,
            "p95": 169.2,
            "p99": 108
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
          "cacheHitRate": 0.6691998971094869,
          "streamCancellation": false,
          "throughput": {
            "p50": 229,
            "p75": 113,
            "p90": 56,
            "p95": 42.9,
            "p99": 30
          }
        }
      ]
    },
    {
      "id": "qwen/qwen3.5-9b",
      "name": "Qwen3.5-9B",
      "rank": 42,
      "volume": "70.2B",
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
          "cacheHitRate": 0.03298148345594768,
          "streamCancellation": false,
          "throughput": {
            "p50": 149,
            "p75": 97,
            "p90": 63,
            "p95": 45,
            "p99": 19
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
          "cacheHitRate": 0.46554902349123584,
          "streamCancellation": false,
          "throughput": {
            "p50": 64,
            "p75": 47,
            "p90": 32.4,
            "p95": 23.2,
            "p99": 13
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
            "p50": 31,
            "p75": 22,
            "p90": 12,
            "p95": 3,
            "p99": 2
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
          "cacheHitRate": 0.5546223793634715,
          "streamCancellation": false,
          "throughput": {
            "p50": 125,
            "p75": 82,
            "p90": 45,
            "p95": 31,
            "p99": 17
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
            "p75": 17,
            "p90": 12,
            "p95": 10,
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
            "p50": 39,
            "p75": 32,
            "p90": 26,
            "p95": 23.6,
            "p99": 22.84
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
          "cacheHitRate": 0.2143444975637656,
          "streamCancellation": true,
          "throughput": {
            "p50": 88,
            "p75": 76,
            "p90": 65,
            "p95": 57,
            "p99": 41.35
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
            "p50": 45,
            "p75": 36,
            "p90": 31.9,
            "p95": 29,
            "p99": 22.17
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
          "cacheHitRate": 0.0983501196437194,
          "streamCancellation": false,
          "throughput": {
            "p50": 194,
            "p75": 162,
            "p90": 124.2,
            "p95": 99.6,
            "p99": 65.44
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
          "status": -2,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "00d506d9-a5e9-4382-a2b9-d54732365594",
          "cacheHitRate": 0.3135567213162104,
          "streamCancellation": true,
          "throughput": {
            "p50": 102,
            "p75": 77,
            "p90": 58,
            "p95": 50,
            "p99": 37
          }
        }
      ]
    },
    {
      "id": "stepfun/step-5",
      "name": "Step 5",
      "rank": 43,
      "volume": "64.2B",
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
          "cacheHitRate": 0.9072013477273904,
          "streamCancellation": true,
          "throughput": {
            "p50": 189,
            "p75": 163,
            "p90": 143.6,
            "p95": 128,
            "p99": 94.52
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
          "cacheHitRate": 0.9043156249472325,
          "streamCancellation": true,
          "throughput": {
            "p50": 89,
            "p75": 77,
            "p90": 65,
            "p95": 61.95,
            "p99": 47.9
          }
        }
      ]
    },
    {
      "id": "nvidia/nemotron-3-ultra-550b-a55b",
      "name": "Nemotron 3 Ultra",
      "rank": 44,
      "volume": "53.2B",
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
          "cacheHitRate": 0.6676849606659557,
          "streamCancellation": false,
          "throughput": {
            "p50": 181.5,
            "p75": 126,
            "p90": 104.1,
            "p95": 93.1,
            "p99": 47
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
          "cacheHitRate": 0.923335005985248,
          "streamCancellation": true,
          "throughput": {
            "p50": 126,
            "p75": 95,
            "p90": 73,
            "p95": 56,
            "p99": 29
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
          "streamCancellation": true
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
          "cacheHitRate": 0.9411981429071152,
          "streamCancellation": true,
          "throughput": {
            "p50": 76,
            "p75": 57,
            "p90": 45,
            "p95": 39,
            "p99": 22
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
          "cacheHitRate": 0.9363941789146708,
          "streamCancellation": true,
          "throughput": {
            "p50": 155,
            "p75": 136,
            "p90": 120.3,
            "p95": 105.3,
            "p99": 62.77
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
          "cacheHitRate": 0.7247555917813973,
          "streamCancellation": true,
          "throughput": {
            "p50": 171,
            "p75": 148,
            "p90": 129,
            "p95": 117,
            "p99": 91.62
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
          "cacheHitRate": 0.9940344136326068,
          "streamCancellation": true,
          "throughput": {
            "p50": 56,
            "p75": 46,
            "p90": 40,
            "p95": 35,
            "p99": 16.35
          }
        }
      ]
    },
    {
      "id": "inclusionai/ling-3.1-flash",
      "name": "Ling 3.1 Flash",
      "rank": 45,
      "volume": "51.9B",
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
          "cacheHitRate": 0.5921123210233926,
          "streamCancellation": false,
          "throughput": {
            "p50": 68,
            "p75": 55,
            "p90": 39.7,
            "p95": 32,
            "p99": 15.85
          }
        }
      ]
    },
    {
      "id": "meta/muse-spark-open",
      "name": "Muse Spark Open",
      "rank": 46,
      "volume": "51.4B",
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
          "cacheHitRate": 0.8990863311025626,
          "streamCancellation": true,
          "throughput": {
            "p50": 191.5,
            "p75": 145,
            "p90": 97.6,
            "p95": 70.95,
            "p99": 49.95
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
          "cacheHitRate": 0.9168053725099207,
          "streamCancellation": true,
          "throughput": {
            "p50": 153.5,
            "p75": 113.25,
            "p90": 92,
            "p95": 83,
            "p99": 56.19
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
          "cacheHitRate": 0.7365369255007583,
          "streamCancellation": false,
          "throughput": {
            "p50": 164,
            "p75": 140.5,
            "p90": 120.8,
            "p95": 114.9,
            "p99": 42.34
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
          "cacheHitRate": 0.9137593222157421,
          "streamCancellation": true,
          "throughput": {
            "p50": 215,
            "p75": 174,
            "p90": 144,
            "p95": 126,
            "p99": 98.2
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
          "cacheHitRate": 0.7944788907931642,
          "streamCancellation": true,
          "throughput": {
            "p50": 269,
            "p75": 235,
            "p90": 198,
            "p95": 184,
            "p99": 149.17
          }
        }
      ]
    },
    {
      "id": "moonshotai/kimi-k2.7-code",
      "name": "Kimi K2.7 Code",
      "rank": 47,
      "volume": "47.1B",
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
          "cacheHitRate": 0.7318598082043211,
          "streamCancellation": true,
          "throughput": {
            "p50": 32,
            "p75": 20,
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
          "cacheHitRate": 0.7458485911481303,
          "streamCancellation": false,
          "throughput": {
            "p50": 53,
            "p75": 39,
            "p90": 27,
            "p95": 18,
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
          "cacheHitRate": 0.7808479116556409,
          "streamCancellation": false,
          "throughput": {
            "p50": 23,
            "p75": 22,
            "p90": 20,
            "p95": 20,
            "p99": 18.36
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
          "cacheHitRate": 0.9182701168795356,
          "streamCancellation": false,
          "throughput": {
            "p50": 88,
            "p75": 79,
            "p90": 70,
            "p95": 55,
            "p99": 24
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
          "cacheHitRate": 0.4876164039274896,
          "streamCancellation": true,
          "throughput": {
            "p50": 92,
            "p75": 82,
            "p90": 59,
            "p95": 48.4,
            "p99": 35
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
          "cacheHitRate": 0.7903371061263511,
          "streamCancellation": true,
          "throughput": {
            "p50": 79,
            "p75": 41.25,
            "p90": 33,
            "p95": 30.25,
            "p99": 27.95
          }
        }
      ]
    },
    {
      "id": "liquid/lfm-3-1.7b:free",
      "name": "LFM3-1.7B (free)",
      "rank": 48,
      "volume": "44.2B",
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
          "cacheHitRate": 0.38942342355165693,
          "streamCancellation": true,
          "throughput": {
            "p50": 211,
            "p75": 161,
            "p90": 103,
            "p95": 71,
            "p99": 32
          }
        }
      ]
    },
    {
      "id": "reflection/beam-1.0-501b-a23b",
      "name": "Beam 1.0 501B A23B",
      "rank": 49,
      "volume": "43.1B",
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
          "cacheHitRate": 0.7977448729382645,
          "streamCancellation": false,
          "throughput": {
            "p50": 199,
            "p75": 135,
            "p90": 88.4,
            "p95": 57.2,
            "p99": 44.52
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
          "cacheHitRate": 0.5590349120576511,
          "streamCancellation": true,
          "throughput": {
            "p50": 264,
            "p75": 191.5,
            "p90": 152.8,
            "p95": 118.1,
            "p99": 80.6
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
          "cacheHitRate": 0.9487565028748989,
          "streamCancellation": true,
          "throughput": {
            "p50": 165,
            "p75": 128,
            "p90": 101.1,
            "p95": 84,
            "p99": 44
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
          "cacheHitRate": 0.34770533239942747,
          "streamCancellation": true,
          "throughput": {
            "p50": 481,
            "p75": 411,
            "p90": 347,
            "p95": 310,
            "p99": 179.4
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
          "cacheHitRate": 0.6338604302506672,
          "streamCancellation": true,
          "throughput": {
            "p50": 147,
            "p75": 107,
            "p90": 80,
            "p95": 64.6,
            "p99": 44.64
          }
        }
      ]
    },
    {
      "id": "deepseek/deepseek-chat-v3.1",
      "name": "DeepSeek V3.1",
      "rank": 50,
      "volume": "41.9B",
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
          "cacheHitRate": 0.5090648722507946,
          "streamCancellation": true,
          "throughput": {
            "p50": 24,
            "p75": 19,
            "p90": 16,
            "p95": 14,
            "p99": 11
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
          "cacheHitRate": 0.5220086580852669,
          "streamCancellation": false,
          "throughput": {
            "p50": 19,
            "p75": 17,
            "p90": 14,
            "p95": 11,
            "p99": 5
          }
        }
      ]
    }
  ],
  "refreshedAt": "2026-12-15T02:01:11.989Z"
};
