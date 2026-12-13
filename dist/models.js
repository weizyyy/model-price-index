window.OPEN_MODEL_DATA = {
  "weekThrough": "2026-12-12",
  "pricingDate": "2026-12-13",
  "models": [
    {
      "id": "deepseek/deepseek-v4.1-flash-1017",
      "name": "DeepSeek V4.1 Flash 1017",
      "rank": 1,
      "volume": "79.3T",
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
          "cacheHitRate": 0.9286701381449733,
          "streamCancellation": true,
          "throughput": {
            "p50": 216,
            "p75": 161,
            "p90": 120,
            "p95": 99,
            "p99": 65
          }
        },
        {
          "provider": "Sail Research",
          "tag": "sail-research/fp4/us",
          "tier": null,
          "rates": [
            0.026,
            0.0013,
            0.26
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "8f31c510-c6ab-4ce3-9c0d-162d2d78fe02",
          "cacheHitRate": 0.9557577548544505,
          "streamCancellation": true,
          "throughput": {
            "p50": 161,
            "p75": 109,
            "p90": 70,
            "p95": 51,
            "p99": 27
          }
        },
        {
          "provider": "Sail Research",
          "tag": "sail-research/fp4",
          "tier": null,
          "rates": [
            0.026,
            0.0013,
            0.26
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "a79e9269-183e-4bf8-8d54-6f667d8be0b0",
          "cacheHitRate": 0.9613857436831149,
          "streamCancellation": true,
          "throughput": {
            "p50": 173,
            "p75": 122,
            "p90": 76,
            "p95": 52,
            "p99": 30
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
          "cacheHitRate": 0.8072414858241304,
          "streamCancellation": true,
          "throughput": {
            "p50": 136,
            "p75": 109,
            "p90": 78,
            "p95": 61,
            "p99": 35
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
          "cacheHitRate": 0.8587219946875719,
          "streamCancellation": true,
          "throughput": {
            "p50": 286,
            "p75": 203,
            "p90": 148,
            "p95": 121.55,
            "p99": 68.91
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
          "cacheHitRate": 0.7424574196068924,
          "streamCancellation": false,
          "throughput": {
            "p50": 78,
            "p75": 60,
            "p90": 47,
            "p95": 38,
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
          "cacheHitRate": 0.8856044030496713,
          "streamCancellation": true,
          "throughput": {
            "p50": 76,
            "p75": 56,
            "p90": 44,
            "p95": 39,
            "p99": 25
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
          "cacheHitRate": 0.9465370092253955,
          "streamCancellation": false,
          "throughput": {
            "p50": 159,
            "p75": 111,
            "p90": 75,
            "p95": 57,
            "p99": 36.91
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
          "cacheHitRate": 0.950918063718619,
          "streamCancellation": true,
          "throughput": {
            "p50": 238,
            "p75": 167,
            "p90": 115,
            "p95": 87,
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
          "cacheHitRate": 0.967371708053613,
          "streamCancellation": false,
          "throughput": {
            "p50": 96,
            "p75": 80,
            "p90": 61,
            "p95": 49,
            "p99": 29.96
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
          "cacheHitRate": 0.970539504067813,
          "streamCancellation": true,
          "throughput": {
            "p50": 127,
            "p75": 107,
            "p90": 83,
            "p95": 70,
            "p99": 46.91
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
          "cacheHitRate": 0.9690148997579161,
          "streamCancellation": true,
          "throughput": {
            "p50": 186,
            "p75": 147,
            "p90": 107,
            "p95": 87,
            "p99": 49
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
          "cacheHitRate": 0.9345215267890541,
          "streamCancellation": true,
          "throughput": {
            "p50": 183,
            "p75": 127,
            "p90": 79,
            "p95": 59,
            "p99": 33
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
          "cacheHitRate": 0.940265612355085,
          "streamCancellation": true,
          "throughput": {
            "p50": 97.5,
            "p75": 54.75,
            "p90": 32,
            "p95": 29,
            "p99": 18.11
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
          "cacheHitRate": 0.9497835715857883,
          "streamCancellation": false,
          "throughput": {
            "p50": 111,
            "p75": 81,
            "p90": 61,
            "p95": 50,
            "p99": 34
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
          "cacheHitRate": 0.9235275849219394,
          "streamCancellation": true,
          "throughput": {
            "p50": 167,
            "p75": 118,
            "p90": 79,
            "p95": 60,
            "p99": 33.91
          }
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
          "cacheHitRate": 0.8964431320373583,
          "streamCancellation": true,
          "throughput": {
            "p50": 64,
            "p75": 49,
            "p90": 37,
            "p95": 31,
            "p99": 19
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
          "cacheHitRate": 0.9129256914661834,
          "streamCancellation": true,
          "throughput": {
            "p50": 113,
            "p75": 80,
            "p90": 50,
            "p95": 36,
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
          "cacheHitRate": 0.9731700604902351,
          "streamCancellation": true,
          "throughput": {
            "p50": 80,
            "p75": 63,
            "p90": 40,
            "p95": 30,
            "p99": 12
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
          "cacheHitRate": 0.9573408198265086,
          "streamCancellation": true,
          "throughput": {
            "p50": 129,
            "p75": 78,
            "p90": 44,
            "p95": 32,
            "p99": 14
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
          "cacheHitRate": 0.9589527626995411,
          "streamCancellation": true,
          "throughput": {
            "p50": 220,
            "p75": 164,
            "p90": 117,
            "p95": 92,
            "p99": 59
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
          "cacheHitRate": 0.8847649343366237,
          "streamCancellation": true,
          "throughput": {
            "p50": 128,
            "p75": 105,
            "p90": 83,
            "p95": 71,
            "p99": 52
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
          "cacheHitRate": 0.9348123856863173,
          "streamCancellation": true,
          "throughput": {
            "p50": 144,
            "p75": 120,
            "p90": 99,
            "p95": 88,
            "p99": 68
          }
        },
        {
          "provider": "Particle AI",
          "tag": "particle-ai/global",
          "tier": null,
          "rates": [
            0.09,
            0.003,
            0.45
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "b4c4df22-c5d4-4f83-90ab-9292ea4e7bad",
          "cacheHitRate": 0.7920353402805376,
          "streamCancellation": true,
          "throughput": {
            "p50": 138,
            "p75": 93,
            "p90": 55.2,
            "p95": 43,
            "p99": 38.68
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
          "cacheHitRate": 0.9579429789980615,
          "streamCancellation": true,
          "throughput": {
            "p50": 137,
            "p75": 102,
            "p90": 77,
            "p95": 64,
            "p99": 40.91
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
          "cacheHitRate": 0.9477880002331458,
          "streamCancellation": true,
          "throughput": {
            "p50": 123,
            "p75": 97.25,
            "p90": 74,
            "p95": 60,
            "p99": 32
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
          "cacheHitRate": 0.946671445548761,
          "streamCancellation": false,
          "throughput": {
            "p50": 161,
            "p75": 117,
            "p90": 82,
            "p95": 65,
            "p99": 40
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
          "cacheHitRate": 0.9611399388535439,
          "streamCancellation": false,
          "throughput": {
            "p50": 164,
            "p75": 129,
            "p90": 97,
            "p95": 78,
            "p99": 46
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
          "cacheHitRate": 0.939660671585973,
          "streamCancellation": true,
          "throughput": {
            "p50": 132,
            "p75": 97.5,
            "p90": 59.6,
            "p95": 52,
            "p99": 32.8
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
          "cacheHitRate": 0.9473974661033281,
          "streamCancellation": true,
          "throughput": {
            "p50": 144,
            "p75": 98,
            "p90": 63,
            "p95": 49,
            "p99": 24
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
          "cacheHitRate": 0.84991110201079,
          "streamCancellation": false,
          "throughput": {
            "p50": 68,
            "p75": 57,
            "p90": 49.3,
            "p95": 44,
            "p99": 37.66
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
          "cacheHitRate": 0.9536147543437351,
          "streamCancellation": true,
          "throughput": {
            "p50": 157,
            "p75": 110,
            "p90": 74,
            "p95": 58,
            "p99": 39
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
          "cacheHitRate": 0.9652506218820253,
          "streamCancellation": true,
          "throughput": {
            "p50": 162,
            "p75": 115,
            "p90": 70,
            "p95": 51,
            "p99": 27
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
          "cacheHitRate": 0.8354467297284285,
          "streamCancellation": false,
          "throughput": {
            "p50": 5,
            "p75": 4,
            "p90": 4,
            "p95": 3,
            "p99": 3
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
          "provider": "Doubleword",
          "tag": "doubleword/fp8",
          "tier": null,
          "rates": [
            0.18,
            0.0036,
            0.72
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "0952b9e3-8358-4245-b7a1-93e7dafbd81a",
          "cacheHitRate": 0.9205159822624703,
          "streamCancellation": false,
          "throughput": {
            "p50": 236,
            "p75": 169,
            "p90": 127,
            "p95": 105,
            "p99": 70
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
          "cacheHitRate": 0.8558640934781196,
          "streamCancellation": true,
          "throughput": {
            "p50": 133,
            "p75": 86,
            "p90": 50,
            "p95": 34.4,
            "p99": 20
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
          "cacheHitRate": 0.9736588843554547,
          "streamCancellation": false,
          "throughput": {
            "p50": 138,
            "p75": 97,
            "p90": 66,
            "p95": 49,
            "p99": 27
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
          "cacheHitRate": 0.9511573150994219,
          "streamCancellation": false,
          "throughput": {
            "p50": 254,
            "p75": 176,
            "p90": 134,
            "p95": 112,
            "p99": 63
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
          "cacheHitRate": 0.95565266012616,
          "streamCancellation": true,
          "throughput": {
            "p50": 161,
            "p75": 122,
            "p90": 86,
            "p95": 67,
            "p99": 29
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
          "cacheHitRate": 0.9743197591195798,
          "streamCancellation": true,
          "throughput": {
            "p50": 198,
            "p75": 124,
            "p90": 76,
            "p95": 56,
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
          "cacheHitRate": 0.9587248017357232,
          "streamCancellation": true,
          "throughput": {
            "p50": 230,
            "p75": 166,
            "p90": 110,
            "p95": 79,
            "p99": 30.91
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
          "cacheHitRate": 0.9073230468207979,
          "streamCancellation": true,
          "throughput": {
            "p50": 231,
            "p75": 185,
            "p90": 101,
            "p95": 75,
            "p99": 58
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
          "cacheHitRate": 0.9547379026641001,
          "streamCancellation": true,
          "throughput": {
            "p50": 181,
            "p75": 133,
            "p90": 98,
            "p95": 80,
            "p99": 49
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
          "cacheHitRate": 0.06591771906717285,
          "streamCancellation": true,
          "throughput": {
            "p50": 64,
            "p75": 40,
            "p90": 26,
            "p95": 20,
            "p99": 12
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
          "cacheHitRate": 0.8632357378437383,
          "streamCancellation": true,
          "throughput": {
            "p50": 253,
            "p75": 171,
            "p90": 102,
            "p95": 75,
            "p99": 36.32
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
          "cacheHitRate": 0.9181419427689034,
          "streamCancellation": false,
          "throughput": {
            "p50": 94,
            "p75": 71,
            "p90": 56,
            "p95": 50,
            "p99": 42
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
          "cacheHitRate": 0.9511247321587598,
          "streamCancellation": false,
          "throughput": {
            "p50": 345,
            "p75": 254,
            "p90": 172,
            "p95": 126,
            "p99": 66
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
          "cacheHitRate": 0.9610120346813584,
          "streamCancellation": true,
          "throughput": {
            "p50": 257,
            "p75": 211,
            "p90": 160,
            "p95": 98,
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
          "cacheHitRate": 0.08012632528761561,
          "streamCancellation": true,
          "throughput": {
            "p50": 53,
            "p75": 34,
            "p90": 26,
            "p95": 22,
            "p99": 14.76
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
          "cacheHitRate": 0.9832728311394979,
          "streamCancellation": false,
          "throughput": {
            "p50": 157,
            "p75": 112,
            "p90": 77,
            "p95": 56.4,
            "p99": 35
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
          "cacheHitRate": 0.9711041431357254,
          "streamCancellation": true,
          "throughput": {
            "p50": 153,
            "p75": 108,
            "p90": 73,
            "p95": 56,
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
          "cacheHitRate": 0.9482077563971247,
          "streamCancellation": true,
          "throughput": {
            "p50": 134.5,
            "p75": 83,
            "p90": 58,
            "p95": 48,
            "p99": 30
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
          "cacheHitRate": 0.9613058728997907,
          "streamCancellation": true,
          "throughput": {
            "p50": 129,
            "p75": 92,
            "p90": 60.5,
            "p95": 41.5,
            "p99": 14.25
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
          "cacheHitRate": 0.9727259080189307,
          "streamCancellation": true,
          "throughput": {
            "p50": 142,
            "p75": 81,
            "p90": 40,
            "p95": 26,
            "p99": 12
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
          "cacheHitRate": 0.9743452744878074,
          "streamCancellation": true,
          "throughput": {
            "p50": 207,
            "p75": 135,
            "p90": 85,
            "p95": 67,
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
          "endpointId": "c857cf2a-1fc7-42f0-8318-fff11e6a28fe",
          "cacheHitRate": 0.9436215131929346,
          "streamCancellation": true,
          "throughput": {
            "p50": 167,
            "p75": 124,
            "p90": 94,
            "p95": 76,
            "p99": 51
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
          "cacheHitRate": 0.905474996179964,
          "streamCancellation": true,
          "throughput": {
            "p50": 386,
            "p75": 272,
            "p90": 189,
            "p95": 147,
            "p99": 92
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
          "cacheHitRate": 0.9360408127530736,
          "streamCancellation": true,
          "throughput": {
            "p50": 301,
            "p75": 192,
            "p90": 98,
            "p95": 68,
            "p99": 30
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
          "cacheHitRate": 0.9035104013360097,
          "streamCancellation": true,
          "throughput": {
            "p50": 443,
            "p75": 348,
            "p90": 249,
            "p95": 189,
            "p99": 113.82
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
          "cacheHitRate": 0.8964481438095819,
          "streamCancellation": true,
          "throughput": {
            "p50": 183,
            "p75": 109,
            "p90": 54.2,
            "p95": 13.3,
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
          "cacheHitRate": 0.8660485196106558,
          "streamCancellation": true,
          "throughput": {
            "p50": 409,
            "p75": 297,
            "p90": 211,
            "p95": 156,
            "p99": 88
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
          "cacheHitRate": 0.8731286520618217,
          "streamCancellation": true,
          "throughput": {
            "p50": 726,
            "p75": 508,
            "p90": 306,
            "p95": 229,
            "p99": 109.35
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
          "cacheHitRate": 0.9214879969390415,
          "streamCancellation": true,
          "throughput": {
            "p50": 1088,
            "p75": 899,
            "p90": 508.2,
            "p95": 440.6,
            "p99": 157.64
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
          "cacheHitRate": 0.6966437575744439,
          "streamCancellation": true,
          "throughput": {
            "p50": 68,
            "p75": 51,
            "p90": 41,
            "p95": 36,
            "p99": 27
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
          "cacheHitRate": 0.6213610255863568,
          "streamCancellation": true,
          "throughput": {
            "p50": 76,
            "p75": 64,
            "p90": 55,
            "p95": 50,
            "p99": 39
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
          "cacheHitRate": 0.8311111027347028,
          "streamCancellation": true,
          "throughput": {
            "p50": 186,
            "p75": 140,
            "p90": 114,
            "p95": 91.55,
            "p99": 49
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
          "cacheHitRate": 0.9195015313192041,
          "streamCancellation": false,
          "throughput": {
            "p50": 46,
            "p75": 31,
            "p90": 21,
            "p95": 16,
            "p99": 8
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
          "cacheHitRate": 0.4760544837713302,
          "streamCancellation": false,
          "throughput": {
            "p50": 33,
            "p75": 23,
            "p90": 14,
            "p95": 11.2,
            "p99": 8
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
          "cacheHitRate": 0.8537672600717651,
          "streamCancellation": true,
          "throughput": {
            "p50": 200,
            "p75": 140,
            "p90": 91,
            "p95": 66,
            "p99": 26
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
          "cacheHitRate": 0.9639261792472552,
          "streamCancellation": true,
          "throughput": {
            "p50": 102,
            "p75": 71,
            "p90": 47,
            "p95": 36,
            "p99": 18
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
          "cacheHitRate": 0.9040714633642823,
          "streamCancellation": true,
          "throughput": {
            "p50": 149,
            "p75": 109,
            "p90": 70,
            "p95": 48,
            "p99": 13.91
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
          "cacheHitRate": 0.32821202631413016,
          "streamCancellation": true,
          "throughput": {
            "p50": 104,
            "p75": 85,
            "p90": 72.9,
            "p95": 66,
            "p99": 47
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
          "cacheHitRate": 0.7672431783872561,
          "streamCancellation": true,
          "throughput": {
            "p50": 44,
            "p75": 34,
            "p90": 25,
            "p95": 20,
            "p99": 12
          }
        },
        {
          "provider": "Particle AI",
          "tag": "particle-ai/global",
          "tier": null,
          "rates": [
            0.1,
            0.02,
            0.35
          ],
          "status": 0,
          "quantization": "nvfp4",
          "privacy": "private",
          "endpointId": "3e790977-f2fa-4fb1-b730-90e5b61d5042",
          "cacheHitRate": 0.8894713110833364,
          "streamCancellation": true,
          "throughput": {
            "p50": 163,
            "p75": 100,
            "p90": 64,
            "p95": 46,
            "p99": 20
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
          "cacheHitRate": 0.577750625683991,
          "streamCancellation": false,
          "throughput": {
            "p50": 47,
            "p75": 37,
            "p90": 30,
            "p95": 25.75,
            "p99": 20.55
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
          "cacheHitRate": 0.9419748488121433,
          "streamCancellation": true,
          "throughput": {
            "p50": 227,
            "p75": 113,
            "p90": 44,
            "p95": 31,
            "p99": 17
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
          "cacheHitRate": 0.8664416493830375,
          "streamCancellation": true,
          "throughput": {
            "p50": 124,
            "p75": 52,
            "p90": 21,
            "p95": 13,
            "p99": 5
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
          "cacheHitRate": 0.8722853490604482,
          "streamCancellation": true,
          "throughput": {
            "p50": 112,
            "p75": 77,
            "p90": 49,
            "p95": 35,
            "p99": 11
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
          "cacheHitRate": 0.8907577962284946,
          "streamCancellation": true,
          "throughput": {
            "p50": 76,
            "p75": 59,
            "p90": 46,
            "p95": 39,
            "p99": 28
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
          "cacheHitRate": 0.33156084113693235,
          "streamCancellation": true,
          "throughput": {
            "p50": 68,
            "p75": 53,
            "p90": 41,
            "p95": 33.75,
            "p99": 23.55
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
          "cacheHitRate": 0.7629465310989858,
          "streamCancellation": false,
          "throughput": {
            "p50": 107,
            "p75": 75,
            "p90": 52,
            "p95": 42,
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
          "status": 0,
          "quantization": "nvfp4",
          "privacy": "private",
          "endpointId": "107375f6-fb9f-4dd5-bbdf-fa7957caabab",
          "cacheHitRate": 0.8877514125791711,
          "streamCancellation": true,
          "throughput": {
            "p50": 177,
            "p75": 117,
            "p90": 77,
            "p95": 58,
            "p99": 22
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
          "cacheHitRate": 0.921544847445871,
          "streamCancellation": false,
          "throughput": {
            "p50": 99,
            "p75": 61,
            "p90": 22,
            "p95": 13,
            "p99": 7.79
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
          "cacheHitRate": 0.6715959305823976,
          "streamCancellation": true,
          "throughput": {
            "p50": 97,
            "p75": 76,
            "p90": 58.1,
            "p95": 49,
            "p99": 31
          }
        },
        {
          "provider": "Inceptron",
          "tag": "inceptron/fp8",
          "tier": null,
          "rates": [
            0.12,
            0.04,
            0.5
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "ab94d8f1-6d0e-4f86-9951-c8bbf2b5a562",
          "cacheHitRate": 0.8248308397631887,
          "streamCancellation": false,
          "throughput": {
            "p50": 82,
            "p75": 60,
            "p90": 38,
            "p95": 22,
            "p99": 2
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
          "cacheHitRate": 0.8929452470819048,
          "streamCancellation": true,
          "throughput": {
            "p50": 126,
            "p75": 88,
            "p90": 63,
            "p95": 48.55,
            "p99": 21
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
          "cacheHitRate": 0.8494783635650119,
          "streamCancellation": true,
          "throughput": {
            "p50": 203,
            "p75": 159,
            "p90": 128.8,
            "p95": 102.8,
            "p99": 54.36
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
          "cacheHitRate": 0.30114176885325195,
          "streamCancellation": true,
          "throughput": {
            "p50": 34,
            "p75": 28,
            "p90": 23.2,
            "p95": 22,
            "p99": 17.32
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
          "cacheHitRate": 0.8767587913911462,
          "streamCancellation": false,
          "throughput": {
            "p50": 164,
            "p75": 123,
            "p90": 86,
            "p95": 65.55,
            "p99": 32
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
          "cacheHitRate": 0.8598102191688791,
          "streamCancellation": false,
          "throughput": {
            "p50": 166,
            "p75": 105,
            "p90": 67,
            "p95": 50,
            "p99": 26.91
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
          "cacheHitRate": 0.44396750956578723,
          "streamCancellation": false,
          "throughput": {
            "p50": 91,
            "p75": 65,
            "p90": 43.6,
            "p95": 27,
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
          "cacheHitRate": 0.9185651631151295,
          "streamCancellation": true,
          "throughput": {
            "p50": 133,
            "p75": 100,
            "p90": 75.1,
            "p95": 61,
            "p99": 23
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
          "cacheHitRate": 0.8617089476634283,
          "streamCancellation": true,
          "throughput": {
            "p50": 136,
            "p75": 93,
            "p90": 66,
            "p95": 52,
            "p99": 30.17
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
          "cacheHitRate": 0.8005569572829239,
          "streamCancellation": true,
          "throughput": {
            "p50": 259,
            "p75": 177,
            "p90": 115.5,
            "p95": 82.75,
            "p99": 33.35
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
          "cacheHitRate": 0.8452507827692612,
          "streamCancellation": true,
          "throughput": {
            "p50": 156,
            "p75": 130,
            "p90": 98,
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
          "cacheHitRate": 0.8739132600115957,
          "streamCancellation": true,
          "throughput": {
            "p50": 117,
            "p75": 86,
            "p90": 64,
            "p95": 49,
            "p99": 19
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
          "cacheHitRate": 0.9301277092493566,
          "streamCancellation": true,
          "throughput": {
            "p50": 116,
            "p75": 93,
            "p90": 60,
            "p95": 39,
            "p99": 15.1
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
          "cacheHitRate": 0.8611153412299911,
          "streamCancellation": true,
          "throughput": {
            "p50": 90,
            "p75": 71,
            "p90": 52,
            "p95": 43,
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
          "cacheHitRate": 0.8511406168191836,
          "streamCancellation": true,
          "throughput": {
            "p50": 50,
            "p75": 43,
            "p90": 35,
            "p95": 31,
            "p99": 23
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
          "cacheHitRate": 0.9705934873149112,
          "streamCancellation": true,
          "throughput": {
            "p50": 15,
            "p75": 14,
            "p90": 12,
            "p95": 11,
            "p99": 10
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
          "cacheHitRate": 0.6959247621850241,
          "streamCancellation": true,
          "throughput": {
            "p50": 17,
            "p75": 15,
            "p90": 13,
            "p95": 12,
            "p99": 8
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
          "cacheHitRate": 0.8711249619021549,
          "streamCancellation": true,
          "throughput": {
            "p50": 202,
            "p75": 145,
            "p90": 99,
            "p95": 74,
            "p99": 41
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
          "cacheHitRate": 0.7510567945883867,
          "streamCancellation": true,
          "throughput": {
            "p50": 116,
            "p75": 56.5,
            "p90": 24,
            "p95": 14.5,
            "p99": 8.7
          }
        },
        {
          "provider": "BaseTen",
          "tag": "baseten/fp8",
          "tier": null,
          "rates": [
            0.195,
            0.039,
            0.65
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "1a652828-0813-4a86-8af1-b13f503b59ce",
          "cacheHitRate": 0.8364660282437189,
          "streamCancellation": true,
          "throughput": {
            "p50": 134,
            "p75": 123,
            "p90": 106,
            "p95": 90,
            "p99": 58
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
          "cacheHitRate": 0.8992560992439635,
          "streamCancellation": true,
          "throughput": {
            "p50": 150,
            "p75": 76,
            "p90": 38,
            "p95": 29.1,
            "p99": 17.62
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
          "cacheHitRate": 0.8429920603639885,
          "streamCancellation": true,
          "throughput": {
            "p50": 243,
            "p75": 169,
            "p90": 109,
            "p95": 81.9,
            "p99": 45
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
          "cacheHitRate": 0.8688870589708745,
          "streamCancellation": true,
          "throughput": {
            "p50": 358,
            "p75": 283,
            "p90": 202,
            "p95": 164,
            "p99": 98.91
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
          "provider": "Relace",
          "tag": "relace/turbo",
          "tier": "priority",
          "rates": [
            0.02,
            0.019,
            0.84
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "5367bfc9-784b-4fa2-9d0c-34165b8d18c5",
          "cacheHitRate": 0.8715394684431341,
          "streamCancellation": true,
          "throughput": {
            "p50": 215,
            "p75": 167,
            "p90": 116,
            "p95": 93,
            "p99": 59.91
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
          "cacheHitRate": 0.8112404755024438,
          "streamCancellation": true,
          "throughput": {
            "p50": 172,
            "p75": 129,
            "p90": 96,
            "p95": 80,
            "p99": 48
          }
        },
        {
          "provider": "Baidu",
          "tag": "baidu/fp8",
          "tier": null,
          "rates": [
            0.1029,
            0.002058,
            0.4116
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "6cadd6c2-cfae-47ac-8997-c79825bd9047",
          "cacheHitRate": 0.8758054551936865,
          "streamCancellation": true,
          "throughput": {
            "p50": 95,
            "p75": 67,
            "p90": 48,
            "p95": 41,
            "p99": 30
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
          "cacheHitRate": 0.8698952671184981,
          "streamCancellation": true,
          "throughput": {
            "p50": 124,
            "p75": 112,
            "p90": 98,
            "p95": 87,
            "p99": 66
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
          "cacheHitRate": 0.8946402762971353,
          "streamCancellation": true,
          "throughput": {
            "p50": 166,
            "p75": 137.75,
            "p90": 112,
            "p95": 97,
            "p99": 72
          }
        },
        {
          "provider": "Particle AI",
          "tag": "particle-ai/global",
          "tier": null,
          "rates": [
            0.11,
            0.003,
            0.48
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "cebce320-5563-424e-9db7-73702fd439b3",
          "cacheHitRate": 0.9290716866472096,
          "streamCancellation": true,
          "throughput": {
            "p50": 190,
            "p75": 128,
            "p90": 85,
            "p95": 68,
            "p99": 48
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
          "cacheHitRate": 0.8279696472867268,
          "streamCancellation": true,
          "throughput": {
            "p50": 156,
            "p75": 117,
            "p90": 63,
            "p95": 49,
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
          "cacheHitRate": 0.9234467517181233,
          "streamCancellation": false,
          "throughput": {
            "p50": 179,
            "p75": 133,
            "p90": 92,
            "p95": 75,
            "p99": 48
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
          "cacheHitRate": 0.9180136870593633,
          "streamCancellation": true,
          "throughput": {
            "p50": 128,
            "p75": 97,
            "p90": 72,
            "p95": 55,
            "p99": 23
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
          "cacheHitRate": 0.9691708350047837,
          "streamCancellation": true,
          "throughput": {
            "p50": 206,
            "p75": 119,
            "p90": 79,
            "p95": 60,
            "p99": 31.91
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
          "cacheHitRate": 0.870486252680151,
          "streamCancellation": true,
          "throughput": {
            "p50": 141,
            "p75": 102,
            "p90": 82,
            "p95": 73,
            "p99": 61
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
          "cacheHitRate": 0.8776416525516975,
          "streamCancellation": true,
          "throughput": {
            "p50": 197,
            "p75": 142,
            "p90": 101,
            "p95": 82,
            "p99": 56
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
          "cacheHitRate": 0.9193340914937183,
          "streamCancellation": true,
          "throughput": {
            "p50": 183,
            "p75": 133,
            "p90": 95.1,
            "p95": 77,
            "p99": 27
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
          "cacheHitRate": 0.9539195877121042,
          "streamCancellation": false,
          "throughput": {
            "p50": 117,
            "p75": 66,
            "p90": 49,
            "p95": 42,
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
          "cacheHitRate": 0.8657610422676217,
          "streamCancellation": true,
          "throughput": {
            "p50": 172,
            "p75": 129,
            "p90": 96,
            "p95": 79,
            "p99": 50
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
          "cacheHitRate": 0.9163624430589187,
          "streamCancellation": true,
          "throughput": {
            "p50": 198,
            "p75": 149,
            "p90": 104,
            "p95": 83,
            "p99": 48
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
          "cacheHitRate": 0.9355303975393346,
          "streamCancellation": true,
          "throughput": {
            "p50": 212,
            "p75": 156,
            "p90": 115,
            "p95": 96,
            "p99": 64.91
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
          "cacheHitRate": 0.8995237454865216,
          "streamCancellation": true,
          "throughput": {
            "p50": 174,
            "p75": 136,
            "p90": 108,
            "p95": 92,
            "p99": 62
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
          "cacheHitRate": 0.9325999455544157,
          "streamCancellation": true,
          "throughput": {
            "p50": 202,
            "p75": 151,
            "p90": 116,
            "p95": 96,
            "p99": 51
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
          "cacheHitRate": 0.9072375157314737,
          "streamCancellation": true,
          "throughput": {
            "p50": 225,
            "p75": 164,
            "p90": 126,
            "p95": 108.55,
            "p99": 74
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
          "cacheHitRate": 0.9599316696222909,
          "streamCancellation": true,
          "throughput": {
            "p50": 202,
            "p75": 99,
            "p90": 58,
            "p95": 50,
            "p99": 28.91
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
          "cacheHitRate": 0.9396308550203359,
          "streamCancellation": true,
          "throughput": {
            "p50": 207,
            "p75": 148,
            "p90": 96,
            "p95": 70,
            "p99": 27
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
          "cacheHitRate": 0.7745509312770607,
          "streamCancellation": true,
          "throughput": {
            "p50": 148,
            "p75": 105,
            "p90": 69.2,
            "p95": 54,
            "p99": 33.52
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
          "cacheHitRate": 0.767728158997746,
          "streamCancellation": false,
          "throughput": {
            "p50": 106,
            "p75": 67,
            "p90": 51,
            "p95": 43.5,
            "p99": 26.6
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
          "cacheHitRate": 0.8501862922333563,
          "streamCancellation": true,
          "throughput": {
            "p50": 255,
            "p75": 222,
            "p90": 175,
            "p95": 141,
            "p99": 83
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
          "cacheHitRate": 0.9073631630949278,
          "streamCancellation": true,
          "throughput": {
            "p50": 238,
            "p75": 184,
            "p90": 139,
            "p95": 104,
            "p99": 50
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
          "cacheHitRate": 0.5038864191275223,
          "streamCancellation": false,
          "throughput": {
            "p50": 77,
            "p75": 48,
            "p90": 35.8,
            "p95": 32.9,
            "p99": 21.34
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
          "cacheHitRate": 0.06715037167843141,
          "streamCancellation": true,
          "throughput": {
            "p50": 109,
            "p75": 82,
            "p90": 60,
            "p95": 50,
            "p99": 30.39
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
          "cacheHitRate": 0.9498181276430253,
          "streamCancellation": true,
          "throughput": {
            "p50": 224,
            "p75": 152,
            "p90": 111,
            "p95": 90,
            "p99": 55.75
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
          "cacheHitRate": 0.9079596836237485,
          "streamCancellation": true,
          "throughput": {
            "p50": 157,
            "p75": 89,
            "p90": 33,
            "p95": 21,
            "p99": 11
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
          "cacheHitRate": 0.9048491930019248,
          "streamCancellation": true,
          "throughput": {
            "p50": 169,
            "p75": 118.75,
            "p90": 79.6,
            "p95": 55,
            "p99": 19.57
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
          "cacheHitRate": 0.9469792442686059,
          "streamCancellation": true,
          "throughput": {
            "p50": 185,
            "p75": 126,
            "p90": 78,
            "p95": 59,
            "p99": 33.4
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
          "cacheHitRate": 0.9582359717012662,
          "streamCancellation": true,
          "throughput": {
            "p50": 235,
            "p75": 162,
            "p90": 105,
            "p95": 82,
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
          "endpointId": "eadc4b27-f898-4d5c-ae81-5e7d83a5c423",
          "cacheHitRate": 0.8977315417474055,
          "streamCancellation": true,
          "throughput": {
            "p50": 139.5,
            "p75": 74.5,
            "p90": 26.5,
            "p95": 19,
            "p99": 13.45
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
          "cacheHitRate": 0.9199789400580605,
          "streamCancellation": true,
          "throughput": {
            "p50": 165,
            "p75": 119.75,
            "p90": 98.3,
            "p95": 82.1,
            "p99": 56.3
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
          "cacheHitRate": 0.9210674667298777,
          "streamCancellation": true,
          "throughput": {
            "p50": 228,
            "p75": 160,
            "p90": 122,
            "p95": 104,
            "p99": 78
          }
        }
      ]
    },
    {
      "id": "moonshotai/kimi-k3.1-pro",
      "name": "Kimi K3.1 Pro",
      "rank": 4,
      "volume": "8.43T",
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
          "cacheHitRate": 0.8895167688622013,
          "streamCancellation": true,
          "throughput": {
            "p50": 75,
            "p75": 61,
            "p90": 46,
            "p95": 35,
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
          "status": -2,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "9dc2f681-3df0-4f3c-b8f4-5fb564629c5b",
          "cacheHitRate": 0.8019249939118592,
          "streamCancellation": true,
          "throughput": {
            "p50": 61,
            "p75": 31,
            "p90": 12,
            "p95": 7,
            "p99": 4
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
          "cacheHitRate": 0.9258397415379123,
          "streamCancellation": true,
          "throughput": {
            "p50": 56,
            "p75": 39,
            "p90": 20,
            "p95": 16,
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
          "cacheHitRate": 0.9883201900052339,
          "streamCancellation": true,
          "throughput": {
            "p50": 45.5,
            "p75": 30,
            "p90": 24,
            "p95": 21.65,
            "p99": 18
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
          "cacheHitRate": 0.9722637397156432,
          "streamCancellation": true,
          "throughput": {
            "p50": 103.5,
            "p75": 80.75,
            "p90": 58.8,
            "p95": 51.95,
            "p99": 43.95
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
          "cacheHitRate": 0.9068836990276278,
          "streamCancellation": true,
          "throughput": {
            "p50": 95,
            "p75": 73,
            "p90": 52,
            "p95": 41,
            "p99": 21.76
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
          "cacheHitRate": 0.9070627187344344,
          "streamCancellation": false,
          "throughput": {
            "p50": 65,
            "p75": 46.25,
            "p90": 34,
            "p95": 28,
            "p99": 21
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
          "cacheHitRate": 0.8802691338514173,
          "streamCancellation": false,
          "throughput": {
            "p50": 62,
            "p75": 51,
            "p90": 40,
            "p95": 34,
            "p99": 24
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
          "cacheHitRate": 0.2116917422763294,
          "streamCancellation": true,
          "throughput": {
            "p50": 84,
            "p75": 59,
            "p90": 25,
            "p95": 17,
            "p99": 9
          }
        },
        {
          "provider": "Morph",
          "tag": "morph/fp8",
          "tier": null,
          "rates": [
            1.799,
            0.225,
            11.776
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "55900d51-3ed1-4f16-b2d6-c0a74c98d37b",
          "cacheHitRate": 0.8350254488901253,
          "streamCancellation": true,
          "throughput": {
            "p50": 105,
            "p75": 70,
            "p90": 38.6,
            "p95": 25,
            "p99": 11
          }
        },
        {
          "provider": "KT",
          "tag": "kt",
          "tier": null,
          "rates": [
            1.8,
            0.18,
            9
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "logs",
          "endpointId": "c9e98138-5e39-4252-a001-c68e95ee30ff",
          "cacheHitRate": 0.9121254472926604,
          "streamCancellation": false,
          "throughput": {
            "p50": 86,
            "p75": 58,
            "p90": 34,
            "p95": 25,
            "p99": 11.16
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
          "cacheHitRate": 0.8192530701956194,
          "streamCancellation": false,
          "throughput": {
            "p50": 86,
            "p75": 75,
            "p90": 65,
            "p95": 57,
            "p99": 42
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
          "cacheHitRate": 0.9056161549343009,
          "streamCancellation": true,
          "throughput": {
            "p50": 88,
            "p75": 43,
            "p90": 26,
            "p95": 20,
            "p99": 8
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
          "cacheHitRate": 0.596037860546573,
          "streamCancellation": true,
          "throughput": {
            "p50": 59,
            "p75": 47,
            "p90": 36,
            "p95": 30,
            "p99": 20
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
          "cacheHitRate": 0.8801423462822483,
          "streamCancellation": true,
          "throughput": {
            "p50": 88,
            "p75": 67,
            "p90": 49,
            "p95": 40,
            "p99": 25
          }
        },
        {
          "provider": "Particle AI",
          "tag": "particle-ai/mxfp4",
          "tier": null,
          "rates": [
            1.826,
            0.184,
            9.134
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "e22f144a-bc42-4bd9-a90d-98048c552b2b",
          "cacheHitRate": 0.8358407993232136,
          "streamCancellation": true,
          "throughput": {
            "p50": 144,
            "p75": 90,
            "p90": 52,
            "p95": 41,
            "p99": 29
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
          "cacheHitRate": 0.8148746149710877,
          "streamCancellation": true,
          "throughput": {
            "p50": 43,
            "p75": 34,
            "p90": 22,
            "p95": 14,
            "p99": 5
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
          "cacheHitRate": 0.9116509775946117,
          "streamCancellation": true,
          "throughput": {
            "p50": 125,
            "p75": 75,
            "p90": 44,
            "p95": 30,
            "p99": 15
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
          "cacheHitRate": 0.9599181744755804,
          "streamCancellation": true,
          "throughput": {
            "p50": 115,
            "p75": 100,
            "p90": 76,
            "p95": 58.4,
            "p99": 31.16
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
          "cacheHitRate": 0.889813304208672,
          "streamCancellation": false,
          "throughput": {
            "p50": 73,
            "p75": 60,
            "p90": 49,
            "p95": 44,
            "p99": 34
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
          "cacheHitRate": 0.7579149590198431,
          "streamCancellation": true,
          "throughput": {
            "p50": 97,
            "p75": 66,
            "p90": 41,
            "p95": 29.05,
            "p99": 15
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
          "cacheHitRate": 0.8600365297647632,
          "streamCancellation": false,
          "throughput": {
            "p50": 125,
            "p75": 95,
            "p90": 62,
            "p95": 47,
            "p99": 26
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
          "cacheHitRate": 0.052474867867448656,
          "streamCancellation": false,
          "throughput": {
            "p50": 64,
            "p75": 42,
            "p90": 25,
            "p95": 19,
            "p99": 12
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
          "cacheHitRate": 0.9332987585844607,
          "streamCancellation": true,
          "throughput": {
            "p50": 56,
            "p75": 44,
            "p90": 32,
            "p95": 22,
            "p99": 10.38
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
          "cacheHitRate": 0.6394767273279063,
          "streamCancellation": false,
          "throughput": {
            "p50": 103,
            "p75": 73,
            "p90": 35,
            "p95": 23,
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
          "cacheHitRate": 0.7936392518558326,
          "streamCancellation": true,
          "throughput": {
            "p50": 75,
            "p75": 32,
            "p90": 14,
            "p95": 9,
            "p99": 2.77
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
          "cacheHitRate": 0.8729719349122013,
          "streamCancellation": true,
          "throughput": {
            "p50": 120,
            "p75": 76,
            "p90": 57,
            "p95": 44,
            "p99": 29.55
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
          "cacheHitRate": 0.9129974848549551,
          "streamCancellation": true,
          "throughput": {
            "p50": 49,
            "p75": 36,
            "p90": 23,
            "p95": 15,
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
          "cacheHitRate": 0.9238119653122645,
          "streamCancellation": true,
          "throughput": {
            "p50": 23,
            "p75": 19.5,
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
            2.3,
            0.23,
            11.5
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "logs",
          "endpointId": "aa4952b2-82c8-4903-bb9b-3d6dfb69ce11",
          "cacheHitRate": 0.5875099675204699,
          "streamCancellation": false,
          "throughput": {
            "p50": 46,
            "p75": 39,
            "p90": 31,
            "p95": 25,
            "p99": 12
          }
        },
        {
          "provider": "PrimaLabs",
          "tag": "primalabs/fast",
          "tier": "priority",
          "rates": [
            2.5,
            0.25,
            12.5
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "44ea5165-6da9-46d6-bd31-280fea5c57f3",
          "cacheHitRate": 0.9248297333270143,
          "streamCancellation": false,
          "throughput": {
            "p50": 98,
            "p75": 67,
            "p90": 41,
            "p95": 32.75,
            "p99": 24.15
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
          "cacheHitRate": 0.8467857280986576,
          "streamCancellation": true,
          "throughput": {
            "p50": 61,
            "p75": 46,
            "p90": 32,
            "p95": 24,
            "p99": 16
          }
        },
        {
          "provider": "InferenceNet",
          "tag": "inference-net/us/fast",
          "tier": "priority",
          "rates": [
            2.97,
            0.27,
            14.85
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "4889efe8-e336-4e5f-896c-b1d06cb65657",
          "cacheHitRate": 0.8906548094561224,
          "streamCancellation": true,
          "throughput": {
            "p50": 104,
            "p75": 80,
            "p90": 53,
            "p95": 37,
            "p99": 14
          }
        },
        {
          "provider": "InferenceNet",
          "tag": "inference-net/fast",
          "tier": "priority",
          "rates": [
            2.97,
            0.27,
            14.85
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "ff212546-d734-444e-807e-119081f55d7b",
          "cacheHitRate": 0.7186687278722736,
          "streamCancellation": true,
          "throughput": {
            "p50": 96,
            "p75": 70.75,
            "p90": 45,
            "p95": 24.45,
            "p99": 12.35
          }
        },
        {
          "provider": "Particle AI",
          "tag": "particle-ai/mxfp4/fast",
          "tier": "priority",
          "rates": [
            3.558,
            0.239,
            15.746
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "aac3e2a5-7624-4690-8406-fa243f2a774c",
          "cacheHitRate": 0.8814449394110145,
          "streamCancellation": true,
          "throughput": {
            "p50": 165,
            "p75": 134,
            "p90": 105,
            "p95": 89,
            "p99": 62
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
          "cacheHitRate": 0.6595045972215059,
          "streamCancellation": false,
          "throughput": {
            "p50": 175,
            "p75": 101,
            "p90": 52.4,
            "p95": 42,
            "p99": 34.4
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
          "cacheHitRate": 0.9406751496266568,
          "streamCancellation": true,
          "throughput": {
            "p50": 105,
            "p75": 83.5,
            "p90": 61,
            "p95": 52.1,
            "p99": 44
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
          "cacheHitRate": 0.5667211141733371,
          "streamCancellation": false,
          "throughput": {
            "p50": 83,
            "p75": 51,
            "p90": 30,
            "p95": 19,
            "p99": 7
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
          "cacheHitRate": 0.9780884374263872,
          "streamCancellation": false,
          "throughput": {
            "p50": 77,
            "p75": 44,
            "p90": 29,
            "p95": 21,
            "p99": 9
          }
        }
      ]
    },
    {
      "id": "tencent/hy4-flash",
      "name": "Hy4 flash",
      "rank": 5,
      "volume": "7.32T",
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
          "cacheHitRate": 0.901652855635821,
          "streamCancellation": true,
          "throughput": {
            "p50": 139,
            "p75": 106,
            "p90": 74,
            "p95": 58,
            "p99": 31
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
          "cacheHitRate": 0.8355570335488713,
          "streamCancellation": false,
          "throughput": {
            "p50": 46,
            "p75": 38,
            "p90": 27,
            "p95": 21,
            "p99": 14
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
          "cacheHitRate": 0.9540980849856279,
          "streamCancellation": true,
          "throughput": {
            "p50": 128,
            "p75": 97.5,
            "p90": 73.8,
            "p95": 59.9,
            "p99": 38.74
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
          "cacheHitRate": 0.8907875562974669,
          "streamCancellation": true,
          "throughput": {
            "p50": 51,
            "p75": 23,
            "p90": 13,
            "p95": 10,
            "p99": 6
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
          "cacheHitRate": 0.9439658983346545,
          "streamCancellation": false,
          "throughput": {
            "p50": 74,
            "p75": 41,
            "p90": 25,
            "p95": 19,
            "p99": 10
          }
        }
      ]
    },
    {
      "id": "minimax/minimax-m3.1-flash",
      "name": "MiniMax M3.1 Flash",
      "rank": 6,
      "volume": "4.43T",
      "endpoints": [
        {
          "provider": "Doubleword",
          "tag": "doubleword/nvfp4",
          "tier": null,
          "rates": [
            0.1,
            0.04,
            0.28
          ],
          "status": 0,
          "quantization": "nvfp4",
          "privacy": "private",
          "endpointId": "91436691-a227-435b-8af4-2d1484cf7952",
          "cacheHitRate": 0.8487956713522807,
          "streamCancellation": false,
          "throughput": {
            "p50": 144,
            "p75": 113,
            "p90": 89,
            "p95": 75.95,
            "p99": 44.99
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
          "cacheHitRate": 0.9516266961415392,
          "streamCancellation": true,
          "throughput": {
            "p50": 250,
            "p75": 147,
            "p90": 77,
            "p95": 49.35,
            "p99": 26.67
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
          "cacheHitRate": 0.8339766170646293,
          "streamCancellation": true,
          "throughput": {
            "p50": 165.5,
            "p75": 104,
            "p90": 69,
            "p95": 57,
            "p99": 46.21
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
          "cacheHitRate": 0.7899507005849791,
          "streamCancellation": false,
          "throughput": {
            "p50": 185,
            "p75": 123,
            "p90": 93,
            "p95": 79,
            "p99": 52.47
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
          "cacheHitRate": 0.8165853139432012,
          "streamCancellation": true,
          "throughput": {
            "p50": 121,
            "p75": 101,
            "p90": 88,
            "p95": 80,
            "p99": 61.1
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
          "cacheHitRate": 0.9539294457909061,
          "streamCancellation": true,
          "throughput": {
            "p50": 55,
            "p75": 38,
            "p90": 25,
            "p95": 17,
            "p99": 7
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
          "cacheHitRate": 0.9548095890193726,
          "streamCancellation": true,
          "throughput": {
            "p50": 250,
            "p75": 168,
            "p90": 114.2,
            "p95": 88,
            "p99": 40.56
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
          "cacheHitRate": 0.3317989229777657,
          "streamCancellation": false,
          "throughput": {
            "p50": 121,
            "p75": 90,
            "p90": 52,
            "p95": 41,
            "p99": 8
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
          "cacheHitRate": 0.9708348814779392,
          "streamCancellation": true,
          "throughput": {
            "p50": 155,
            "p75": 110,
            "p90": 73,
            "p95": 56,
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
          "cacheHitRate": 0.9444907790311116,
          "streamCancellation": true,
          "throughput": {
            "p50": 55,
            "p75": 39,
            "p90": 23,
            "p95": 13.5,
            "p99": 5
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
          "cacheHitRate": 0.9581389986885731,
          "streamCancellation": true,
          "throughput": {
            "p50": 84,
            "p75": 48,
            "p90": 26,
            "p95": 20,
            "p99": 11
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
          "cacheHitRate": 0.9311146680236753,
          "streamCancellation": false,
          "throughput": {
            "p50": 103,
            "p75": 72,
            "p90": 49,
            "p95": 37,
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
      "id": "amazon/ergo-1.0",
      "name": "Amazon Ergo",
      "rank": 7,
      "volume": "3.96T",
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
          "cacheHitRate": 0.9700889060999428,
          "streamCancellation": true,
          "throughput": {
            "p50": 108,
            "p75": 83,
            "p90": 36,
            "p95": 23,
            "p99": 13.16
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
          "cacheHitRate": 0.8767308735269449,
          "streamCancellation": true,
          "throughput": {
            "p50": 163,
            "p75": 138,
            "p90": 103,
            "p95": 78,
            "p99": 47
          }
        },
        {
          "provider": "Io Net",
          "tag": "io-net/fp4",
          "tier": null,
          "rates": [
            0.85,
            0.02975,
            2.55
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "a9ce8961-905b-44db-a130-7868924ea273",
          "cacheHitRate": 0.955931135359014,
          "streamCancellation": true,
          "throughput": {
            "p50": 92,
            "p75": 78,
            "p90": 59,
            "p95": 45.7,
            "p99": 28
          }
        },
        {
          "provider": "Doubleword",
          "tag": "doubleword/mxfp4",
          "tier": null,
          "rates": [
            0.92,
            0.02852,
            2.76
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "f5314755-f67d-447c-ade6-9f36e767f6e5",
          "cacheHitRate": 0.9079032899429129,
          "streamCancellation": false,
          "throughput": {
            "p50": 148,
            "p75": 129,
            "p90": 105,
            "p95": 87,
            "p99": 51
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
          "cacheHitRate": 0.6542129283600273,
          "streamCancellation": false,
          "throughput": {
            "p50": 160,
            "p75": 141,
            "p90": 113.6,
            "p95": 94.4,
            "p99": 57.8
          }
        },
        {
          "provider": "InferenceNet",
          "tag": "inference-net/mxfp4/us",
          "tier": null,
          "rates": [
            0.99,
            0.03,
            2.97
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "c5eb3f80-f51a-49c2-9c74-34c0a2297916",
          "cacheHitRate": 0.9014954030152054,
          "streamCancellation": true,
          "throughput": {
            "p50": 131,
            "p75": 104,
            "p90": 81,
            "p95": 66,
            "p99": 43.24
          }
        },
        {
          "provider": "InferenceNet",
          "tag": "inference-net/mxfp4",
          "tier": null,
          "rates": [
            0.99,
            0.03,
            2.97
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "39107a0b-bfcd-4049-bc83-f16861884c09",
          "cacheHitRate": 0.8833073568695089,
          "streamCancellation": true,
          "throughput": {
            "p50": 133,
            "p75": 104.25,
            "p90": 86,
            "p95": 69,
            "p99": 51.54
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
          "cacheHitRate": 0.8923490487934099,
          "streamCancellation": true,
          "throughput": {
            "p50": 168,
            "p75": 129,
            "p90": 92,
            "p95": 66,
            "p99": 33.21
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
          "cacheHitRate": 0.7942086864642076,
          "streamCancellation": true,
          "throughput": {
            "p50": 123,
            "p75": 83,
            "p90": 46,
            "p95": 29,
            "p99": 12.13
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
          "cacheHitRate": 0.9680606587125961,
          "streamCancellation": false,
          "throughput": {
            "p50": 217,
            "p75": 196,
            "p90": 152,
            "p95": 122,
            "p99": 95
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
          "cacheHitRate": 0.9123683742195676,
          "streamCancellation": true,
          "throughput": {
            "p50": 135,
            "p75": 114,
            "p90": 92,
            "p95": 78,
            "p99": 51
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
          "cacheHitRate": 0.6435437262578975,
          "streamCancellation": true,
          "throughput": {
            "p50": 45,
            "p75": 33,
            "p90": 27.1,
            "p95": 24.55,
            "p99": 22.71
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
          "cacheHitRate": 0.8303670732739531,
          "streamCancellation": true,
          "throughput": {
            "p50": 248,
            "p75": 165,
            "p90": 90.4,
            "p95": 79.2,
            "p99": 66.64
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
          "cacheHitRate": 0.9029085191588075,
          "streamCancellation": false,
          "throughput": {
            "p50": 197,
            "p75": 88,
            "p90": 44,
            "p95": 31,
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
          "cacheHitRate": 0.9562268892994834,
          "streamCancellation": false,
          "throughput": {
            "p50": 146,
            "p75": 77.5,
            "p90": 37.4,
            "p95": 28,
            "p99": 18.88
          }
        }
      ]
    },
    {
      "id": "nvidia/nemotron-3-ultra-550b-a55b:free",
      "name": "Nemotron 3 Ultra (free)",
      "rank": 8,
      "volume": "3.95T",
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
          "cacheHitRate": 0.8597970354318275,
          "streamCancellation": true,
          "throughput": {
            "p50": 39,
            "p75": 28,
            "p90": 19,
            "p95": 14,
            "p99": 5
          }
        }
      ]
    },
    {
      "id": "z-ai/glm-5.3",
      "name": "GLM 5.3",
      "rank": 9,
      "volume": "2.83T",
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
          "cacheHitRate": 0.7217874791373772,
          "streamCancellation": true,
          "throughput": {
            "p50": 112,
            "p75": 93,
            "p90": 73.1,
            "p95": 59,
            "p99": 31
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
          "cacheHitRate": 0.8757194083700254,
          "streamCancellation": true,
          "throughput": {
            "p50": 58,
            "p75": 46.5,
            "p90": 37,
            "p95": 32,
            "p99": 20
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
          "cacheHitRate": 0.81215027666698,
          "streamCancellation": true,
          "throughput": {
            "p50": 112,
            "p75": 95,
            "p90": 77,
            "p95": 65,
            "p99": 36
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
          "cacheHitRate": 0.6687308408993121,
          "streamCancellation": true,
          "throughput": {
            "p50": 102,
            "p75": 70,
            "p90": 47,
            "p95": 37,
            "p99": 22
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
          "cacheHitRate": 0.9104100879044812,
          "streamCancellation": true,
          "throughput": {
            "p50": 94.5,
            "p75": 75,
            "p90": 63,
            "p95": 52.95,
            "p99": 26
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
          "cacheHitRate": 0.8380747537998106,
          "streamCancellation": true,
          "throughput": {
            "p50": 85,
            "p75": 71,
            "p90": 59,
            "p95": 49,
            "p99": 20.69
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
          "cacheHitRate": 0.9383484907752427,
          "streamCancellation": true,
          "throughput": {
            "p50": 118,
            "p75": 84,
            "p90": 41,
            "p95": 22.75,
            "p99": 14.7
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
          "cacheHitRate": 0.8524358257138158,
          "streamCancellation": false,
          "throughput": {
            "p50": 114,
            "p75": 66,
            "p90": 50,
            "p95": 39,
            "p99": 23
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
          "cacheHitRate": 0.8959978813018996,
          "streamCancellation": true,
          "throughput": {
            "p50": 65,
            "p75": 30,
            "p90": 15,
            "p95": 11,
            "p99": 4.4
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
          "cacheHitRate": 0.9208851350031431,
          "streamCancellation": false,
          "throughput": {
            "p50": 69,
            "p75": 47,
            "p90": 33,
            "p95": 29,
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
          "cacheHitRate": 0.8951510852274137,
          "streamCancellation": true,
          "throughput": {
            "p50": 158.5,
            "p75": 86,
            "p90": 47.3,
            "p95": 35.65,
            "p99": 21.93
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
          "cacheHitRate": 0.8745581541322909,
          "streamCancellation": true,
          "throughput": {
            "p50": 104,
            "p75": 52,
            "p90": 42,
            "p95": 37,
            "p99": 28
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
          "cacheHitRate": 0.903009039836091,
          "streamCancellation": false,
          "throughput": {
            "p50": 100,
            "p75": 95,
            "p90": 84,
            "p95": 70,
            "p99": 44.91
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
          "cacheHitRate": 0.858405244184515,
          "streamCancellation": true,
          "throughput": {
            "p50": 82,
            "p75": 67.25,
            "p90": 56,
            "p95": 48,
            "p99": 22.21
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
          "cacheHitRate": 0.7040795640111218,
          "streamCancellation": true,
          "throughput": {
            "p50": 114,
            "p75": 107,
            "p90": 89.8,
            "p95": 67.9,
            "p99": 44.58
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
          "cacheHitRate": 0.8832837976792619,
          "streamCancellation": false,
          "throughput": {
            "p50": 152,
            "p75": 91,
            "p90": 72,
            "p95": 63.55,
            "p99": 50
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
          "cacheHitRate": 0.8493400238173432,
          "streamCancellation": false,
          "throughput": {
            "p50": 57,
            "p75": 51,
            "p90": 38.8,
            "p95": 30,
            "p99": 16.16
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
          "streamCancellation": true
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
          "cacheHitRate": 0.7527354897896965,
          "streamCancellation": true,
          "throughput": {
            "p50": 95,
            "p75": 58,
            "p90": 47,
            "p95": 42,
            "p99": 26.06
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
          "cacheHitRate": 0.8499624795984203,
          "streamCancellation": true,
          "throughput": {
            "p50": 142,
            "p75": 79,
            "p90": 65,
            "p95": 59,
            "p99": 48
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
          "cacheHitRate": 0.947913758477509,
          "streamCancellation": true,
          "throughput": {
            "p50": 26,
            "p75": 19,
            "p90": 13,
            "p95": 11,
            "p99": 7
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
          "cacheHitRate": 0.6407121846338568,
          "streamCancellation": true,
          "throughput": {
            "p50": 109,
            "p75": 91,
            "p90": 77,
            "p95": 67,
            "p99": 44.26
          }
        },
        {
          "provider": "Inceptron",
          "tag": "inceptron/fp4",
          "tier": null,
          "rates": [
            0.8,
            0.0903,
            2.47
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "fcd269ed-cf26-4492-a7de-57bb66d6b3ea",
          "cacheHitRate": 0.9304072117046037,
          "streamCancellation": false,
          "throughput": {
            "p50": 129,
            "p75": 97,
            "p90": 58.8,
            "p95": 45,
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
          "endpointId": "09738197-8512-443b-bdda-03cfddd58fb9",
          "cacheHitRate": 0.9883228307475355,
          "streamCancellation": true,
          "throughput": {
            "p50": 74,
            "p75": 52,
            "p90": 29.5,
            "p95": 24,
            "p99": 19.25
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
          "cacheHitRate": 0.3220741632722336,
          "streamCancellation": true,
          "throughput": {
            "p50": 77,
            "p75": 65,
            "p90": 44,
            "p95": 40,
            "p99": 32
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
          "cacheHitRate": 0.7114800354875148,
          "streamCancellation": true,
          "throughput": {
            "p50": 127,
            "p75": 75,
            "p90": 67,
            "p95": 63,
            "p99": 54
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
          "cacheHitRate": 0.9224968974900741,
          "streamCancellation": true,
          "throughput": {
            "p50": 54,
            "p75": 35,
            "p90": 20,
            "p95": 16,
            "p99": 10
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
          "cacheHitRate": 0.673147711184521,
          "streamCancellation": false,
          "throughput": {
            "p50": 52,
            "p75": 37,
            "p90": 27,
            "p95": 20,
            "p99": 10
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
          "cacheHitRate": 0.27865179443433413,
          "streamCancellation": true,
          "throughput": {
            "p50": 69,
            "p75": 53,
            "p90": 47,
            "p95": 44.1,
            "p99": 24.82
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
          "cacheHitRate": 0.843323600950097,
          "streamCancellation": true,
          "throughput": {
            "p50": 146,
            "p75": 88,
            "p90": 75,
            "p95": 70,
            "p99": 59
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
          "cacheHitRate": 0.8924947248413715,
          "streamCancellation": true,
          "throughput": {
            "p50": 99,
            "p75": 86,
            "p90": 77,
            "p95": 69,
            "p99": 37.01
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
          "cacheHitRate": 0.0680246277360384,
          "streamCancellation": true,
          "throughput": {
            "p50": 74,
            "p75": 53,
            "p90": 40,
            "p95": 32,
            "p99": 17.74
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
          "cacheHitRate": 0.7858544141755094,
          "streamCancellation": false,
          "throughput": {
            "p50": 102,
            "p75": 75,
            "p90": 51,
            "p95": 43,
            "p99": 28.51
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
          "cacheHitRate": 0.6861110044211179,
          "streamCancellation": false,
          "throughput": {
            "p50": 128,
            "p75": 88.5,
            "p90": 71.6,
            "p95": 62.3,
            "p99": 43.06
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
          "cacheHitRate": 0.8571710883675625,
          "streamCancellation": true,
          "throughput": {
            "p50": 165,
            "p75": 103,
            "p90": 84,
            "p95": 69,
            "p99": 46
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
          "cacheHitRate": 0.7870100477684571,
          "streamCancellation": false,
          "throughput": {
            "p50": 80,
            "p75": 70,
            "p90": 53,
            "p95": 40.95,
            "p99": 10.79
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
          "cacheHitRate": 0.903894903136309,
          "streamCancellation": true,
          "throughput": {
            "p50": 151,
            "p75": 100,
            "p90": 73,
            "p95": 60,
            "p99": 40.48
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
          "cacheHitRate": 0.0314064914992272,
          "streamCancellation": true,
          "throughput": {
            "p50": 94,
            "p75": 59,
            "p90": 43,
            "p95": 37,
            "p99": 23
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
          "cacheHitRate": 0.8183163324886062,
          "streamCancellation": true,
          "throughput": {
            "p50": 163,
            "p75": 93,
            "p90": 66,
            "p95": 58,
            "p99": 43.72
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
          "cacheHitRate": 0.835788438982595,
          "streamCancellation": true,
          "throughput": {
            "p50": 83,
            "p75": 63,
            "p90": 48.5,
            "p95": 42,
            "p99": 30.35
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
          "cacheHitRate": 0.8831731833392821,
          "streamCancellation": true,
          "throughput": {
            "p50": 79,
            "p75": 63,
            "p90": 41,
            "p95": 32,
            "p99": 21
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
          "cacheHitRate": 0.6082861460488498,
          "streamCancellation": false,
          "throughput": {
            "p50": 176,
            "p75": 85,
            "p90": 66,
            "p95": 56.35,
            "p99": 31.29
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
          "cacheHitRate": 0.9204412250073185,
          "streamCancellation": true,
          "throughput": {
            "p50": 134.5,
            "p75": 87.75,
            "p90": 74,
            "p95": 67,
            "p99": 46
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
          "cacheHitRate": 0.9108184398805491,
          "streamCancellation": false,
          "throughput": {
            "p50": 125.5,
            "p75": 93.25,
            "p90": 52.1,
            "p95": 26.85,
            "p99": 7.94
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
          "cacheHitRate": 0.8449301709665983,
          "streamCancellation": false,
          "throughput": {
            "p50": 62,
            "p75": 38,
            "p90": 27,
            "p95": 18,
            "p99": 9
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
          "cacheHitRate": 0.33963341158428745,
          "streamCancellation": false,
          "throughput": {
            "p50": 133,
            "p75": 60,
            "p90": 41,
            "p95": 37,
            "p99": 23.65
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
          "cacheHitRate": 0.8264826602675748,
          "streamCancellation": true,
          "throughput": {
            "p50": 105,
            "p75": 65,
            "p90": 52,
            "p95": 46,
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
          "endpointId": "2389eed6-6f28-41ce-aa04-4633a4532648",
          "cacheHitRate": 0.9596484987714888,
          "streamCancellation": true,
          "throughput": {
            "p50": 141,
            "p75": 96,
            "p90": 63,
            "p95": 43.25,
            "p99": 18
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
          "cacheHitRate": 0.796616523463452,
          "streamCancellation": true,
          "throughput": {
            "p50": 389,
            "p75": 216,
            "p90": 134.4,
            "p95": 95.8,
            "p99": 26.16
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
          "cacheHitRate": 0.6051173545254566,
          "streamCancellation": true,
          "throughput": {
            "p50": 248,
            "p75": 150,
            "p90": 105.4,
            "p95": 81,
            "p99": 47.12
          }
        }
      ]
    },
    {
      "id": "nvidia/nemotron-3.5-super-vl:free",
      "name": "Nemotron 3.5 Super VL (free)",
      "rank": 10,
      "volume": "2.46T",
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
          "cacheHitRate": 0.8473964193512221,
          "streamCancellation": true,
          "throughput": {
            "p50": 98,
            "p75": 74,
            "p90": 49,
            "p95": 36,
            "p99": 17
          }
        }
      ]
    },
    {
      "id": "z-ai/glm-5.4",
      "name": "GLM 5.4",
      "rank": 11,
      "volume": "2.36T",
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
          "cacheHitRate": 0.9584796923539749,
          "streamCancellation": false,
          "throughput": {
            "p50": 176,
            "p75": 127,
            "p90": 92,
            "p95": 73,
            "p99": 37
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
          "cacheHitRate": 0.9668198861976183,
          "streamCancellation": false,
          "throughput": {
            "p50": 60,
            "p75": 39,
            "p90": 22,
            "p95": 17,
            "p99": 8.85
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
          "cacheHitRate": 0.9572117022095938,
          "streamCancellation": false,
          "throughput": {
            "p50": 71,
            "p75": 54,
            "p90": 44,
            "p95": 33.2,
            "p99": 28.68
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
          "cacheHitRate": 0.8925804865528469,
          "streamCancellation": false,
          "throughput": {
            "p50": 39,
            "p75": 31,
            "p90": 24,
            "p95": 18,
            "p99": 7.5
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
          "cacheHitRate": 0.9593017269026696,
          "streamCancellation": false,
          "throughput": {
            "p50": 85,
            "p75": 64,
            "p90": 43,
            "p95": 38,
            "p99": 24.9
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
          "cacheHitRate": 0.9654827663867559,
          "streamCancellation": false,
          "throughput": {
            "p50": 207,
            "p75": 141,
            "p90": 105.2,
            "p95": 84.6,
            "p99": 44.92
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
          "cacheHitRate": 0.9415329978826285,
          "streamCancellation": true,
          "throughput": {
            "p50": 174,
            "p75": 145,
            "p90": 106,
            "p95": 83,
            "p99": 46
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
          "cacheHitRate": 0.9387935843175558,
          "streamCancellation": true,
          "throughput": {
            "p50": 152,
            "p75": 109,
            "p90": 89,
            "p95": 81,
            "p99": 65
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
          "cacheHitRate": 0.9751394042026855,
          "streamCancellation": true,
          "throughput": {
            "p50": 85,
            "p75": 66,
            "p90": 49,
            "p95": 33,
            "p99": 17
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
          "cacheHitRate": 0.9270355627334482,
          "streamCancellation": true,
          "throughput": {
            "p50": 100,
            "p75": 64,
            "p90": 45,
            "p95": 39,
            "p99": 28.62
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
          "cacheHitRate": 0.9386667487068103,
          "streamCancellation": true,
          "throughput": {
            "p50": 79,
            "p75": 56,
            "p90": 41,
            "p95": 33,
            "p99": 18.45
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
          "cacheHitRate": 0.9525038336017452,
          "streamCancellation": false,
          "throughput": {
            "p50": 76,
            "p75": 61,
            "p90": 45,
            "p95": 38,
            "p99": 18
          },
          "write": 1.925
        }
      ]
    },
    {
      "id": "deepseek/deepseek-v4-flash-0731",
      "name": "DeepSeek V4 Flash 0731",
      "rank": 12,
      "volume": "2.14T",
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
          "cacheHitRate": 0.5110965456877637,
          "streamCancellation": true,
          "throughput": {
            "p50": 42,
            "p75": 27,
            "p90": 21,
            "p95": 18,
            "p99": 13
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
          "cacheHitRate": 0.5565813383011263,
          "streamCancellation": true,
          "throughput": {
            "p50": 204,
            "p75": 174,
            "p90": 96,
            "p95": 66,
            "p99": 25.4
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
          "cacheHitRate": 0.6015346606281784,
          "streamCancellation": true,
          "throughput": {
            "p50": 141,
            "p75": 94,
            "p90": 73,
            "p95": 61,
            "p99": 37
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
          "cacheHitRate": 0.6433714643223435,
          "streamCancellation": true,
          "throughput": {
            "p50": 185,
            "p75": 137,
            "p90": 103,
            "p95": 86,
            "p99": 46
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
          "cacheHitRate": 0.9242571822549475,
          "streamCancellation": true,
          "throughput": {
            "p50": 88,
            "p75": 67,
            "p90": 46,
            "p95": 36,
            "p99": 21.56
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
          "cacheHitRate": 0.7105686487697772,
          "streamCancellation": false,
          "throughput": {
            "p50": 93,
            "p75": 60,
            "p90": 38,
            "p95": 30,
            "p99": 21.68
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
          "cacheHitRate": 0.49106638005615244,
          "streamCancellation": true,
          "throughput": {
            "p50": 93,
            "p75": 77,
            "p90": 62,
            "p95": 52,
            "p99": 30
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
          "cacheHitRate": 0.8130733055326866,
          "streamCancellation": true,
          "throughput": {
            "p50": 204.5,
            "p75": 121,
            "p90": 76,
            "p95": 58,
            "p99": 40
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
          "cacheHitRate": 0.38827494320933537,
          "streamCancellation": true,
          "throughput": {
            "p50": 136,
            "p75": 108.5,
            "p90": 90,
            "p95": 78,
            "p99": 60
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
          "cacheHitRate": 0.7265810876559186,
          "streamCancellation": true,
          "throughput": {
            "p50": 171,
            "p75": 106,
            "p90": 67,
            "p95": 51.75,
            "p99": 32.75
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
          "cacheHitRate": 0.4942795571015221,
          "streamCancellation": true,
          "throughput": {
            "p50": 98.5,
            "p75": 66,
            "p90": 45,
            "p95": 38,
            "p99": 23.07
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
          "cacheHitRate": 0.7991449165361059,
          "streamCancellation": true,
          "throughput": {
            "p50": 191,
            "p75": 133,
            "p90": 88,
            "p95": 69,
            "p99": 41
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
          "cacheHitRate": 0.6621044269087816,
          "streamCancellation": true,
          "throughput": {
            "p50": 121,
            "p75": 104,
            "p90": 88,
            "p95": 77,
            "p99": 49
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
          "cacheHitRate": 0.7386344351605431,
          "streamCancellation": true,
          "throughput": {
            "p50": 187,
            "p75": 141.75,
            "p90": 106,
            "p95": 87,
            "p99": 55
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
          "cacheHitRate": 0.8118331340882635,
          "streamCancellation": false,
          "throughput": {
            "p50": 179,
            "p75": 115,
            "p90": 70,
            "p95": 51,
            "p99": 32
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
          "cacheHitRate": 0.6110134716592969,
          "streamCancellation": true,
          "throughput": {
            "p50": 104,
            "p75": 77,
            "p90": 57,
            "p95": 41.35,
            "p99": 21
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
          "cacheHitRate": 0.6943025307423659,
          "streamCancellation": true,
          "throughput": {
            "p50": 90,
            "p75": 73,
            "p90": 60,
            "p95": 53,
            "p99": 43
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
          "cacheHitRate": 0.5968305841569047,
          "streamCancellation": true,
          "throughput": {
            "p50": 97.5,
            "p75": 85,
            "p90": 69,
            "p95": 51.5,
            "p99": 46.75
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
          "cacheHitRate": 0.6879988611486396,
          "streamCancellation": false,
          "throughput": {
            "p50": 24,
            "p75": 22,
            "p90": 20,
            "p95": 18,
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
          "cacheHitRate": 0.9378718448481538,
          "streamCancellation": false,
          "throughput": {
            "p50": 110.5,
            "p75": 75,
            "p90": 47.6,
            "p95": 31.65,
            "p99": 27.93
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
          "cacheHitRate": 0.21322505498509872,
          "streamCancellation": false,
          "throughput": {
            "p50": 118,
            "p75": 95,
            "p90": 70,
            "p95": 57,
            "p99": 40.94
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
      "id": "deepseek/deepseek-v4-flash",
      "name": "DeepSeek V4 Flash 0423",
      "rank": 13,
      "volume": "1.67T",
      "endpoints": [
        {
          "provider": "Baidu",
          "tag": "baidu/fp8",
          "tier": null,
          "rates": [
            0.03374,
            0.006748,
            0.06748
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "fa22fe84-7ea9-49b0-a8eb-4d87ede9de31",
          "cacheHitRate": 0.6874735173499198,
          "streamCancellation": true,
          "throughput": {
            "p50": 95,
            "p75": 81,
            "p90": 66,
            "p95": 56,
            "p99": 41
          }
        },
        {
          "provider": "StreamLake",
          "tag": "streamlake/fp8",
          "tier": null,
          "rates": [
            0.03388,
            0.006776,
            0.06776
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "13515b01-fed6-4afb-a382-ca3b4d7d7b8b",
          "cacheHitRate": 0.6461380802672868,
          "streamCancellation": true,
          "throughput": {
            "p50": 93,
            "p75": 62,
            "p90": 46,
            "p95": 39,
            "p99": 27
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
          "cacheHitRate": 0.7076083760675718,
          "streamCancellation": true,
          "throughput": {
            "p50": 102,
            "p75": 76,
            "p90": 57,
            "p95": 47,
            "p99": 26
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
          "cacheHitRate": 0.822506168916438,
          "streamCancellation": true,
          "throughput": {
            "p50": 171,
            "p75": 126,
            "p90": 96,
            "p95": 81,
            "p99": 57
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
          "cacheHitRate": 0.7263733066080958,
          "streamCancellation": true,
          "throughput": {
            "p50": 151,
            "p75": 93,
            "p90": 62,
            "p95": 51.5,
            "p99": 38.3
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
          "cacheHitRate": 0.6490732725305159,
          "streamCancellation": true,
          "throughput": {
            "p50": 172,
            "p75": 132,
            "p90": 101.1,
            "p95": 85.55,
            "p99": 57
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
          "cacheHitRate": 0.4419338648989905,
          "streamCancellation": false,
          "throughput": {
            "p50": 101,
            "p75": 63.5,
            "p90": 48,
            "p95": 42,
            "p99": 34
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
          "cacheHitRate": 0.6322495772647128,
          "streamCancellation": true,
          "throughput": {
            "p50": 169,
            "p75": 127,
            "p90": 100,
            "p95": 86,
            "p99": 59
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
          "cacheHitRate": 0.4576580329953877,
          "streamCancellation": true,
          "throughput": {
            "p50": 116,
            "p75": 89,
            "p90": 66,
            "p95": 54,
            "p99": 35.63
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
          "cacheHitRate": 0.580932555284585,
          "streamCancellation": true,
          "throughput": {
            "p50": 121,
            "p75": 78,
            "p90": 51.1,
            "p95": 35.3,
            "p99": 20.82
          }
        }
      ]
    },
    {
      "id": "qwen/qwen4-35b-a3b",
      "name": "Qwen4 35B A3B",
      "rank": 14,
      "volume": "1.58T",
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
          "cacheHitRate": 0.1437145586540225,
          "streamCancellation": false,
          "throughput": {
            "p50": 106,
            "p75": 88,
            "p90": 66,
            "p95": 47,
            "p99": 15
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
          "cacheHitRate": 0.7737007089587977,
          "streamCancellation": true,
          "throughput": {
            "p50": 58,
            "p75": 32,
            "p90": 19,
            "p95": 14.4,
            "p99": 8.08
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
          "cacheHitRate": 0.8811830132219827,
          "streamCancellation": false,
          "throughput": {
            "p50": 109,
            "p75": 83,
            "p90": 57,
            "p95": 45,
            "p99": 26.91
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
            "p50": 250,
            "p75": 184,
            "p90": 96,
            "p95": 68,
            "p99": 36.25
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
          "cacheHitRate": 0.823012816742548,
          "streamCancellation": true,
          "throughput": {
            "p50": 226,
            "p75": 173,
            "p90": 133,
            "p95": 109,
            "p99": 49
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
          "cacheHitRate": 0.7612756055716245,
          "streamCancellation": true,
          "throughput": {
            "p50": 200,
            "p75": 140,
            "p90": 103,
            "p95": 83,
            "p99": 56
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
          "cacheHitRate": 0.6646168209302852,
          "streamCancellation": true,
          "throughput": {
            "p50": 152,
            "p75": 96,
            "p90": 62,
            "p95": 46,
            "p99": 21.36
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
          "cacheHitRate": 0.5215416663684597,
          "streamCancellation": true,
          "throughput": {
            "p50": 171,
            "p75": 139,
            "p90": 105,
            "p95": 83,
            "p99": 59.44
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
          "cacheHitRate": 0.8574987700863986,
          "streamCancellation": true,
          "throughput": {
            "p50": 108,
            "p75": 81,
            "p90": 59,
            "p95": 48,
            "p99": 30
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
          "cacheHitRate": 0.7408142856255754,
          "streamCancellation": false,
          "throughput": {
            "p50": 157,
            "p75": 118,
            "p90": 92,
            "p95": 78,
            "p99": 43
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
          "cacheHitRate": 0.7444933964398974,
          "streamCancellation": true,
          "throughput": {
            "p50": 114,
            "p75": 83,
            "p90": 64,
            "p95": 56,
            "p99": 43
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
          "cacheHitRate": 0.42580736380477696,
          "streamCancellation": true,
          "throughput": {
            "p50": 79,
            "p75": 62,
            "p90": 51,
            "p95": 44,
            "p99": 28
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
          "cacheHitRate": 0.877694278030128,
          "streamCancellation": false,
          "throughput": {
            "p50": 104,
            "p75": 74,
            "p90": 58,
            "p95": 52,
            "p99": 24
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
          "cacheHitRate": 0.5490484996830514,
          "streamCancellation": false,
          "throughput": {
            "p50": 218,
            "p75": 139,
            "p90": 108.5,
            "p95": 92,
            "p99": 69.15
          }
        }
      ]
    },
    {
      "id": "xiaomi/mimo-v2.6-flash",
      "name": "MiMo-V2.6-Flash",
      "rank": 15,
      "volume": "1.39T",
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
          "cacheHitRate": 0.9101166337468776,
          "streamCancellation": true,
          "throughput": {
            "p50": 39,
            "p75": 28,
            "p90": 19,
            "p95": 15,
            "p99": 10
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
          "cacheHitRate": 0.7706259447956186,
          "streamCancellation": true,
          "throughput": {
            "p50": 50,
            "p75": 34,
            "p90": 23,
            "p95": 17,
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
          "cacheHitRate": 0.957024779453663,
          "streamCancellation": false,
          "throughput": {
            "p50": 35,
            "p75": 28,
            "p90": 22,
            "p95": 18,
            "p99": 12
          }
        },
        {
          "provider": "Makora",
          "tag": "makora/fp8",
          "tier": null,
          "rates": [
            0.25,
            0.03,
            0.27
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "784c9d91-dce7-4a89-adc1-98960547e58e",
          "cacheHitRate": 0.6941086051462445,
          "streamCancellation": true,
          "throughput": {
            "p50": 244,
            "p75": 177,
            "p90": 129,
            "p95": 104,
            "p99": 65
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
          "cacheHitRate": 0.6336309265559174,
          "streamCancellation": true,
          "throughput": {
            "p50": 228,
            "p75": 114.75,
            "p90": 64.5,
            "p95": 51,
            "p99": 33.45
          }
        }
      ]
    },
    {
      "id": "thinkingmachines/inkling-2-small",
      "name": "Inkling 2 Small",
      "rank": 16,
      "volume": "1.29T",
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
          "cacheHitRate": 0.9826270005506059,
          "streamCancellation": false,
          "throughput": {
            "p50": 99,
            "p75": 67,
            "p90": 46,
            "p95": 37,
            "p99": 27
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
          "cacheHitRate": 0.9783384152201439,
          "streamCancellation": false,
          "throughput": {
            "p50": 203,
            "p75": 122,
            "p90": 78,
            "p95": 65.7,
            "p99": 32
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
          "cacheHitRate": 0.9731019896473835,
          "streamCancellation": true,
          "throughput": {
            "p50": 301,
            "p75": 190,
            "p90": 131,
            "p95": 100,
            "p99": 60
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
          "status": -2,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "bbdb95c2-f953-450c-b1f3-318e8d2f27ac",
          "cacheHitRate": 0.9551291205036465,
          "streamCancellation": true,
          "throughput": {
            "p50": 128,
            "p75": 83,
            "p90": 53,
            "p95": 39,
            "p99": 15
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
          "cacheHitRate": 0.9849805507188709,
          "streamCancellation": true,
          "throughput": {
            "p50": 409,
            "p75": 313,
            "p90": 177.6,
            "p95": 83,
            "p99": 42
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
          "cacheHitRate": 0.8406446517100623,
          "streamCancellation": true,
          "throughput": {
            "p50": 303,
            "p75": 216,
            "p90": 159,
            "p95": 130,
            "p99": 81.76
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
          "cacheHitRate": 0.955500111243076,
          "streamCancellation": true,
          "throughput": {
            "p50": 96,
            "p75": 66,
            "p90": 48,
            "p95": 40,
            "p99": 26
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
          "cacheHitRate": 0.9263712311836281,
          "streamCancellation": false,
          "throughput": {
            "p50": 398,
            "p75": 270,
            "p90": 195,
            "p95": 170.2,
            "p99": 72.02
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
          "cacheHitRate": 0.9849172656876347,
          "streamCancellation": true,
          "throughput": {
            "p50": 320,
            "p75": 193,
            "p90": 149,
            "p95": 137,
            "p99": 116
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
          "cacheHitRate": 0.10750827182489182,
          "streamCancellation": false,
          "throughput": {
            "p50": 60,
            "p75": 48,
            "p90": 12,
            "p95": 2,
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
          "cacheHitRate": 0.970490944991528,
          "streamCancellation": true,
          "throughput": {
            "p50": 226,
            "p75": 160,
            "p90": 120,
            "p95": 88.1,
            "p99": 54
          }
        }
      ]
    },
    {
      "id": "tencent/hy4",
      "name": "Hy4",
      "rank": 17,
      "volume": "1.26T",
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
          "cacheHitRate": 0.987537384410258,
          "streamCancellation": false,
          "throughput": {
            "p50": 36,
            "p75": 22,
            "p90": 14,
            "p95": 11,
            "p99": 8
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
          "cacheHitRate": 0.9410413001906497,
          "streamCancellation": true,
          "throughput": {
            "p50": 63,
            "p75": 44,
            "p90": 23,
            "p95": 15,
            "p99": 7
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
          "cacheHitRate": 0.9590153150693145,
          "streamCancellation": true,
          "throughput": {
            "p50": 91,
            "p75": 82,
            "p90": 75,
            "p95": 59,
            "p99": 37
          }
        }
      ]
    },
    {
      "id": "xiaomi/mimo-v2.6-pro",
      "name": "MiMo-V2.6-Pro",
      "rank": 18,
      "volume": "813B",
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
          "cacheHitRate": 0.5741420848613619,
          "streamCancellation": true,
          "throughput": {
            "p50": 44,
            "p75": 31,
            "p90": 21,
            "p95": 15,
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
          "cacheHitRate": 0.9157714707356073,
          "streamCancellation": false,
          "throughput": {
            "p50": 41,
            "p75": 35,
            "p90": 28,
            "p95": 23,
            "p99": 17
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
          "cacheHitRate": 0.8682798660951974,
          "streamCancellation": false,
          "throughput": {
            "p50": 167,
            "p75": 131,
            "p90": 97,
            "p95": 74.75,
            "p99": 38.2
          }
        }
      ]
    },
    {
      "id": "z-ai/glm-5.2",
      "name": "GLM 5.2",
      "rank": 19,
      "volume": "753B",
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
          "cacheHitRate": 0.6393877757961479,
          "streamCancellation": true,
          "throughput": {
            "p50": 91,
            "p75": 74,
            "p90": 59,
            "p95": 50,
            "p99": 35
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
          "cacheHitRate": 0.6575144155903483,
          "streamCancellation": true,
          "throughput": {
            "p50": 101,
            "p75": 75,
            "p90": 52,
            "p95": 35,
            "p99": 11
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
          "cacheHitRate": 0.6178848932871255,
          "streamCancellation": true,
          "throughput": {
            "p50": 101,
            "p75": 73,
            "p90": 46,
            "p95": 26,
            "p99": 8.95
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
          "cacheHitRate": 0.6307095162834438,
          "streamCancellation": true,
          "throughput": {
            "p50": 50,
            "p75": 36,
            "p90": 22,
            "p95": 16,
            "p99": 5
          }
        },
        {
          "provider": "StreamLake",
          "tag": "streamlake/fp8",
          "tier": null,
          "rates": [
            0.539,
            0.1001,
            1.694
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "d3402db2-8df2-4611-8495-9c1c08ebc154",
          "cacheHitRate": 0.8876917342175314,
          "streamCancellation": true,
          "throughput": {
            "p50": 24,
            "p75": 20,
            "p90": 16,
            "p95": 15,
            "p99": 11
          }
        },
        {
          "provider": "Baidu",
          "tag": "baidu/fp8",
          "tier": null,
          "rates": [
            0.546,
            0.1014,
            1.716
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "515ff417-d0f5-4455-9f58-b5a82be6d842",
          "cacheHitRate": 0.8580980081683052,
          "streamCancellation": true,
          "throughput": {
            "p50": 55,
            "p75": 52,
            "p90": 47,
            "p95": 43,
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
          "endpointId": "6260c35a-6fd4-44be-98c0-3c3d4edbb56f",
          "cacheHitRate": 0.5300555373608709,
          "streamCancellation": true,
          "throughput": {
            "p50": 71,
            "p75": 55,
            "p90": 35.5,
            "p95": 23,
            "p99": 10.95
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
          "cacheHitRate": 0.4734182236855535,
          "streamCancellation": true,
          "throughput": {
            "p50": 338,
            "p75": 220,
            "p90": 137,
            "p95": 108,
            "p99": 61.91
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
          "cacheHitRate": 0.7809419108504186,
          "streamCancellation": false,
          "throughput": {
            "p50": 59,
            "p75": 54,
            "p90": 50,
            "p95": 45,
            "p99": 37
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
          "cacheHitRate": 0.7363745563156753,
          "streamCancellation": true,
          "throughput": {
            "p50": 91,
            "p75": 75.75,
            "p90": 57.1,
            "p95": 42,
            "p99": 35.11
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
          "cacheHitRate": 0.735953629024484,
          "streamCancellation": true,
          "throughput": {
            "p50": 75,
            "p75": 58,
            "p90": 43,
            "p95": 33.85,
            "p99": 18.94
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
          "cacheHitRate": 0.25328854471500156,
          "streamCancellation": true,
          "throughput": {
            "p50": 84.5,
            "p75": 60.25,
            "p90": 33.7,
            "p95": 25.85,
            "p99": 14.94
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
          "cacheHitRate": 0.4902344327883727,
          "streamCancellation": false,
          "throughput": {
            "p50": 54.5,
            "p75": 40,
            "p90": 36,
            "p95": 35,
            "p99": 30.02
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
          "cacheHitRate": 0.35254336011649373,
          "streamCancellation": false,
          "throughput": {
            "p50": 75.5,
            "p75": 54.5,
            "p90": 45.8,
            "p95": 40,
            "p99": 30.42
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
          "cacheHitRate": 0.6328202693903292,
          "streamCancellation": false,
          "throughput": {
            "p50": 107,
            "p75": 57,
            "p90": 40,
            "p95": 33,
            "p99": 23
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
          "cacheHitRate": 0.7746708708368945,
          "streamCancellation": true,
          "throughput": {
            "p50": 116,
            "p75": 99,
            "p90": 84,
            "p95": 73,
            "p99": 42.36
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
          "cacheHitRate": 0.7497806221317493,
          "streamCancellation": true,
          "throughput": {
            "p50": 151,
            "p75": 102,
            "p90": 49,
            "p95": 34,
            "p99": 19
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
          "cacheHitRate": 0.711788299371188,
          "streamCancellation": true,
          "throughput": {
            "p50": 108,
            "p75": 95,
            "p90": 81,
            "p95": 70,
            "p99": 40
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
          "cacheHitRate": 0.6427466325624343,
          "streamCancellation": true,
          "throughput": {
            "p50": 112,
            "p75": 66,
            "p90": 44,
            "p95": 34,
            "p99": 20.75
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
          "cacheHitRate": 0.7849217486071788,
          "streamCancellation": true,
          "throughput": {
            "p50": 79,
            "p75": 61,
            "p90": 43,
            "p95": 33,
            "p99": 17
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
          "cacheHitRate": 0.8648814653715348,
          "streamCancellation": true,
          "throughput": {
            "p50": 70,
            "p75": 60,
            "p90": 51,
            "p95": 41,
            "p99": 28.71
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
          "cacheHitRate": 0.683998549731394,
          "streamCancellation": true,
          "throughput": {
            "p50": 199,
            "p75": 159,
            "p90": 125,
            "p95": 107,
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
          "cacheHitRate": 0.3544432509635603,
          "streamCancellation": true,
          "throughput": {
            "p50": 294,
            "p75": 217.25,
            "p90": 173.3,
            "p95": 140.3,
            "p99": 68.3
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
          "cacheHitRate": 0.18433677652978678,
          "streamCancellation": false,
          "throughput": {
            "p50": 128,
            "p75": 116,
            "p90": 104,
            "p95": 90.2,
            "p99": 23.92
          }
        }
      ]
    },
    {
      "id": "qwen/qwen3.8-27b",
      "name": "Qwen3.8 27B",
      "rank": 20,
      "volume": "694B",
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
          "cacheHitRate": 0.23434204733083852,
          "streamCancellation": false,
          "throughput": {
            "p50": 45,
            "p75": 34,
            "p90": 26,
            "p95": 21,
            "p99": 13.82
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
          "cacheHitRate": 0.8430772299970536,
          "streamCancellation": true,
          "throughput": {
            "p50": 121,
            "p75": 70,
            "p90": 48,
            "p95": 40,
            "p99": 29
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
          "cacheHitRate": 0.9133214932836562,
          "streamCancellation": true,
          "throughput": {
            "p50": 126,
            "p75": 85,
            "p90": 64,
            "p95": 49,
            "p99": 35
          }
        },
        {
          "provider": "PrimeIntellect",
          "tag": "primeintellect/flex",
          "tier": "flex",
          "rates": [
            0.056,
            0.047,
            1.815
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "3b527ad0-c5e2-4b70-a913-8774d5b1a887",
          "cacheHitRate": 0.8723060704236513,
          "streamCancellation": false,
          "throughput": {
            "p50": 144,
            "p75": 127.25,
            "p90": 106.7,
            "p95": 75.5,
            "p99": 16.93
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
          "cacheHitRate": 0.686185410060491,
          "streamCancellation": true,
          "throughput": {
            "p50": 37,
            "p75": 31,
            "p90": 24,
            "p95": 19,
            "p99": 8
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
          "cacheHitRate": 0.7699612898488122,
          "streamCancellation": true,
          "throughput": {
            "p50": 210,
            "p75": 139,
            "p90": 84,
            "p95": 56,
            "p99": 24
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
          "cacheHitRate": 0.8807619443684542,
          "streamCancellation": false,
          "throughput": {
            "p50": 105,
            "p75": 74,
            "p90": 53,
            "p95": 43,
            "p99": 26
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
          "cacheHitRate": 0.9302234284852869,
          "streamCancellation": false,
          "throughput": {
            "p50": 70,
            "p75": 49.75,
            "p90": 38,
            "p95": 35,
            "p99": 28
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
          "cacheHitRate": 0.9524022977469168,
          "streamCancellation": false,
          "throughput": {
            "p50": 105,
            "p75": 76,
            "p90": 54,
            "p95": 42,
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
          "cacheHitRate": 0.5728336533162383,
          "streamCancellation": true,
          "throughput": {
            "p50": 58,
            "p75": 51,
            "p90": 45,
            "p95": 42,
            "p99": 34.03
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
          "cacheHitRate": 0.0010887760795895314,
          "streamCancellation": true,
          "throughput": {
            "p50": 40,
            "p75": 28,
            "p90": 22.9,
            "p95": 21,
            "p99": 15.72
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
          "cacheHitRate": 0.8951446955526674,
          "streamCancellation": true,
          "throughput": {
            "p50": 138,
            "p75": 102,
            "p90": 75.4,
            "p95": 61,
            "p99": 35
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
          "cacheHitRate": 0.962606990820814,
          "streamCancellation": true,
          "throughput": {
            "p50": 152,
            "p75": 124,
            "p90": 102,
            "p95": 88,
            "p99": 52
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
          "cacheHitRate": 0.4124899739357571,
          "streamCancellation": true,
          "throughput": {
            "p50": 35,
            "p75": 30,
            "p90": 25,
            "p95": 22,
            "p99": 18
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
          "cacheHitRate": 0.6687163459337957,
          "streamCancellation": false,
          "throughput": {
            "p50": 108,
            "p75": 55,
            "p90": 21,
            "p95": 11,
            "p99": 5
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
          "cacheHitRate": 0.8849500693560676,
          "streamCancellation": true,
          "throughput": {
            "p50": 71,
            "p75": 43.5,
            "p90": 22.4,
            "p95": 17,
            "p99": 13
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
          "cacheHitRate": 0.8122488793415241,
          "streamCancellation": true,
          "throughput": {
            "p50": 73,
            "p75": 60,
            "p90": 53.6,
            "p95": 50.8,
            "p99": 45.36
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
            "p75": 17,
            "p90": 11,
            "p95": 9,
            "p99": 5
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
          "cacheHitRate": 0.814793538153232,
          "streamCancellation": false,
          "throughput": {
            "p50": 65,
            "p75": 48,
            "p90": 37.6,
            "p95": 25,
            "p99": 18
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
          "endpointId": "7aee02e0-9124-4a32-9f39-9ec7c0b79567",
          "cacheHitRate": 0.9910213054041188,
          "streamCancellation": false,
          "throughput": {
            "p50": 114,
            "p75": 63,
            "p90": 40,
            "p95": 33.6,
            "p99": 22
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
          "cacheHitRate": 0.15222456807337068,
          "streamCancellation": false,
          "throughput": {
            "p50": 173.5,
            "p75": 131,
            "p90": 102.5,
            "p95": 69.25,
            "p99": 40.65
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
            "p50": 37,
            "p75": 27,
            "p90": 16,
            "p95": 9,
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
          "cacheHitRate": 0.24880637860312976,
          "streamCancellation": true,
          "throughput": {
            "p50": 2030,
            "p75": 1692.5,
            "p90": 697.2,
            "p95": 413.2,
            "p99": 181.72
          }
        }
      ]
    },
    {
      "id": "qwen/qwen3.8-flash",
      "name": "Qwen3.8 Flash",
      "rank": 21,
      "volume": "679B",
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
          "cacheHitRate": 0.37162167102422433,
          "streamCancellation": false,
          "throughput": {
            "p50": 27,
            "p75": 23,
            "p90": 18,
            "p95": 16,
            "p99": 10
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
          "cacheHitRate": 0.8302743804434407,
          "streamCancellation": true,
          "throughput": {
            "p50": 38,
            "p75": 33,
            "p90": 23,
            "p95": 20,
            "p99": 13.02
          }
        },
        {
          "provider": "Alibaba",
          "tag": "alibaba",
          "tier": null,
          "rates": [
            0.15,
            0.018584,
            0.507078
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "logs",
          "endpointId": "84b1e4a7-5aed-4464-818f-1994f0b4ee18",
          "cacheHitRate": 0.8076703516224353,
          "streamCancellation": false,
          "throughput": {
            "p50": 76,
            "p75": 64,
            "p90": 50,
            "p95": 42,
            "p99": 24
          },
          "write": 0.234955
        }
      ]
    },
    {
      "id": "deepseek/deepseek-v4-pro-0813",
      "name": "DeepSeek V4 Pro 0813",
      "rank": 22,
      "volume": "672B",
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
          "cacheHitRate": 0.7426510326405678,
          "streamCancellation": true,
          "throughput": {
            "p50": 46,
            "p75": 40,
            "p90": 28,
            "p95": 25,
            "p99": 21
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
          "cacheHitRate": 0.6811406394132266,
          "streamCancellation": true,
          "throughput": {
            "p50": 88,
            "p75": 67,
            "p90": 50,
            "p95": 41,
            "p99": 23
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
          "cacheHitRate": 0.8191753277009276,
          "streamCancellation": true,
          "throughput": {
            "p50": 76,
            "p75": 58,
            "p90": 39,
            "p95": 35,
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
            0.77,
            0.274,
            4.3
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "9469918e-687e-4536-ad5e-cff40023919c",
          "cacheHitRate": 0.8184926473530886,
          "streamCancellation": true,
          "throughput": {
            "p50": 80,
            "p75": 64,
            "p90": 52,
            "p95": 45,
            "p99": 24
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
          "cacheHitRate": 0.7397659230893473,
          "streamCancellation": true,
          "throughput": {
            "p50": 50,
            "p75": 34,
            "p90": 25,
            "p95": 19,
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
          "cacheHitRate": 0.7539221154254289,
          "streamCancellation": false,
          "throughput": {
            "p50": 51,
            "p75": 39,
            "p90": 31,
            "p95": 27,
            "p99": 20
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
          "cacheHitRate": 0.8129887045938194,
          "streamCancellation": false,
          "throughput": {
            "p50": 39,
            "p75": 25,
            "p90": 20,
            "p95": 19,
            "p99": 16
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
          "cacheHitRate": 0.9123822977542828,
          "streamCancellation": true,
          "throughput": {
            "p50": 45.5,
            "p75": 33,
            "p90": 19,
            "p95": 12,
            "p99": 4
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
          "cacheHitRate": 0.660647911569959,
          "streamCancellation": true,
          "throughput": {
            "p50": 93,
            "p75": 65.5,
            "p90": 48,
            "p95": 37,
            "p99": 15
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
          "cacheHitRate": 0.5792352251910287,
          "streamCancellation": true,
          "throughput": {
            "p50": 69,
            "p75": 48.5,
            "p90": 38,
            "p95": 34,
            "p99": 29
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
          "cacheHitRate": 0.039073095115068165,
          "streamCancellation": false,
          "throughput": {
            "p50": 45,
            "p75": 37,
            "p90": 33,
            "p95": 32,
            "p99": 28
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
          "cacheHitRate": 0.8466317684345652,
          "streamCancellation": false,
          "throughput": {
            "p50": 46,
            "p75": 33,
            "p90": 23,
            "p95": 17.35,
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
          "cacheHitRate": 0.5615848064203076,
          "streamCancellation": true,
          "throughput": {
            "p50": 71,
            "p75": 62,
            "p90": 45,
            "p95": 40.2,
            "p99": 32.36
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
          "cacheHitRate": 0.7830492239550827,
          "streamCancellation": true,
          "throughput": {
            "p50": 82,
            "p75": 58,
            "p90": 45,
            "p95": 37,
            "p99": 12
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
          "cacheHitRate": 0.19525846958547177,
          "streamCancellation": false,
          "throughput": {
            "p50": 45,
            "p75": 39,
            "p90": 28,
            "p95": 25,
            "p99": 19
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
          "cacheHitRate": 0.8745475753852772,
          "streamCancellation": true,
          "throughput": {
            "p50": 62.5,
            "p75": 45.75,
            "p90": 21.9,
            "p95": 12.15,
            "p99": 7.23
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
          "cacheHitRate": 0.8983722791295283,
          "streamCancellation": true,
          "throughput": {
            "p50": 82,
            "p75": 73.25,
            "p90": 66,
            "p95": 56,
            "p99": 52
          }
        }
      ]
    },
    {
      "id": "moonshotai/kimi-k3",
      "name": "Kimi K3",
      "rank": 23,
      "volume": "672B",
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
          "cacheHitRate": 0.47037956010668003,
          "streamCancellation": true,
          "throughput": {
            "p50": 70,
            "p75": 50,
            "p90": 36.3,
            "p95": 23.65,
            "p99": 8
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
          "cacheHitRate": 0.2818856411083703,
          "streamCancellation": true,
          "throughput": {
            "p50": 71,
            "p75": 51,
            "p90": 40,
            "p95": 27.95,
            "p99": 14.38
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
          "cacheHitRate": 0.6816195805586904,
          "streamCancellation": true,
          "throughput": {
            "p50": 76,
            "p75": 54,
            "p90": 34,
            "p95": 21,
            "p99": 6.92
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
          "cacheHitRate": 0.8497758145305063,
          "streamCancellation": true,
          "throughput": {
            "p50": 86,
            "p75": 74,
            "p90": 62,
            "p95": 44,
            "p99": 35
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
          "cacheHitRate": 0.8993269597764713,
          "streamCancellation": true,
          "throughput": {
            "p50": 83,
            "p75": 61,
            "p90": 43,
            "p95": 32,
            "p99": 16.93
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
          "cacheHitRate": 0.6801340401407692,
          "streamCancellation": true,
          "throughput": {
            "p50": 109.5,
            "p75": 75,
            "p90": 50.8,
            "p95": 32.55,
            "p99": 13.57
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
          "cacheHitRate": 0.6454128782362446,
          "streamCancellation": true,
          "throughput": {
            "p50": 120,
            "p75": 81,
            "p90": 50.4,
            "p95": 26,
            "p99": 7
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
          "cacheHitRate": 0.9010352621315172,
          "streamCancellation": true,
          "throughput": {
            "p50": 56,
            "p75": 40,
            "p90": 23,
            "p95": 11,
            "p99": 2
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
          "cacheHitRate": 0.581633045645226,
          "streamCancellation": true,
          "throughput": {
            "p50": 39,
            "p75": 34,
            "p90": 24.2,
            "p95": 23,
            "p99": 13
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
          "cacheHitRate": 0.6747603743000317,
          "streamCancellation": true,
          "throughput": {
            "p50": 83.5,
            "p75": 66.25,
            "p90": 42.6,
            "p95": 21.65,
            "p99": 6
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
          "cacheHitRate": 0.8020444514955837,
          "streamCancellation": true,
          "throughput": {
            "p50": 86,
            "p75": 65,
            "p90": 43,
            "p95": 24,
            "p99": 10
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
          "cacheHitRate": 0.8600996470793372,
          "streamCancellation": false,
          "throughput": {
            "p50": 72.5,
            "p75": 45,
            "p90": 31.7,
            "p95": 22.35,
            "p99": 13.87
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
          "cacheHitRate": 0.267606671201288,
          "streamCancellation": true,
          "throughput": {
            "p50": 48,
            "p75": 42,
            "p90": 32,
            "p95": 26.6,
            "p99": 16.08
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
          "cacheHitRate": 0.5743885816179101,
          "streamCancellation": true,
          "throughput": {
            "p50": 78.5,
            "p75": 61,
            "p90": 44,
            "p95": 35,
            "p99": 15.67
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
          "cacheHitRate": 0.14666831199919717,
          "streamCancellation": false,
          "throughput": {
            "p50": 120.5,
            "p75": 95,
            "p90": 66.9,
            "p95": 47,
            "p99": 28.58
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
          "cacheHitRate": 0.7537566053973924,
          "streamCancellation": false,
          "throughput": {
            "p50": 117.5,
            "p75": 99.25,
            "p90": 78.5,
            "p95": 66.65,
            "p99": 56.16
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
          "cacheHitRate": 0.6831302511667532,
          "streamCancellation": false,
          "throughput": {
            "p50": 34,
            "p75": 24,
            "p90": 19,
            "p95": 15,
            "p99": 10.94
          },
          "write": 3.75
        },
        {
          "provider": "Makora",
          "tag": "makora/fp4",
          "tier": null,
          "rates": [
            3,
            0.3,
            15
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "ef3af8e5-7a36-4eaa-af96-b68ca1dcdb68",
          "cacheHitRate": 0.3681156647158743,
          "streamCancellation": true,
          "throughput": {
            "p50": 35,
            "p75": 17.75,
            "p90": 9,
            "p95": 6,
            "p99": 3.07
          }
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
          "cacheHitRate": 0.591227939040341,
          "streamCancellation": true,
          "throughput": {
            "p50": 50,
            "p75": 33,
            "p90": 22,
            "p95": 18,
            "p99": 4.65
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
          "cacheHitRate": 0.79093104506346,
          "streamCancellation": true,
          "throughput": {
            "p50": 40,
            "p75": 29,
            "p90": 18.2,
            "p95": 14,
            "p99": 9.82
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
          "cacheHitRate": 0.3250104675316499,
          "streamCancellation": true,
          "throughput": {
            "p50": 66,
            "p75": 60,
            "p90": 51.2,
            "p95": 45,
            "p99": 32.02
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
          "cacheHitRate": 0.9924098886002343,
          "streamCancellation": true,
          "throughput": {
            "p50": 70,
            "p75": 61.5,
            "p90": 56,
            "p95": 50.3,
            "p99": 39.96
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
          "cacheHitRate": 0.472258882641818,
          "streamCancellation": true,
          "throughput": {
            "p50": 142,
            "p75": 89.75,
            "p90": 59.1,
            "p95": 51,
            "p99": 37.44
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
          "cacheHitRate": 0.5932077338706774,
          "streamCancellation": true,
          "throughput": {
            "p50": 30,
            "p75": 18,
            "p90": 8.7,
            "p95": 6.85,
            "p99": 5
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
          "cacheHitRate": 0.9017208867442221,
          "streamCancellation": false,
          "throughput": {
            "p50": 94,
            "p75": 64,
            "p90": 45,
            "p95": 36,
            "p99": 22.4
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
          "cacheHitRate": 0.39109469741615266,
          "streamCancellation": false,
          "throughput": {
            "p50": 80,
            "p75": 77,
            "p90": 71,
            "p95": 63,
            "p99": 25.8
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
          "cacheHitRate": 0.056852088904276205,
          "streamCancellation": true,
          "throughput": {
            "p50": 76,
            "p75": 65,
            "p90": 50.3,
            "p95": 43.3,
            "p99": 31.39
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
          "cacheHitRate": 0.6022855349008086,
          "streamCancellation": true,
          "throughput": {
            "p50": 104,
            "p75": 85,
            "p90": 66,
            "p95": 54,
            "p99": 30.36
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
          "cacheHitRate": 0.5323574333745598,
          "streamCancellation": true,
          "throughput": {
            "p50": 119,
            "p75": 98.5,
            "p90": 79,
            "p95": 71.5,
            "p99": 47.1
          }
        }
      ]
    },
    {
      "id": "google/gemma-4-31b-it",
      "name": "Gemma 4 31B",
      "rank": 24,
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
          "cacheHitRate": 0.31494533649663425,
          "streamCancellation": true,
          "throughput": {
            "p50": 46,
            "p75": 27,
            "p90": 18,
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
            "p50": 48,
            "p75": 41,
            "p90": 25,
            "p95": 17,
            "p99": 7.6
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
          "cacheHitRate": 0.21773223684189055,
          "streamCancellation": false,
          "throughput": {
            "p50": 175,
            "p75": 130,
            "p90": 82,
            "p95": 51,
            "p99": 19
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
          "cacheHitRate": 0.46132855366580816,
          "streamCancellation": true,
          "throughput": {
            "p50": 72,
            "p75": 56,
            "p90": 42,
            "p95": 34,
            "p99": 20
          }
        },
        {
          "provider": "Inferact vLLM",
          "tag": "inferact-vllm/nvfp4",
          "tier": null,
          "rates": [
            0.12,
            0.012,
            0.34
          ],
          "status": 0,
          "quantization": "nvfp4",
          "privacy": "private",
          "endpointId": "3c3aede2-98ca-44d7-bd33-bf64a1d63a70",
          "cacheHitRate": 0.26078038793214925,
          "streamCancellation": false,
          "throughput": {
            "p50": 80,
            "p75": 45.75,
            "p90": 27,
            "p95": 21,
            "p99": 11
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
          "cacheHitRate": 0.1922639446271102,
          "streamCancellation": true,
          "throughput": {
            "p50": 101,
            "p75": 77,
            "p90": 60,
            "p95": 50,
            "p99": 34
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
          "cacheHitRate": 0.26302191294302296,
          "streamCancellation": false,
          "throughput": {
            "p50": 86,
            "p75": 70,
            "p90": 55,
            "p95": 46,
            "p99": 30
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
          "cacheHitRate": 0.3675307135413251,
          "streamCancellation": true,
          "throughput": {
            "p50": 126,
            "p75": 96.75,
            "p90": 71,
            "p95": 56,
            "p99": 31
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
          "cacheHitRate": 0.46063156135956346,
          "streamCancellation": true,
          "throughput": {
            "p50": 53,
            "p75": 43,
            "p90": 34,
            "p95": 30,
            "p99": 19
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
          "cacheHitRate": 0.062450333908668616,
          "streamCancellation": false,
          "throughput": {
            "p50": 104,
            "p75": 82,
            "p90": 62,
            "p95": 50,
            "p99": 31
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
          "cacheHitRate": 0.21606035805804305,
          "streamCancellation": true,
          "throughput": {
            "p50": 139,
            "p75": 82,
            "p90": 44,
            "p95": 33.5,
            "p99": 23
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
          "cacheHitRate": 0.11307080942369872,
          "streamCancellation": true,
          "throughput": {
            "p50": 109,
            "p75": 80,
            "p90": 57,
            "p95": 43,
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
          "cacheHitRate": 0.28497194108949464,
          "streamCancellation": true,
          "throughput": {
            "p50": 37,
            "p75": 27,
            "p90": 18,
            "p95": 14,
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
            "p50": 44,
            "p75": 31,
            "p90": 22,
            "p95": 18,
            "p99": 11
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
          "cacheHitRate": 0.17669172716461892,
          "streamCancellation": true,
          "throughput": {
            "p50": 52,
            "p75": 46,
            "p90": 41.5,
            "p95": 37,
            "p99": 35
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
          "cacheHitRate": 0.34507259458342854,
          "streamCancellation": false,
          "throughput": {
            "p50": 85,
            "p75": 70,
            "p90": 59,
            "p95": 52,
            "p99": 39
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
            "p50": 50,
            "p75": 36,
            "p90": 26,
            "p95": 21,
            "p99": 14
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
            "p50": 31,
            "p75": 22,
            "p90": 12.2,
            "p95": 10,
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
          "cacheHitRate": 0.410205702329787,
          "streamCancellation": true,
          "throughput": {
            "p50": 152,
            "p75": 113,
            "p90": 82,
            "p95": 65,
            "p99": 47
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
          "status": -5,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "ad20736d-3f92-4cff-8034-294555a8f6a6",
          "cacheHitRate": 0,
          "streamCancellation": false,
          "throughput": {
            "p50": 31.5,
            "p75": 23.25,
            "p90": 7,
            "p95": 6.95,
            "p99": 3.59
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
          "cacheHitRate": 0.11548789323955681,
          "streamCancellation": false,
          "throughput": {
            "p50": 51,
            "p75": 42,
            "p90": 33,
            "p95": 25,
            "p99": 14.87
          }
        }
      ]
    },
    {
      "id": "openai/gpt-oss-120b",
      "name": "gpt-oss-120b",
      "rank": 25,
      "volume": "555B",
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
          "cacheHitRate": 0.8691114827077746,
          "streamCancellation": true,
          "throughput": {
            "p50": 95,
            "p75": 73,
            "p90": 47,
            "p95": 33,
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
          "cacheHitRate": 0.5469970799691473,
          "streamCancellation": true,
          "throughput": {
            "p50": 129,
            "p75": 105,
            "p90": 90,
            "p95": 83,
            "p99": 63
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
          "cacheHitRate": 0.28498218429258615,
          "streamCancellation": true,
          "throughput": {
            "p50": 130,
            "p75": 102,
            "p90": 84,
            "p95": 75,
            "p99": 60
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
          "cacheHitRate": 0.43622971984789916,
          "streamCancellation": true,
          "throughput": {
            "p50": 49,
            "p75": 33,
            "p90": 25,
            "p95": 21,
            "p99": 14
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
          "cacheHitRate": 0.5283923207731702,
          "streamCancellation": true,
          "throughput": {
            "p50": 246,
            "p75": 186,
            "p90": 144,
            "p95": 128,
            "p99": 95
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
          "cacheHitRate": 0.3915997529339098,
          "streamCancellation": true,
          "throughput": {
            "p50": 40,
            "p75": 32,
            "p90": 22,
            "p95": 18,
            "p99": 14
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
          "cacheHitRate": 0.648961600235488,
          "streamCancellation": false,
          "throughput": {
            "p50": 227,
            "p75": 207,
            "p90": 173,
            "p95": 147,
            "p99": 44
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
          "cacheHitRate": 0.4723433185125795,
          "streamCancellation": true,
          "throughput": {
            "p50": 318,
            "p75": 259.5,
            "p90": 199,
            "p95": 167,
            "p99": 111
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
          "cacheHitRate": 0.44828070189976577,
          "streamCancellation": true,
          "throughput": {
            "p50": 297,
            "p75": 233,
            "p90": 190.6,
            "p95": 165.8,
            "p99": 115.8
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
          "cacheHitRate": 0.2344125847975027,
          "streamCancellation": true,
          "throughput": {
            "p50": 118,
            "p75": 93.5,
            "p90": 79.2,
            "p95": 70.2,
            "p99": 59.06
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
          "cacheHitRate": 0.5101045594246392,
          "streamCancellation": false,
          "throughput": {
            "p50": 178,
            "p75": 137,
            "p90": 102,
            "p95": 81,
            "p99": 58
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
            "p50": 260,
            "p75": 145,
            "p90": 74,
            "p95": 42,
            "p99": 14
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
          "cacheHitRate": 0.6889458527407,
          "streamCancellation": false,
          "throughput": {
            "p50": 306,
            "p75": 269.5,
            "p90": 241,
            "p95": 221.8,
            "p99": 174.8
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
            "p50": 330.5,
            "p75": 245,
            "p90": 172.9,
            "p95": 139.9,
            "p99": 89.19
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
            "p50": 36,
            "p75": 30,
            "p90": 25,
            "p95": 21,
            "p99": 19.14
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
          "cacheHitRate": 0.34866785757037677,
          "streamCancellation": true,
          "throughput": {
            "p50": 153.5,
            "p75": 118,
            "p90": 104,
            "p95": 96.65,
            "p99": 68.53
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
            "p50": 235,
            "p75": 185,
            "p90": 150.2,
            "p95": 122.6,
            "p99": 115.12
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
          "cacheHitRate": 0.42052069718239715,
          "streamCancellation": false,
          "throughput": {
            "p50": 371,
            "p75": 299,
            "p90": 232,
            "p95": 190,
            "p99": 118.91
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
          "cacheHitRate": 0.5583384810330337,
          "streamCancellation": true,
          "throughput": {
            "p50": 964,
            "p75": 598.75,
            "p90": 351,
            "p95": 268,
            "p99": 172
          }
        }
      ]
    },
    {
      "id": "google/gemma-4-26b-a4b-it",
      "name": "Gemma 4 26B A4B",
      "rank": 26,
      "volume": "498B",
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
          "status": -2,
          "quantization": "fp4",
          "privacy": "logs",
          "endpointId": "e8770fd7-efc7-4854-828b-19d94bfb45d9",
          "cacheHitRate": 0.2339052796738629,
          "streamCancellation": true,
          "throughput": {
            "p50": 31,
            "p75": 23,
            "p90": 13,
            "p95": 9,
            "p99": 5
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
          "cacheHitRate": 0.1599836421812128,
          "streamCancellation": false,
          "throughput": {
            "p50": 84,
            "p75": 69,
            "p90": 52,
            "p95": 36.55,
            "p99": 14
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
          "cacheHitRate": 0.43707788769638645,
          "streamCancellation": true,
          "throughput": {
            "p50": 94,
            "p75": 75,
            "p90": 57,
            "p95": 47,
            "p99": 33
          }
        },
        {
          "provider": "NextBit",
          "tag": "nextbit/fp4",
          "tier": null,
          "rates": [
            0.0675,
            0.03375,
            0.2025
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "e22ce918-7adb-4e4f-b2e2-c6c5b3066b69",
          "cacheHitRate": 0.4036277334682802,
          "streamCancellation": false,
          "throughput": {
            "p50": 115,
            "p75": 92,
            "p90": 75,
            "p95": 66,
            "p99": 51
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
          "cacheHitRate": 0.2574076210706666,
          "streamCancellation": true,
          "throughput": {
            "p50": 86,
            "p75": 69,
            "p90": 58,
            "p95": 52,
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
            "p50": 90,
            "p75": 71,
            "p90": 52,
            "p95": 46,
            "p99": 36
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
          "cacheHitRate": 0.3647358924020587,
          "streamCancellation": true,
          "throughput": {
            "p50": 157,
            "p75": 123,
            "p90": 96,
            "p95": 86,
            "p99": 69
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
          "cacheHitRate": 0.41249163216083723,
          "streamCancellation": true,
          "throughput": {
            "p50": 119,
            "p75": 100,
            "p90": 87,
            "p95": 81,
            "p99": 59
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
          "cacheHitRate": 0.03611730882886349,
          "streamCancellation": true,
          "throughput": {
            "p50": 50,
            "p75": 46,
            "p90": 43,
            "p95": 40,
            "p99": 34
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
          "cacheHitRate": 0.007794876794162838,
          "streamCancellation": false,
          "throughput": {
            "p50": 116,
            "p75": 84,
            "p90": 56,
            "p95": 42,
            "p99": 16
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
          "cacheHitRate": 0.022221239626200144,
          "streamCancellation": false,
          "throughput": {
            "p50": 101,
            "p75": 79,
            "p90": 63,
            "p95": 46.6,
            "p99": 31.44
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
          "cacheHitRate": 0.2245696760345276,
          "streamCancellation": true,
          "throughput": {
            "p50": 97,
            "p75": 75,
            "p90": 60,
            "p95": 50,
            "p99": 36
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
          "cacheHitRate": 0.18208174362531748,
          "streamCancellation": false,
          "throughput": {
            "p50": 89.5,
            "p75": 57.25,
            "p90": 41.1,
            "p95": 32.05,
            "p99": 25.43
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
          "cacheHitRate": 0.40253979856491107,
          "streamCancellation": false,
          "throughput": {
            "p50": 27,
            "p75": 19,
            "p90": 14,
            "p95": 12,
            "p99": 9
          }
        }
      ]
    },
    {
      "id": "baidu/ernie-5.5-flash-preview:free",
      "name": "ERNIE-5.5-Flash-Preview (free)",
      "rank": 27,
      "volume": "494B",
      "endpoints": []
    },
    {
      "id": "deepseek/deepseek-v4-pro",
      "name": "DeepSeek V4 Pro 0423",
      "rank": 28,
      "volume": "461B",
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
          "cacheHitRate": 0.8504150077490762,
          "streamCancellation": true,
          "throughput": {
            "p50": 59,
            "p75": 51,
            "p90": 40,
            "p95": 34,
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
          "endpointId": "b3598fb1-4093-4373-93ec-4c671abaf943",
          "cacheHitRate": 0.8662844291718583,
          "streamCancellation": true,
          "throughput": {
            "p50": 43,
            "p75": 39,
            "p90": 34,
            "p95": 30,
            "p99": 23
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
          "cacheHitRate": 0.8687141266397684,
          "streamCancellation": true,
          "throughput": {
            "p50": 132,
            "p75": 97,
            "p90": 69,
            "p95": 55,
            "p99": 30.91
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
          "cacheHitRate": 0.8487312447107451,
          "streamCancellation": false,
          "throughput": {
            "p50": 36,
            "p75": 31,
            "p90": 26,
            "p95": 24,
            "p99": 21.95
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
          "cacheHitRate": 0.6331777409984032,
          "streamCancellation": true,
          "throughput": {
            "p50": 53.5,
            "p75": 43.75,
            "p90": 37,
            "p95": 35.75,
            "p99": 34.1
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
          "cacheHitRate": 0.7413914278463987,
          "streamCancellation": true,
          "throughput": {
            "p50": 71,
            "p75": 55,
            "p90": 43,
            "p95": 35,
            "p99": 22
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
          "cacheHitRate": 0.8905719287919475,
          "streamCancellation": false,
          "throughput": {
            "p50": 40,
            "p75": 37,
            "p90": 33,
            "p95": 28.7,
            "p99": 21.94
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
          "cacheHitRate": 0.39523296186311646,
          "streamCancellation": false,
          "throughput": {
            "p50": 104,
            "p75": 96,
            "p90": 62.5,
            "p95": 49.25,
            "p99": 36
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
          "cacheHitRate": 0.8444932844510576,
          "streamCancellation": true,
          "throughput": {
            "p50": 123,
            "p75": 87,
            "p90": 66,
            "p95": 45.8,
            "p99": 17.38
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
          "cacheHitRate": 0.785761153038128,
          "streamCancellation": true,
          "throughput": {
            "p50": 70,
            "p75": 57,
            "p90": 45.9,
            "p95": 39,
            "p99": 25.29
          }
        }
      ]
    },
    {
      "id": "nvidia/nemotron-3.5-lightning:free",
      "name": "Nemotron 3.5 Lightning (free)",
      "rank": 29,
      "volume": "398B",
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
          "cacheHitRate": 0.7913603035259784,
          "streamCancellation": true,
          "throughput": {
            "p50": 104,
            "p75": 76,
            "p90": 50,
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
      "volume": "383B",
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
          "cacheHitRate": 0.39682395867380615,
          "streamCancellation": true,
          "throughput": {
            "p50": 47,
            "p75": 37,
            "p90": 29,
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
            "p75": 32,
            "p90": 27,
            "p95": 26,
            "p99": 24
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
            "p99": 19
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
          "cacheHitRate": 0.7145261790569889,
          "streamCancellation": false,
          "throughput": {
            "p50": 55,
            "p75": 41,
            "p90": 25,
            "p95": 17,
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
          "status": -2,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "0e9c6d0e-d8d9-4bdb-a33c-e54a7d3dfb4e",
          "cacheHitRate": 0.08671091786165004,
          "streamCancellation": true,
          "throughput": {
            "p50": 29,
            "p75": 20,
            "p90": 14,
            "p95": 11.65,
            "p99": 8
          }
        }
      ]
    },
    {
      "id": "minimax/minimax-m3",
      "name": "MiniMax M3",
      "rank": 31,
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
          "cacheHitRate": 0.9108844149092162,
          "streamCancellation": true,
          "throughput": {
            "p50": 66,
            "p75": 57,
            "p90": 43,
            "p95": 40.45,
            "p99": 29.69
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
          "cacheHitRate": 0.8253566962601231,
          "streamCancellation": true,
          "throughput": {
            "p50": 227,
            "p75": 159,
            "p90": 115,
            "p95": 91,
            "p99": 64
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
          "cacheHitRate": 0.7515457392277891,
          "streamCancellation": true,
          "throughput": {
            "p50": 71,
            "p75": 53,
            "p90": 39,
            "p95": 35,
            "p99": 19.89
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
          "cacheHitRate": 0.9377356477563139,
          "streamCancellation": true,
          "throughput": {
            "p50": 72,
            "p75": 45,
            "p90": 30,
            "p95": 26,
            "p99": 16.2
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
          "cacheHitRate": 0.9956439356817514,
          "streamCancellation": false,
          "throughput": {
            "p50": 35,
            "p75": 21,
            "p90": 17,
            "p95": 15,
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
          "cacheHitRate": 0.9208422753007579,
          "streamCancellation": true,
          "throughput": {
            "p50": 104,
            "p75": 71,
            "p90": 58,
            "p95": 53,
            "p99": 37.51
          }
        }
      ]
    },
    {
      "id": "thinkingmachines/inkling-2-mini",
      "name": "Inkling 2 Mini",
      "rank": 32,
      "volume": "332B",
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
          "cacheHitRate": 0.5211018779703236,
          "streamCancellation": true,
          "throughput": {
            "p50": 66,
            "p75": 48,
            "p90": 35.6,
            "p95": 20.95,
            "p99": 7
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
          "cacheHitRate": 0.32300965413143773,
          "streamCancellation": false,
          "throughput": {
            "p50": 54,
            "p75": 32,
            "p90": 24,
            "p95": 21.35,
            "p99": 8.57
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
          "cacheHitRate": 0.020109759954287536,
          "streamCancellation": false,
          "throughput": {
            "p50": 313,
            "p75": 190.25,
            "p90": 142.9,
            "p95": 95.35,
            "p99": 40.98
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
          "cacheHitRate": 0.4879926388834258,
          "streamCancellation": false,
          "throughput": {
            "p50": 105,
            "p75": 68,
            "p90": 44,
            "p95": 32,
            "p99": 19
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
          "cacheHitRate": 0.9609936921590352,
          "streamCancellation": false,
          "throughput": {
            "p50": 181,
            "p75": 129,
            "p90": 92.6,
            "p95": 79,
            "p99": 54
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
          "cacheHitRate": 0.8081846662036045,
          "streamCancellation": true,
          "throughput": {
            "p50": 168,
            "p75": 134,
            "p90": 108,
            "p95": 92,
            "p99": 40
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
          "cacheHitRate": 0.8604726011011067,
          "streamCancellation": true,
          "throughput": {
            "p50": 99.5,
            "p75": 64,
            "p90": 46,
            "p95": 37,
            "p99": 19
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
          "cacheHitRate": 0.3741450974465282,
          "streamCancellation": false,
          "throughput": {
            "p50": 445,
            "p75": 343.5,
            "p90": 279.5,
            "p95": 181,
            "p99": 115.77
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
          "cacheHitRate": 0.7340481236043014,
          "streamCancellation": false,
          "throughput": {
            "p50": 370,
            "p75": 224.5,
            "p90": 168.2,
            "p95": 134.95,
            "p99": 93.93
          }
        }
      ]
    },
    {
      "id": "deepseek/deepseek-v3.2",
      "name": "DeepSeek V3.2",
      "rank": 33,
      "volume": "312B",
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
          "cacheHitRate": 0.6352341990952217,
          "streamCancellation": false,
          "throughput": {
            "p50": 18,
            "p75": 16,
            "p90": 13,
            "p95": 11,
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
          "endpointId": "f270e10b-1d21-4345-9e4e-662ddb5ba441",
          "cacheHitRate": 0.7293984666090786,
          "streamCancellation": true,
          "throughput": {
            "p50": 33,
            "p75": 28,
            "p90": 23,
            "p95": 19,
            "p99": 14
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
          "cacheHitRate": 0.6391911392345025,
          "streamCancellation": true,
          "throughput": {
            "p50": 36,
            "p75": 31,
            "p90": 26,
            "p95": 23,
            "p99": 20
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
          "cacheHitRate": 0.5505069476047586,
          "streamCancellation": true,
          "throughput": {
            "p50": 40,
            "p75": 28,
            "p90": 19,
            "p95": 15,
            "p99": 8
          }
        }
      ]
    },
    {
      "id": "qwen/qwen3.6-35b-a3b",
      "name": "Qwen3.6 35B A3B",
      "rank": 34,
      "volume": "311B",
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
          "cacheHitRate": 0.0524084572066201,
          "streamCancellation": false,
          "throughput": {
            "p50": 47,
            "p75": 40,
            "p90": 33,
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
            0.448
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "3c1cf9fa-ff00-42ec-8ee8-01b7d47f1b91",
          "cacheHitRate": 0.012508169191188028,
          "streamCancellation": false,
          "throughput": {
            "p50": 148,
            "p75": 109,
            "p90": 67,
            "p95": 52,
            "p99": 37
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
          "cacheHitRate": 0.6451375662172227,
          "streamCancellation": false,
          "throughput": {
            "p50": 93,
            "p75": 73.5,
            "p90": 53,
            "p95": 41,
            "p99": 27.82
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
          "cacheHitRate": 0.1399222178464028,
          "streamCancellation": true,
          "throughput": {
            "p50": 132,
            "p75": 86,
            "p90": 61,
            "p95": 51,
            "p99": 32.3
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
          "cacheHitRate": 0.10198412779445838,
          "streamCancellation": true,
          "throughput": {
            "p50": 37,
            "p75": 28,
            "p90": 23,
            "p95": 21,
            "p99": 17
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
          "cacheHitRate": 0.6950478491161802,
          "streamCancellation": true,
          "throughput": {
            "p50": 147,
            "p75": 97,
            "p90": 68,
            "p95": 57,
            "p99": 38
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
          "cacheHitRate": 0.9165625535996751,
          "streamCancellation": false,
          "throughput": {
            "p50": 235,
            "p75": 114,
            "p90": 81,
            "p95": 69,
            "p99": 55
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
          "cacheHitRate": 0.6723735310613802,
          "streamCancellation": true,
          "throughput": {
            "p50": 75,
            "p75": 40,
            "p90": 27,
            "p95": 21,
            "p99": 12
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
          "cacheHitRate": 0.9708769363471674,
          "streamCancellation": false,
          "throughput": {
            "p50": 197,
            "p75": 94,
            "p90": 54.4,
            "p95": 24.4,
            "p99": 7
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
            "p50": 56,
            "p75": 44,
            "p90": 35,
            "p95": 31,
            "p99": 25
          }
        }
      ]
    },
    {
      "id": "recursive/flint-v1.1:free",
      "name": "Flint 1.1 (free)",
      "rank": 35,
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
          "cacheHitRate": 0.39319990297647267,
          "streamCancellation": false,
          "throughput": {
            "p50": 19,
            "p75": 14,
            "p90": 10,
            "p95": 7,
            "p99": 4
          }
        }
      ]
    },
    {
      "id": "mistralai/mistral-large-4-0",
      "name": "Mistral Large 4",
      "rank": 36,
      "volume": "166B",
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
          "cacheHitRate": 0.7655996161531601,
          "streamCancellation": false,
          "throughput": {
            "p50": 78,
            "p75": 63,
            "p90": 47,
            "p95": 36.4,
            "p99": 19
          }
        }
      ]
    },
    {
      "id": "nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free",
      "name": "Nemotron 3 Nano Omni (free)",
      "rank": 37,
      "volume": "165B",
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
          "cacheHitRate": 0.6743962201830456,
          "streamCancellation": true,
          "throughput": {
            "p50": 97,
            "p75": 75,
            "p90": 55,
            "p95": 43,
            "p99": 25
          }
        }
      ]
    },
    {
      "id": "openai/gpt-oss-20b",
      "name": "gpt-oss-20b",
      "rank": 38,
      "volume": "131B",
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
          "cacheHitRate": 0.14987843308175697,
          "streamCancellation": false,
          "throughput": {
            "p50": 94,
            "p75": 74,
            "p90": 59,
            "p95": 50,
            "p99": 27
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
          "cacheHitRate": 0.26428635677524726,
          "streamCancellation": true,
          "throughput": {
            "p50": 90,
            "p75": 70,
            "p90": 52.9,
            "p95": 40,
            "p99": 21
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
          "cacheHitRate": 0.5706199811485582,
          "streamCancellation": true,
          "throughput": {
            "p50": 60,
            "p75": 42.25,
            "p90": 37,
            "p95": 33,
            "p99": 20.25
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
          "cacheHitRate": 0.0973091915800412,
          "streamCancellation": true,
          "throughput": {
            "p50": 235,
            "p75": 201,
            "p90": 163,
            "p95": 139,
            "p99": 106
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
          "cacheHitRate": 0.5319041168270903,
          "streamCancellation": true,
          "throughput": {
            "p50": 86,
            "p75": 71,
            "p90": 60,
            "p95": 55,
            "p99": 46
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
          "cacheHitRate": 0.5290883711172821,
          "streamCancellation": true,
          "throughput": {
            "p50": 80,
            "p75": 70,
            "p90": 62,
            "p95": 58,
            "p99": 50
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
            "p50": 72,
            "p75": 49,
            "p90": 33,
            "p95": 26,
            "p99": 15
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
            "p50": 354,
            "p75": 315.5,
            "p90": 266,
            "p95": 213,
            "p99": 113.5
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
            "p50": 163,
            "p75": 128,
            "p90": 99,
            "p95": 84.2,
            "p99": 63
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
          "cacheHitRate": 0.4475760794205099,
          "streamCancellation": false,
          "throughput": {
            "p50": 597,
            "p75": 408,
            "p90": 258,
            "p95": 175,
            "p99": 109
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
          "cacheHitRate": 0.4697926990793672,
          "streamCancellation": false,
          "throughput": {
            "p50": 200.5,
            "p75": 141.75,
            "p90": 124.3,
            "p95": 97.95,
            "p99": 76.38
          }
        }
      ]
    },
    {
      "id": "inclusionai/ling-3.0-flash",
      "name": "Ling 3.0 Flash",
      "rank": 39,
      "volume": "117B",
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
          "cacheHitRate": 0.526166437183343,
          "streamCancellation": false,
          "throughput": {
            "p50": 136,
            "p75": 114,
            "p90": 89,
            "p95": 70,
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
          "cacheHitRate": 0.38919513381365883,
          "streamCancellation": true,
          "throughput": {
            "p50": 106,
            "p75": 83,
            "p90": 66,
            "p95": 57,
            "p99": 42
          }
        }
      ]
    },
    {
      "id": "moonshotai/kimi-k2.6",
      "name": "Kimi K2.6",
      "rank": 40,
      "volume": "94.8B",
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
          "cacheHitRate": 0.6048000991526392,
          "streamCancellation": true,
          "throughput": {
            "p50": 40,
            "p75": 35,
            "p90": 30,
            "p95": 25.6,
            "p99": 16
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
          "cacheHitRate": 0.7280232453941899,
          "streamCancellation": true,
          "throughput": {
            "p50": 126,
            "p75": 87,
            "p90": 64,
            "p95": 51,
            "p99": 36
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
          "cacheHitRate": 0.6296644920443951,
          "streamCancellation": true,
          "throughput": {
            "p50": 68,
            "p75": 49,
            "p90": 37,
            "p95": 31,
            "p99": 21.98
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
          "cacheHitRate": 0.7418647795252373,
          "streamCancellation": true,
          "throughput": {
            "p50": 22,
            "p75": 19,
            "p90": 16,
            "p95": 14,
            "p99": 9.57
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
          "streamCancellation": true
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
          "cacheHitRate": 0.7813740375855747,
          "streamCancellation": false,
          "throughput": {
            "p50": 22,
            "p75": 18,
            "p90": 15,
            "p95": 15,
            "p99": 12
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
          "cacheHitRate": 0.7168555545409009,
          "streamCancellation": true,
          "throughput": {
            "p50": 42,
            "p75": 34,
            "p90": 24,
            "p95": 20.25,
            "p99": 12.45
          }
        },
        {
          "provider": "Inceptron",
          "tag": "inceptron/int4",
          "tier": null,
          "rates": [
            0.9975,
            0.16,
            4.2
          ],
          "status": 0,
          "quantization": "int4",
          "privacy": "private",
          "endpointId": "9bdd7d54-5cfa-4fa8-988b-345ef4b9fd68",
          "cacheHitRate": 0.803497252515424,
          "streamCancellation": false,
          "throughput": {
            "p50": 97,
            "p75": 76.5,
            "p90": 59,
            "p95": 48,
            "p99": 30.54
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
          "cacheHitRate": 0.5065575646047816,
          "streamCancellation": true,
          "throughput": {
            "p50": 19,
            "p75": 15,
            "p90": 13,
            "p95": 11,
            "p99": 7.88
          }
        }
      ]
    },
    {
      "id": "stepfun/step-5",
      "name": "Step 5",
      "rank": 41,
      "volume": "81B",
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
          "cacheHitRate": 0.5332468980888353,
          "streamCancellation": true,
          "throughput": {
            "p50": 140,
            "p75": 93.25,
            "p90": 62.8,
            "p95": 41,
            "p99": 26.32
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
          "cacheHitRate": 0.13249476549824993,
          "streamCancellation": true,
          "throughput": {
            "p50": 88,
            "p75": 61,
            "p90": 42,
            "p95": 32,
            "p99": 19
          }
        }
      ]
    },
    {
      "id": "nvidia/nemotron-3.5-super-vl",
      "name": "Nemotron 3.5 Super VL",
      "rank": 42,
      "volume": "79B",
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
          "cacheHitRate": 0.7319584961316532,
          "streamCancellation": false,
          "throughput": {
            "p50": 19,
            "p75": 15,
            "p90": 11,
            "p95": 9,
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
          "cacheHitRate": 0.7799426469395728,
          "streamCancellation": true,
          "throughput": {
            "p50": 311,
            "p75": 239.5,
            "p90": 155,
            "p95": 119.5,
            "p99": 81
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
          "cacheHitRate": 0.6994901656108771,
          "streamCancellation": false,
          "throughput": {
            "p50": 124,
            "p75": 91,
            "p90": 74,
            "p95": 61.6,
            "p99": 51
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
          "cacheHitRate": 0.7339700458478361,
          "streamCancellation": true,
          "throughput": {
            "p50": 344,
            "p75": 253,
            "p90": 172.6,
            "p95": 133.8,
            "p99": 69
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
          "cacheHitRate": 0.27523815819639735,
          "streamCancellation": false,
          "throughput": {
            "p50": 333,
            "p75": 239,
            "p90": 143.6,
            "p95": 118.8,
            "p99": 97.4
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
          "cacheHitRate": 0.3175731493903216,
          "streamCancellation": true,
          "throughput": {
            "p50": 127,
            "p75": 68,
            "p90": 40.2,
            "p95": 29.3,
            "p99": 18.12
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
          "cacheHitRate": 0.2353924750941946,
          "streamCancellation": true,
          "throughput": {
            "p50": 355,
            "p75": 265.5,
            "p90": 197.9,
            "p95": 162,
            "p99": 99.37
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
          "cacheHitRate": 0.781893058308221,
          "streamCancellation": true,
          "throughput": {
            "p50": 377,
            "p75": 256,
            "p90": 161.9,
            "p95": 140.95,
            "p99": 66.03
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
            "p50": 334.5,
            "p75": 220.75,
            "p90": 117.8,
            "p95": 78,
            "p99": 35.78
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
          "cacheHitRate": 0,
          "streamCancellation": true,
          "throughput": {
            "p50": 169.5,
            "p75": 78.75,
            "p90": 56,
            "p95": 49,
            "p99": 35.39
          }
        }
      ]
    },
    {
      "id": "reflection/beam-1.0-501b-a23b",
      "name": "Beam 1.0 501B A23B",
      "rank": 43,
      "volume": "70.3B",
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
          "cacheHitRate": 0.9255904304195451,
          "streamCancellation": false,
          "throughput": {
            "p50": 202,
            "p75": 152,
            "p90": 113,
            "p95": 90.2,
            "p99": 71.12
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
          "cacheHitRate": 0.8912041498835974,
          "streamCancellation": true,
          "throughput": {
            "p50": 293.5,
            "p75": 244,
            "p90": 200,
            "p95": 149.3,
            "p99": 112.33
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
          "cacheHitRate": 0.8088131463750309,
          "streamCancellation": true,
          "throughput": {
            "p50": 171,
            "p75": 130,
            "p90": 105,
            "p95": 85,
            "p99": 45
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
          "cacheHitRate": 0.6054117245914415,
          "streamCancellation": true,
          "throughput": {
            "p50": 444,
            "p75": 359,
            "p90": 269.2,
            "p95": 193,
            "p99": 136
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
          "cacheHitRate": 0.920973011120128,
          "streamCancellation": true,
          "throughput": {
            "p50": 241,
            "p75": 197,
            "p90": 156.3,
            "p95": 145.3,
            "p99": 92.71
          }
        }
      ]
    },
    {
      "id": "qwen/qwen3.5-9b",
      "name": "Qwen3.5-9B",
      "rank": 44,
      "volume": "66.5B",
      "endpoints": [
        {
          "provider": "PrimeIntellect",
          "tag": "primeintellect/flex",
          "tier": "flex",
          "rates": [
            0.039,
            0.035,
            0.057
          ],
          "status": 0,
          "quantization": "bf16",
          "privacy": "private",
          "endpointId": "ce2f31de-296c-48f7-bb11-cd4cf51abc12",
          "cacheHitRate": 0.006365520099461251,
          "streamCancellation": false,
          "throughput": {
            "p50": 26,
            "p75": 15,
            "p90": 10,
            "p95": 9,
            "p99": 6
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
          "cacheHitRate": 0.40820802530324357,
          "streamCancellation": false,
          "throughput": {
            "p50": 72,
            "p75": 54,
            "p90": 38,
            "p95": 29.85,
            "p99": 16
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
            "p50": 48,
            "p75": 39.75,
            "p90": 28,
            "p95": 23.55,
            "p99": 17.13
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
          "cacheHitRate": 0.4411377058255746,
          "streamCancellation": false,
          "throughput": {
            "p50": 172,
            "p75": 119,
            "p90": 75.1,
            "p95": 47,
            "p99": 19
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
          "cacheHitRate": 0.0005161385200985075,
          "streamCancellation": false,
          "throughput": {
            "p50": 26,
            "p75": 18,
            "p90": 13,
            "p95": 11,
            "p99": 7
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
            "p50": 75,
            "p75": 70,
            "p90": 64,
            "p95": 59,
            "p99": 38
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
          "cacheHitRate": 0.5442100801070757,
          "streamCancellation": true,
          "throughput": {
            "p50": 83,
            "p75": 67,
            "p90": 54,
            "p95": 41.3,
            "p99": 25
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
            "p50": 69,
            "p75": 62,
            "p90": 54,
            "p95": 49,
            "p99": 31.59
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
          "cacheHitRate": 0.3450808144635145,
          "streamCancellation": false,
          "throughput": {
            "p50": 189,
            "p75": 140,
            "p90": 100,
            "p95": 82,
            "p99": 45.73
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
          "cacheHitRate": 0.9224648624689612,
          "streamCancellation": true,
          "throughput": {
            "p50": 128,
            "p75": 108,
            "p90": 91,
            "p95": 79,
            "p99": 50.17
          }
        }
      ]
    },
    {
      "id": "inclusionai/ling-3.1-flash",
      "name": "Ling 3.1 Flash",
      "rank": 45,
      "volume": "62.9B",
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
          "cacheHitRate": 0.8727694354767411,
          "streamCancellation": false,
          "throughput": {
            "p50": 58,
            "p75": 48,
            "p90": 34,
            "p95": 24,
            "p99": 10.09
          }
        }
      ]
    },
    {
      "id": "liquid/lfm-3-1.7b:free",
      "name": "LFM3-1.7B (free)",
      "rank": 46,
      "volume": "52.8B",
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
          "cacheHitRate": 0.4373085648550822,
          "streamCancellation": true,
          "throughput": {
            "p50": 232,
            "p75": 185,
            "p90": 119,
            "p95": 84,
            "p99": 38
          }
        }
      ]
    },
    {
      "id": "moonshotai/kimi-k2.7-code",
      "name": "Kimi K2.7 Code",
      "rank": 47,
      "volume": "49.6B",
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
          "cacheHitRate": 0.660944249792009,
          "streamCancellation": true,
          "throughput": {
            "p50": 127,
            "p75": 99.75,
            "p90": 82,
            "p95": 74.55,
            "p99": 57.44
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
          "cacheHitRate": 0.8215717415786701,
          "streamCancellation": false,
          "throughput": {
            "p50": 66,
            "p75": 47,
            "p90": 33,
            "p95": 27,
            "p99": 12.6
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
          "cacheHitRate": 0.9239178554957707,
          "streamCancellation": false,
          "throughput": {
            "p50": 20,
            "p75": 13,
            "p90": 11.8,
            "p95": 10.9,
            "p99": 9.94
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
          "cacheHitRate": 0.8613086100562872,
          "streamCancellation": false,
          "throughput": {
            "p50": 82,
            "p75": 76.25,
            "p90": 68.6,
            "p95": 62.6,
            "p99": 44.42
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
          "cacheHitRate": 0.8812890074424546,
          "streamCancellation": true,
          "throughput": {
            "p50": 67,
            "p75": 53.5,
            "p90": 40.2,
            "p95": 24.3,
            "p99": 21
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
          "cacheHitRate": 0.8689738843654448,
          "streamCancellation": true,
          "throughput": {
            "p50": 144,
            "p75": 123.75,
            "p90": 92.5,
            "p95": 70.25,
            "p99": 39.55
          }
        }
      ]
    },
    {
      "id": "meta/muse-spark-open",
      "name": "Muse Spark Open",
      "rank": 48,
      "volume": "49B",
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
          "cacheHitRate": 0.36688528508263213,
          "streamCancellation": true,
          "throughput": {
            "p50": 255,
            "p75": 220.5,
            "p90": 189,
            "p95": 175,
            "p99": 137.5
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
          "cacheHitRate": 0.9151121087046358,
          "streamCancellation": true,
          "throughput": {
            "p50": 214.5,
            "p75": 174,
            "p90": 138.8,
            "p95": 124.5,
            "p99": 67.37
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
          "cacheHitRate": 0.28275930099326946,
          "streamCancellation": false,
          "throughput": {
            "p50": 118,
            "p75": 83,
            "p90": 60,
            "p95": 48.4,
            "p99": 28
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
          "cacheHitRate": 0.8821008271715516,
          "streamCancellation": true,
          "throughput": {
            "p50": 162.5,
            "p75": 121.25,
            "p90": 90.9,
            "p95": 71.65,
            "p99": 41.3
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
          "cacheHitRate": 0.8642080450501652,
          "streamCancellation": true,
          "throughput": {
            "p50": 160,
            "p75": 111,
            "p90": 67,
            "p95": 44,
            "p99": 26.91
          }
        }
      ]
    },
    {
      "id": "nvidia/nemotron-3-ultra-550b-a55b",
      "name": "Nemotron 3 Ultra",
      "rank": 49,
      "volume": "48.7B",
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
          "cacheHitRate": 0.8141803265252447,
          "streamCancellation": false,
          "throughput": {
            "p50": 153,
            "p75": 73,
            "p90": 18.2,
            "p95": 12.3,
            "p99": 9.26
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
          "cacheHitRate": 0.9039278769679943,
          "streamCancellation": true,
          "throughput": {
            "p50": 158,
            "p75": 117,
            "p90": 87,
            "p95": 70,
            "p99": 31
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
          "cacheHitRate": 0.47736523623013627,
          "streamCancellation": true,
          "throughput": {
            "p50": 84,
            "p75": 63,
            "p90": 49.6,
            "p95": 40.8,
            "p99": 32.76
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
          "cacheHitRate": 0.09519936159539419,
          "streamCancellation": true,
          "throughput": {
            "p50": 77,
            "p75": 62,
            "p90": 47,
            "p95": 40,
            "p99": 32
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
          "cacheHitRate": 0.12520919228955255,
          "streamCancellation": true,
          "throughput": {
            "p50": 183.5,
            "p75": 166.25,
            "p90": 139.6,
            "p95": 118.8,
            "p99": 60.39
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
          "cacheHitRate": 0.542893670830708,
          "streamCancellation": true,
          "throughput": {
            "p50": 164,
            "p75": 144,
            "p90": 127,
            "p95": 117,
            "p99": 90.19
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
          "cacheHitRate": 0.29439858258884716,
          "streamCancellation": true,
          "throughput": {
            "p50": 142,
            "p75": 110,
            "p90": 84,
            "p95": 67,
            "p99": 40.18
          }
        }
      ]
    },
    {
      "id": "deepseek/deepseek-chat-v3.1",
      "name": "DeepSeek V3.1",
      "rank": 50,
      "volume": "42.7B",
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
          "cacheHitRate": 0.5304473780042587,
          "streamCancellation": true,
          "throughput": {
            "p50": 28,
            "p75": 22,
            "p90": 18,
            "p95": 15.55,
            "p99": 12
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
          "cacheHitRate": 0.5419493671515645,
          "streamCancellation": false,
          "throughput": {
            "p50": 22,
            "p75": 19,
            "p90": 17,
            "p95": 16,
            "p99": 10.88
          }
        }
      ]
    }
  ],
  "refreshedAt": "2026-12-13T02:01:07.300Z"
};
