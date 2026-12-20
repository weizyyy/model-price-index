window.OPEN_MODEL_DATA = {
  "weekThrough": "2026-12-19",
  "pricingDate": "2026-12-20",
  "models": [
    {
      "id": "deepseek/deepseek-v4.1-flash-1214",
      "name": "DeepSeek V4.1 Flash 1214",
      "rank": 1,
      "volume": "98.3T",
      "endpoints": [
        {
          "provider": "Relace",
          "tag": "relace/prime",
          "tier": "priority",
          "rates": [
            0.02,
            0.014,
            0.1
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "bc3ed409-f3e8-4375-b992-5514e13ac661",
          "cacheHitRate": 0.8608028526453851,
          "streamCancellation": true,
          "throughput": {
            "p50": 178,
            "p75": 147,
            "p90": 105,
            "p95": 87,
            "p99": 60
          }
        },
        {
          "provider": "Inferact vLLM",
          "tag": "inferact-vllm/openrouter",
          "tier": null,
          "rates": [
            0.034,
            0.0165,
            0.6
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "edb0254a-bf19-418c-bcd8-6aa53580085f",
          "cacheHitRate": 0.954456188025181,
          "streamCancellation": false,
          "throughput": {
            "p50": 237,
            "p75": 164,
            "p90": 114,
            "p95": 102,
            "p99": 70
          }
        },
        {
          "provider": "ModelRun",
          "tag": "modelrun/fp4",
          "tier": null,
          "rates": [
            0.035,
            0.001,
            0.22
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "9b426701-6ac7-4fb1-9328-3c1a3f0d462f",
          "cacheHitRate": 0.91237060444659,
          "streamCancellation": true,
          "throughput": {
            "p50": 125,
            "p75": 100,
            "p90": 72,
            "p95": 60,
            "p99": 44
          }
        },
        {
          "provider": "DekaLLM",
          "tag": "dekallm",
          "tier": null,
          "rates": [
            0.036,
            0.005,
            0.3
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "d38dff45-5472-4583-ad20-36975a96cbdd",
          "cacheHitRate": 0.4822534996404083,
          "streamCancellation": true,
          "throughput": {
            "p50": 102,
            "p75": 64,
            "p90": 36,
            "p95": 20,
            "p99": 9
          }
        },
        {
          "provider": "Wafer",
          "tag": "wafer/us",
          "tier": null,
          "rates": [
            0.036,
            0.01,
            0.4
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "762221f2-f237-4466-adc7-f14272e5207d",
          "cacheHitRate": 0.9261423601526356,
          "streamCancellation": true,
          "throughput": {
            "p50": 159,
            "p75": 120,
            "p90": 92,
            "p95": 75,
            "p99": 40
          }
        },
        {
          "provider": "Fireworks",
          "tag": "fireworks/spot/flex",
          "tier": "flex",
          "rates": [
            0.0375,
            0,
            0.3
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "50d79641-4b68-4a36-a705-0253671dfc97",
          "cacheHitRate": 0.9504855783469504,
          "streamCancellation": true,
          "throughput": {
            "p50": 142,
            "p75": 111,
            "p90": 77,
            "p95": 57,
            "p99": 28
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
          "cacheHitRate": 0.932046053568302,
          "streamCancellation": false,
          "throughput": {
            "p50": 148,
            "p75": 95,
            "p90": 67,
            "p95": 57,
            "p99": 36
          }
        },
        {
          "provider": "Particle AI",
          "tag": "particle-ai/us",
          "tier": null,
          "rates": [
            0.0575,
            0.003,
            0.765
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "65550b26-4ef3-48a7-80e0-26796399b134",
          "cacheHitRate": 0.9700145633013966,
          "streamCancellation": true,
          "throughput": {
            "p50": 191,
            "p75": 141,
            "p90": 94,
            "p95": 69,
            "p99": 32
          }
        },
        {
          "provider": "Together",
          "tag": "together/spot",
          "tier": null,
          "rates": [
            0.06,
            0.0012,
            0.24
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "af95cb8e-0b56-46b8-b078-85751ea25285",
          "cacheHitRate": 0.9392378747923206,
          "streamCancellation": true,
          "throughput": {
            "p50": 169,
            "p75": 132,
            "p90": 96,
            "p95": 73,
            "p99": 36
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
          "cacheHitRate": 0.9533585991000091,
          "streamCancellation": true,
          "throughput": {
            "p50": 181,
            "p75": 136,
            "p90": 103,
            "p95": 86,
            "p99": 53
          }
        },
        {
          "provider": "Hyperbolic",
          "tag": "hyperbolic/fp4",
          "tier": null,
          "rates": [
            0.07,
            0.0014,
            0.28
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "logs",
          "endpointId": "9775e509-becc-4db2-8a84-4a3f31e7a043",
          "cacheHitRate": 0.9394206531745786,
          "streamCancellation": true,
          "throughput": {
            "p50": 120,
            "p75": 82,
            "p90": 40,
            "p95": 27,
            "p99": 16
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
          "cacheHitRate": 0.49599270385265426,
          "streamCancellation": true,
          "throughput": {
            "p50": 72,
            "p75": 48,
            "p90": 31,
            "p95": 23,
            "p99": 13
          }
        },
        {
          "provider": "SiliconFlow",
          "tag": "siliconflow/fp8",
          "tier": null,
          "rates": [
            0.075,
            0.0015,
            0.3
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "af2a2903-ee1a-44c5-9130-f3c69b05efa1",
          "cacheHitRate": 0.9808485334645264,
          "streamCancellation": false,
          "throughput": {
            "p50": 136,
            "p75": 91,
            "p90": 55,
            "p95": 37,
            "p99": 18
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
          "cacheHitRate": 0.9494944843352568,
          "streamCancellation": true,
          "throughput": {
            "p50": 206,
            "p75": 144,
            "p90": 87,
            "p95": 57,
            "p99": 25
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
          "cacheHitRate": 0.9206040918695065,
          "streamCancellation": true,
          "throughput": {
            "p50": 223,
            "p75": 190,
            "p90": 140,
            "p95": 106,
            "p99": 50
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
          "endpointId": "74cc720b-8b76-4502-8029-1089e5dc9588",
          "cacheHitRate": 0.9408710400515627,
          "streamCancellation": false,
          "throughput": {
            "p50": 101,
            "p75": 73,
            "p90": 47,
            "p95": 35,
            "p99": 17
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
            0.0001,
            0.3
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "22a1dad1-e746-4418-b31b-e883ee8e60c2",
          "cacheHitRate": 0.9801853029896826,
          "streamCancellation": true,
          "throughput": {
            "p50": 119,
            "p75": 99,
            "p90": 75,
            "p95": 61,
            "p99": 40.91
          }
        },
        {
          "provider": "Fireworks",
          "tag": "fireworks/flex",
          "tier": "flex",
          "rates": [
            0.075,
            0,
            0.6
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "76380213-0554-4cdb-9bba-7b30bcaae4d8",
          "cacheHitRate": 0.9619477037997304,
          "streamCancellation": true,
          "throughput": {
            "p50": 128,
            "p75": 80,
            "p90": 46.2,
            "p95": 32,
            "p99": 12.16
          }
        },
        {
          "provider": "Doubleword",
          "tag": "doubleword/fp4/us",
          "tier": null,
          "rates": [
            0.08,
            0.0016,
            0.32
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "7449b551-79d6-414c-8279-19938038f219",
          "cacheHitRate": 0.9537721312367927,
          "streamCancellation": false,
          "throughput": {
            "p50": 160,
            "p75": 103,
            "p90": 76,
            "p95": 57,
            "p99": 22
          }
        },
        {
          "provider": "Doubleword",
          "tag": "doubleword/fp4",
          "tier": null,
          "rates": [
            0.08,
            0.0016,
            0.32
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "4da5303c-fd8d-49a2-a213-bd03563bf5a5",
          "cacheHitRate": 0.9546991714777369,
          "streamCancellation": false,
          "throughput": {
            "p50": 162,
            "p75": 107,
            "p90": 78,
            "p95": 58,
            "p99": 24.91
          }
        },
        {
          "provider": "Sail Research",
          "tag": "sail-research/fp4/us",
          "tier": null,
          "rates": [
            0.09,
            0.0006,
            0.3
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "247a189b-6a80-404c-aa53-ba6ead31484d",
          "cacheHitRate": 0.9592390470271672,
          "streamCancellation": true,
          "throughput": {
            "p50": 159.5,
            "p75": 100,
            "p90": 77.1,
            "p95": 63,
            "p99": 37
          }
        },
        {
          "provider": "Sail Research",
          "tag": "sail-research/fp4",
          "tier": null,
          "rates": [
            0.09,
            0.0006,
            0.3
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "fd8babcc-adbd-4594-b640-d34ef271c560",
          "cacheHitRate": 0.9488332154845984,
          "streamCancellation": true,
          "throughput": {
            "p50": 151,
            "p75": 100,
            "p90": 79,
            "p95": 67,
            "p99": 42.91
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
          "cacheHitRate": 0.94841019674191,
          "streamCancellation": true,
          "throughput": {
            "p50": 201,
            "p75": 153,
            "p90": 111.9,
            "p95": 87.95,
            "p99": 42.17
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
          "cacheHitRate": 0.95686798250717,
          "streamCancellation": true,
          "throughput": {
            "p50": 105,
            "p75": 84,
            "p90": 64,
            "p95": 54,
            "p99": 39.91
          }
        },
        {
          "provider": "Tenstorrent",
          "tag": "tenstorrent/fp8",
          "tier": null,
          "rates": [
            0.1,
            0.001,
            0.3
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "2f8fff3a-a7c8-4a66-8189-98984f89e8b1",
          "cacheHitRate": 0.918905343101726,
          "streamCancellation": false,
          "throughput": {
            "p50": 74,
            "p75": 47,
            "p90": 37,
            "p95": 33,
            "p99": 27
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
          "cacheHitRate": 0.9610000446431239,
          "streamCancellation": true,
          "throughput": {
            "p50": 247,
            "p75": 186,
            "p90": 140,
            "p95": 120,
            "p99": 81.91
          }
        },
        {
          "provider": "Relace",
          "tag": "relace",
          "tier": null,
          "rates": [
            0.1,
            0.002,
            0.4
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "282d505c-339b-4cb7-a395-b69903911f82",
          "cacheHitRate": 0.935240367213604,
          "streamCancellation": true,
          "throughput": {
            "p50": 115,
            "p75": 89,
            "p90": 70,
            "p95": 62,
            "p99": 49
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
          "cacheHitRate": 0.9669495942659916,
          "streamCancellation": true,
          "throughput": {
            "p50": 206,
            "p75": 144,
            "p90": 97,
            "p95": 72.55,
            "p99": 32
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
          "cacheHitRate": 0.9569971582194836,
          "streamCancellation": true,
          "throughput": {
            "p50": 158,
            "p75": 106,
            "p90": 63,
            "p95": 40.05,
            "p99": 19
          }
        },
        {
          "provider": "Perplexity",
          "tag": "perplexity",
          "tier": null,
          "rates": [
            0.105,
            0.0021,
            0.42
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "88b8715e-671e-4a91-b444-bdab45894ca7",
          "cacheHitRate": 0.8894692997864911,
          "streamCancellation": false,
          "throughput": {
            "p50": 195,
            "p75": 161,
            "p90": 135,
            "p95": 122,
            "p99": 90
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
          "endpointId": "c21d5ca7-20b4-45e0-8ee3-d15c02fe1de4",
          "cacheHitRate": 0.9338255017900107,
          "streamCancellation": false,
          "throughput": {
            "p50": 162,
            "p75": 96,
            "p90": 78,
            "p95": 70,
            "p99": 52
          }
        },
        {
          "provider": "Ionstream",
          "tag": "ionstream",
          "tier": null,
          "rates": [
            0.11,
            0.003,
            0.7
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "5d7134a4-93a1-4fcc-a47d-fb2b6672b14d",
          "cacheHitRate": 0.9580169893321142,
          "streamCancellation": true,
          "throughput": {
            "p50": 199,
            "p75": 131,
            "p90": 93,
            "p95": 73,
            "p99": 35
          }
        },
        {
          "provider": "Venice",
          "tag": "venice/fp8",
          "tier": null,
          "rates": [
            0.1125,
            0.005625,
            0.45
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "1b4846eb-008b-4eeb-b73f-de162cbd3045",
          "cacheHitRate": 0.9757725793477033,
          "streamCancellation": true,
          "throughput": {
            "p50": 114,
            "p75": 80,
            "p90": 53,
            "p95": 44,
            "p99": 30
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
          "endpointId": "6751d23a-01e2-432a-be63-2704bc08012b",
          "cacheHitRate": 0.5292958162193281,
          "streamCancellation": true,
          "throughput": {
            "p50": 114,
            "p75": 93.5,
            "p90": 75.4,
            "p95": 67.45,
            "p99": 31.4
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
          "cacheHitRate": 0.9623556225815991,
          "streamCancellation": false,
          "throughput": {
            "p50": 162,
            "p75": 104,
            "p90": 69,
            "p95": 56,
            "p99": 39
          }
        },
        {
          "provider": "PrimaLabs",
          "tag": "primalabs/mxfp4",
          "tier": null,
          "rates": [
            0.12,
            0.004,
            0.48
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "7dcea877-6582-4788-b7ce-e366f7160407",
          "cacheHitRate": 0.9582838718239377,
          "streamCancellation": false,
          "throughput": {
            "p50": 178,
            "p75": 102,
            "p90": 79,
            "p95": 69,
            "p99": 32.91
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
          "cacheHitRate": 0.945379145307423,
          "streamCancellation": false,
          "throughput": {
            "p50": 174,
            "p75": 119,
            "p90": 95,
            "p95": 80,
            "p99": 42.91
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
          "cacheHitRate": 0.9039083449805699,
          "streamCancellation": true,
          "throughput": {
            "p50": 255,
            "p75": 177.75,
            "p90": 114.7,
            "p95": 86.35,
            "p99": 48.47
          }
        },
        {
          "provider": "InferenceNet",
          "tag": "inference-net/fp8/us",
          "tier": null,
          "rates": [
            0.14,
            0.006,
            0.2
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "1113c015-024c-494b-b9ae-1a0733e93edc",
          "cacheHitRate": 0.9134344807990261,
          "streamCancellation": true,
          "throughput": {
            "p50": 127,
            "p75": 88,
            "p90": 56,
            "p95": 38,
            "p99": 9.91
          }
        },
        {
          "provider": "InferenceNet",
          "tag": "inference-net/fp8",
          "tier": null,
          "rates": [
            0.14,
            0.006,
            0.2
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "d033dd49-d7a4-4bba-abb7-ba47cc77da18",
          "cacheHitRate": 0.9698748615155939,
          "streamCancellation": true,
          "throughput": {
            "p50": 138,
            "p75": 90,
            "p90": 56,
            "p95": 44,
            "p99": 24
          }
        },
        {
          "provider": "Inceptron",
          "tag": "inceptron/fp4",
          "tier": null,
          "rates": [
            0.15,
            0.003,
            0.5
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "f0043dd7-7ff9-409f-9cb6-81f8599f5558",
          "cacheHitRate": 0.9514167301120581,
          "streamCancellation": false,
          "throughput": {
            "p50": 137,
            "p75": 103,
            "p90": 69,
            "p95": 52,
            "p99": 27
          }
        },
        {
          "provider": "DigitalOcean",
          "tag": "digitalocean",
          "tier": null,
          "rates": [
            0.15,
            0.003,
            0.6
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "8ccfafa3-9d9f-451e-95dc-a6c64ff82735",
          "cacheHitRate": 0.8757203324397863,
          "streamCancellation": true,
          "throughput": {
            "p50": 229,
            "p75": 149,
            "p90": 111,
            "p95": 84,
            "p99": 15
          }
        },
        {
          "provider": "Reka",
          "tag": "reka",
          "tier": null,
          "rates": [
            0.15,
            0.003,
            0.6
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "0872ef14-12c1-4424-a282-b425f2ae7b5e",
          "cacheHitRate": 0.9262543845609899,
          "streamCancellation": true,
          "throughput": {
            "p50": 167,
            "p75": 129.75,
            "p90": 99,
            "p95": 82,
            "p99": 53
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
          "cacheHitRate": 0.9602853716535825,
          "streamCancellation": true,
          "throughput": {
            "p50": 214,
            "p75": 152,
            "p90": 111,
            "p95": 90,
            "p99": 46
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
          "cacheHitRate": 0.9650036654723468,
          "streamCancellation": true,
          "throughput": {
            "p50": 238,
            "p75": 179,
            "p90": 127.9,
            "p95": 100.45,
            "p99": 68
          }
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
          "cacheHitRate": 0.9608062163146491,
          "streamCancellation": true,
          "throughput": {
            "p50": 198,
            "p75": 145,
            "p90": 105,
            "p95": 79,
            "p99": 32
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
          "endpointId": "e7ede340-9e3d-4cc4-a34f-ef157733eb04",
          "cacheHitRate": 0.9835868597238001,
          "streamCancellation": true,
          "throughput": {
            "p50": 234,
            "p75": 187,
            "p90": 132,
            "p95": 106,
            "p99": 68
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
          "cacheHitRate": 0.9860277786974447,
          "streamCancellation": true,
          "throughput": {
            "p50": 182,
            "p75": 131,
            "p90": 90.2,
            "p95": 77.2,
            "p99": 43.48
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
          "cacheHitRate": 0.9243372380255763,
          "streamCancellation": true,
          "throughput": {
            "p50": 361,
            "p75": 239,
            "p90": 158,
            "p95": 127,
            "p99": 88.91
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
          "cacheHitRate": 0.9718192329338955,
          "streamCancellation": true,
          "throughput": {
            "p50": 236,
            "p75": 168,
            "p90": 111,
            "p95": 82.9,
            "p99": 43
          }
        },
        {
          "provider": "BaseTen",
          "tag": "baseten/us",
          "tier": null,
          "rates": [
            0.25,
            0.005,
            1
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "e50df71f-ef5d-4d90-b73c-a0d9795ee6f4",
          "cacheHitRate": 0.9018908945326077,
          "streamCancellation": true,
          "throughput": {
            "p50": 228,
            "p75": 209,
            "p90": 176.4,
            "p95": 148.7,
            "p99": 102
          }
        },
        {
          "provider": "BaseTen",
          "tag": "baseten",
          "tier": null,
          "rates": [
            0.25,
            0.005,
            1
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "2ef6dca1-9533-4b80-b30d-9f438cea7181",
          "cacheHitRate": 0.5294985293890224,
          "streamCancellation": true,
          "throughput": {
            "p50": 246,
            "p75": 192.5,
            "p90": 118,
            "p95": 106.25,
            "p99": 74.94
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
          "cacheHitRate": 0.9319796176860282,
          "streamCancellation": true,
          "throughput": {
            "p50": 405,
            "p75": 258,
            "p90": 175,
            "p95": 120,
            "p99": 75
          }
        },
        {
          "provider": "Together",
          "tag": "together/us",
          "tier": null,
          "rates": [
            0.3,
            0.006,
            1.2
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "f9e2da6d-aac1-43ab-b646-32c8b11b042f",
          "cacheHitRate": 0.926133337202634,
          "streamCancellation": true,
          "throughput": {
            "p50": 254.5,
            "p75": 191.75,
            "p90": 130,
            "p95": 93.75,
            "p99": 50.75
          }
        },
        {
          "provider": "Inworld",
          "tag": "inworld",
          "tier": null,
          "rates": [
            0.3,
            0.006,
            1.2
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "410e1712-82d0-413b-999d-6424794ca4fb",
          "cacheHitRate": 0.8177044447628136,
          "streamCancellation": false,
          "throughput": {
            "p50": 131,
            "p75": 109,
            "p90": 82,
            "p95": 67.3,
            "p99": 49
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
          "cacheHitRate": 0.978000552035941,
          "streamCancellation": false,
          "throughput": {
            "p50": 121,
            "p75": 85,
            "p90": 54,
            "p95": 42,
            "p99": 24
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
          "cacheHitRate": 0.9547741572962604,
          "streamCancellation": true,
          "throughput": {
            "p50": 537,
            "p75": 318,
            "p90": 176,
            "p95": 125,
            "p99": 67.1
          }
        },
        {
          "provider": "BaseTen",
          "tag": "baseten/fast",
          "tier": "priority",
          "rates": [
            0.5,
            0.01,
            2
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "d504d8cd-f00a-46f2-9587-ee08492d9ad8",
          "cacheHitRate": 0.9383797017605369,
          "streamCancellation": true,
          "throughput": {
            "p50": 360,
            "p75": 229,
            "p90": 143,
            "p95": 108,
            "p99": 57.6
          }
        },
        {
          "provider": "Chutes",
          "tag": "chutes/fp8",
          "tier": null,
          "rates": [
            0.55,
            0.077,
            1.4
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "4d74c4c7-00ed-419a-aea7-0f9d7ce6ab21",
          "cacheHitRate": 0.03946326045588559,
          "streamCancellation": true,
          "throughput": {
            "p50": 73,
            "p75": 49,
            "p90": 33,
            "p95": 26,
            "p99": 12
          }
        },
        {
          "provider": "Particle AI",
          "tag": "particle-ai/us/fast",
          "tier": "priority",
          "rates": [
            0.7,
            0.014,
            2.8
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "7d065d8d-f0eb-48f8-9af1-b9d0847edf63",
          "cacheHitRate": 0.9587315106282855,
          "streamCancellation": true,
          "throughput": {
            "p50": 565,
            "p75": 399.75,
            "p90": 252,
            "p95": 186.55,
            "p99": 103
          }
        },
        {
          "provider": "Inferact vLLM",
          "tag": "inferact-vllm/fast",
          "tier": "priority",
          "rates": [
            0.9,
            0.085,
            3.65
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "c389e032-ac6b-4674-8aa7-038efdce7960",
          "cacheHitRate": 0.934908856540007,
          "streamCancellation": false,
          "throughput": {
            "p50": 523,
            "p75": 401,
            "p90": 214.8,
            "p95": 159,
            "p99": 79.32
          }
        },
        {
          "provider": "Morph",
          "tag": "morph/fast",
          "tier": "priority",
          "rates": [
            0.9,
            0.085,
            3.65
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "46e74080-b6be-42b7-bf87-e93311510a6e",
          "cacheHitRate": 0.9423962489945152,
          "streamCancellation": true,
          "throughput": {
            "p50": 380,
            "p75": 258,
            "p90": 181,
            "p95": 136.75,
            "p99": 76
          }
        }
      ]
    },
    {
      "id": "deepseek/deepseek-v4.1-flash-1017",
      "name": "DeepSeek V4.1 Flash 1017",
      "rank": 2,
      "volume": "58.1T",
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
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "ff57e13d-c713-4374-aa19-0b8117c14f10",
          "cacheHitRate": 0.8714050974007197,
          "streamCancellation": true,
          "throughput": {
            "p50": 174,
            "p75": 131,
            "p90": 96,
            "p95": 79,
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
          "cacheHitRate": 0.840883915316659,
          "streamCancellation": true,
          "throughput": {
            "p50": 159,
            "p75": 125,
            "p90": 88.1,
            "p95": 67,
            "p99": 41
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
          "cacheHitRate": 0.8329538093148012,
          "streamCancellation": false,
          "throughput": {
            "p50": 114,
            "p75": 87,
            "p90": 66,
            "p95": 54,
            "p99": 31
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
          "cacheHitRate": 0.8704472460211975,
          "streamCancellation": true,
          "throughput": {
            "p50": 82,
            "p75": 66,
            "p90": 54,
            "p95": 47,
            "p99": 32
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
          "cacheHitRate": 0.9269866120181292,
          "streamCancellation": false,
          "throughput": {
            "p50": 141,
            "p75": 96,
            "p90": 69,
            "p95": 56,
            "p99": 34
          }
        },
        {
          "provider": "Particle AI",
          "tag": "particle-ai/fp8",
          "tier": null,
          "rates": [
            0.05,
            0.003,
            0.9
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "91aeefa7-9cc4-4935-9f11-84e016617eca",
          "cacheHitRate": 0.9336011162603417,
          "streamCancellation": true,
          "throughput": {
            "p50": 210,
            "p75": 157,
            "p90": 109,
            "p95": 84,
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
          "cacheHitRate": 0.8759696210577804,
          "streamCancellation": false,
          "throughput": {
            "p50": 66,
            "p75": 50,
            "p90": 35,
            "p95": 26,
            "p99": 12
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
          "cacheHitRate": 0.9033104627894951,
          "streamCancellation": true,
          "throughput": {
            "p50": 153,
            "p75": 120,
            "p90": 91,
            "p95": 78,
            "p99": 50.91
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
          "cacheHitRate": 0.9266816845921031,
          "streamCancellation": true,
          "throughput": {
            "p50": 197,
            "p75": 153,
            "p90": 117,
            "p95": 99,
            "p99": 61
          }
        },
        {
          "provider": "Hyperbolic",
          "tag": "hyperbolic/fp8",
          "tier": null,
          "rates": [
            0.07,
            0.0014,
            0.28
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "07781316-fdbf-44d4-8e13-10225dc1ddc0",
          "cacheHitRate": 0.8402799038666329,
          "streamCancellation": true,
          "throughput": {
            "p50": 135,
            "p75": 92,
            "p90": 59,
            "p95": 42,
            "p99": 20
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
          "cacheHitRate": 0.8808061002597836,
          "streamCancellation": true,
          "throughput": {
            "p50": 165,
            "p75": 125,
            "p90": 97,
            "p95": 81,
            "p99": 52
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
          "cacheHitRate": 0.9177475859611082,
          "streamCancellation": true,
          "throughput": {
            "p50": 159,
            "p75": 125,
            "p90": 100,
            "p95": 84,
            "p99": 57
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
          "cacheHitRate": 0.7175860514539976,
          "streamCancellation": true,
          "throughput": {
            "p50": 164,
            "p75": 132,
            "p90": 120,
            "p95": 112,
            "p99": 91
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
          "cacheHitRate": 0.9190108707795406,
          "streamCancellation": true,
          "throughput": {
            "p50": 171,
            "p75": 117,
            "p90": 83,
            "p95": 64.55,
            "p99": 36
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
          "cacheHitRate": 0.9002769975615124,
          "streamCancellation": true,
          "throughput": {
            "p50": 57,
            "p75": 39,
            "p90": 29,
            "p95": 24,
            "p99": 10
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
          "cacheHitRate": 0.9094017379147918,
          "streamCancellation": true,
          "throughput": {
            "p50": 110,
            "p75": 78,
            "p90": 51,
            "p95": 36,
            "p99": 19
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
          "cacheHitRate": 0.9285195877724882,
          "streamCancellation": true,
          "throughput": {
            "p50": 65,
            "p75": 53,
            "p90": 41,
            "p95": 32,
            "p99": 12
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
          "cacheHitRate": 0.9034674175947702,
          "streamCancellation": true,
          "throughput": {
            "p50": 203,
            "p75": 138,
            "p90": 91,
            "p95": 74,
            "p99": 47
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
          "cacheHitRate": 0.9038385349983532,
          "streamCancellation": true,
          "throughput": {
            "p50": 176,
            "p75": 119,
            "p90": 84,
            "p95": 68,
            "p99": 47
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
          "cacheHitRate": 0.9267124221109394,
          "streamCancellation": true,
          "throughput": {
            "p50": 155,
            "p75": 116,
            "p90": 91,
            "p95": 80,
            "p99": 57
          }
        },
        {
          "provider": "Relace",
          "tag": "relace",
          "tier": null,
          "rates": [
            0.1,
            0.002,
            0.4
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "485d24f3-be58-4b01-b08e-62f7b9f1f6ac",
          "cacheHitRate": 0.9106496027771229,
          "streamCancellation": true,
          "throughput": {
            "p50": 192,
            "p75": 136,
            "p90": 101,
            "p95": 82,
            "p99": 47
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
          "cacheHitRate": 0.9074430948869561,
          "streamCancellation": true,
          "throughput": {
            "p50": 135,
            "p75": 104,
            "p90": 81,
            "p95": 69,
            "p99": 41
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
          "cacheHitRate": 0.8859697276830999,
          "streamCancellation": false,
          "throughput": {
            "p50": 156,
            "p75": 105,
            "p90": 75,
            "p95": 62,
            "p99": 43
          }
        },
        {
          "provider": "Doubleword",
          "tag": "doubleword/fp8",
          "tier": null,
          "rates": [
            0.11,
            0.0044,
            0.44
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "0952b9e3-8358-4245-b7a1-93e7dafbd81a",
          "cacheHitRate": 0.8731863375700841,
          "streamCancellation": false,
          "throughput": {
            "p50": 209,
            "p75": 151,
            "p90": 108,
            "p95": 79,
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
          "cacheHitRate": 0.9065862723677893,
          "streamCancellation": false,
          "throughput": {
            "p50": 145,
            "p75": 109,
            "p90": 77,
            "p95": 61,
            "p99": 26
          }
        },
        {
          "provider": "Venice",
          "tag": "venice/fp8",
          "tier": null,
          "rates": [
            0.132,
            0.0036,
            0.534
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "57183cbe-82ab-4f1b-9d23-6cfdd0f7221b",
          "cacheHitRate": 0.9274318795125309,
          "streamCancellation": true,
          "throughput": {
            "p50": 169,
            "p75": 107,
            "p90": 70,
            "p95": 53,
            "p99": 25
          }
        },
        {
          "provider": "Anyscale",
          "tag": "anyscale",
          "tier": null,
          "rates": [
            0.144,
            0.00288,
            0.576
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "079a58bc-0184-40b5-87ad-235e08a7ae5b",
          "cacheHitRate": 0.9205086056690228,
          "streamCancellation": false,
          "throughput": {
            "p50": 190,
            "p75": 139,
            "p90": 106,
            "p95": 87,
            "p99": 56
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
          "cacheHitRate": 0.9848860117115475,
          "streamCancellation": true,
          "throughput": {
            "p50": 139,
            "p75": 113,
            "p90": 92.3,
            "p95": 77.95,
            "p99": 61.02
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
          "cacheHitRate": 0.748568819971197,
          "streamCancellation": true,
          "throughput": {
            "p50": 123,
            "p75": 85,
            "p90": 56,
            "p95": 43,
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
          "cacheHitRate": 0.9725453533830575,
          "streamCancellation": false,
          "throughput": {
            "p50": 70,
            "p75": 30.25,
            "p90": 20,
            "p95": 16.25,
            "p99": 11.05
          }
        },
        {
          "provider": "Inceptron",
          "tag": "inceptron/fp4",
          "tier": null,
          "rates": [
            0.15,
            0.006,
            0.8
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "5aeb824f-5c97-4fc2-8a13-d1ccb8efefa1",
          "cacheHitRate": 0.9422213580338873,
          "streamCancellation": false,
          "throughput": {
            "p50": 151,
            "p75": 121,
            "p90": 93.1,
            "p95": 79,
            "p99": 48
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
          "cacheHitRate": 0.9249591364191284,
          "streamCancellation": true,
          "throughput": {
            "p50": 191,
            "p75": 134,
            "p90": 90,
            "p95": 66,
            "p99": 34.25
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
          "cacheHitRate": 0.9414578941210799,
          "streamCancellation": false,
          "throughput": {
            "p50": 144,
            "p75": 124,
            "p90": 99,
            "p95": 80,
            "p99": 50.91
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
          "cacheHitRate": 0.8955894165096481,
          "streamCancellation": false,
          "throughput": {
            "p50": 296,
            "p75": 222.75,
            "p90": 162,
            "p95": 134,
            "p99": 86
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
          "cacheHitRate": 0.9325741197359368,
          "streamCancellation": true,
          "throughput": {
            "p50": 194,
            "p75": 147,
            "p90": 94,
            "p95": 68,
            "p99": 33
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
          "cacheHitRate": 0.919872369664302,
          "streamCancellation": true,
          "throughput": {
            "p50": 247,
            "p75": 164,
            "p90": 110,
            "p95": 84,
            "p99": 27.91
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
          "cacheHitRate": 0.44452191521264045,
          "streamCancellation": true,
          "throughput": {
            "p50": 157,
            "p75": 113,
            "p90": 68,
            "p95": 50,
            "p99": 32.55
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
          "cacheHitRate": 0.9268327813513049,
          "streamCancellation": true,
          "throughput": {
            "p50": 210,
            "p75": 149,
            "p90": 101,
            "p95": 82,
            "p99": 52
          }
        },
        {
          "provider": "BaseTen",
          "tag": "baseten/us",
          "tier": null,
          "rates": [
            0.231,
            0.0054,
            0.924
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "b04c551c-e098-4fb6-8403-f8032c02dc76",
          "cacheHitRate": 0.9412413163768608,
          "streamCancellation": true,
          "throughput": {
            "p50": 235,
            "p75": 180,
            "p90": 131.1,
            "p95": 108.1,
            "p99": 58
          }
        },
        {
          "provider": "BaseTen",
          "tag": "baseten",
          "tier": null,
          "rates": [
            0.231,
            0.0054,
            0.924
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "b7371050-21e6-47a4-b538-ff56d9aa2eb6",
          "cacheHitRate": 0.9421687161597129,
          "streamCancellation": true,
          "throughput": {
            "p50": 237,
            "p75": 192,
            "p90": 138,
            "p95": 112,
            "p99": 71
          }
        },
        {
          "provider": "Mistral",
          "tag": "mistral/contributor",
          "tier": null,
          "rates": [
            0.24,
            0.0056,
            0.96
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "train",
          "endpointId": "3301e21b-bfdf-4e2c-8a6b-81f29390eb93",
          "cacheHitRate": 0.1320876731930819,
          "streamCancellation": false,
          "throughput": {
            "p50": 142,
            "p75": 106.5,
            "p90": 73,
            "p95": 53,
            "p99": 31.86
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
          "cacheHitRate": 0.9169008374692336,
          "streamCancellation": true,
          "throughput": {
            "p50": 116,
            "p75": 101,
            "p90": 86,
            "p95": 72,
            "p99": 49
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
          "cacheHitRate": 0.3280892363524889,
          "streamCancellation": true,
          "throughput": {
            "p50": 99,
            "p75": 67,
            "p90": 49,
            "p95": 40,
            "p99": 25
          }
        },
        {
          "provider": "CoreWeave",
          "tag": "coreweave/fp8",
          "tier": null,
          "rates": [
            0.3,
            0.006,
            0.6
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "c4dbf623-9590-4e94-8979-ea518f81acd6",
          "cacheHitRate": 0.9258747221140158,
          "streamCancellation": true,
          "throughput": {
            "p50": 213,
            "p75": 173,
            "p90": 124,
            "p95": 102,
            "p99": 60
          }
        },
        {
          "provider": "Inworld",
          "tag": "inworld",
          "tier": null,
          "rates": [
            0.3,
            0.006,
            1.2
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "3efe86a9-1bc4-42d4-9060-4c870b92749d",
          "cacheHitRate": 0.3056736694770778,
          "streamCancellation": false,
          "throughput": {
            "p50": 187,
            "p75": 131,
            "p90": 98,
            "p95": 83,
            "p99": 64
          }
        },
        {
          "provider": "Confidential AI",
          "tag": "confidential-ai/fp8",
          "tier": null,
          "rates": [
            0.3,
            0.003,
            1.2
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "a9f54153-3761-40b3-b2cc-61230378cc56",
          "cacheHitRate": 0.9471466183368992,
          "streamCancellation": false,
          "throughput": {
            "p50": 106,
            "p75": 75,
            "p90": 53,
            "p95": 44,
            "p99": 33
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
          "cacheHitRate": 0.8710883498881962,
          "streamCancellation": false,
          "throughput": {
            "p50": 68,
            "p75": 23,
            "p90": 14,
            "p95": 13,
            "p99": 12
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
          "cacheHitRate": 0.9501712860524258,
          "streamCancellation": false,
          "throughput": {
            "p50": 296,
            "p75": 213,
            "p90": 141,
            "p95": 107,
            "p99": 50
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
          "cacheHitRate": 0.12181604433745731,
          "streamCancellation": true,
          "throughput": {
            "p50": 50,
            "p75": 37,
            "p90": 29,
            "p95": 25,
            "p99": 15.58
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
          "cacheHitRate": 0.9551297971482138,
          "streamCancellation": false,
          "throughput": {
            "p50": 201,
            "p75": 136,
            "p90": 84,
            "p95": 61,
            "p99": 39.13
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
          "cacheHitRate": 0.966344318018169,
          "streamCancellation": true,
          "throughput": {
            "p50": 199,
            "p75": 133,
            "p90": 89,
            "p95": 62.6,
            "p99": 25.84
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
          "cacheHitRate": 0.9168909171224638,
          "streamCancellation": true,
          "throughput": {
            "p50": 144,
            "p75": 96,
            "p90": 70.8,
            "p95": 53.4,
            "p99": 30.04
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
          "cacheHitRate": 0.8300577347333931,
          "streamCancellation": true,
          "throughput": {
            "p50": 176,
            "p75": 126,
            "p90": 82,
            "p95": 72.1,
            "p99": 62.82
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
          "cacheHitRate": 0.8221366016455656,
          "streamCancellation": true,
          "throughput": {
            "p50": 140,
            "p75": 109,
            "p90": 81,
            "p95": 65,
            "p99": 42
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
          "cacheHitRate": 0.915977343331347,
          "streamCancellation": true,
          "throughput": {
            "p50": 138,
            "p75": 113,
            "p90": 95,
            "p95": 85.35,
            "p99": 69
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
          "cacheHitRate": 0.9413099192512917,
          "streamCancellation": true,
          "throughput": {
            "p50": 487,
            "p75": 381.25,
            "p90": 231.9,
            "p95": 155.45,
            "p99": 117.29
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
          "cacheHitRate": 0.9233386317674936,
          "streamCancellation": true,
          "throughput": {
            "p50": 67,
            "p75": 48,
            "p90": 39,
            "p95": 34.75,
            "p99": 27
          }
        },
        {
          "provider": "Particle AI",
          "tag": "particle-ai/fp8/fast",
          "tier": "priority",
          "rates": [
            0.6,
            0.012,
            2.4
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "a8c43153-6357-4523-ac47-0b0fc9a48c0d",
          "cacheHitRate": 0.8643759312140208,
          "streamCancellation": true,
          "throughput": {
            "p50": 503,
            "p75": 416,
            "p90": 245,
            "p95": 168,
            "p99": 102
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
          "status": -5,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "74a36662-3388-4d6e-a961-7cc4affcff4c",
          "cacheHitRate": 0.6624360965442424,
          "streamCancellation": true,
          "throughput": {
            "p50": 148,
            "p75": 68,
            "p90": 10.4,
            "p95": 8.2,
            "p99": 5.44
          }
        },
        {
          "provider": "BaseTen",
          "tag": "baseten/fast",
          "tier": "priority",
          "rates": [
            0.78,
            0.0182,
            3.12
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "007b95bb-8801-418c-9e63-befebc714fe0",
          "cacheHitRate": 0.9040979735124077,
          "streamCancellation": true,
          "throughput": {
            "p50": 636,
            "p75": 338,
            "p90": 183,
            "p95": 139,
            "p99": 83.8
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
          "cacheHitRate": 0.9817040782529206,
          "streamCancellation": true,
          "throughput": {
            "p50": 281,
            "p75": 207,
            "p90": 165,
            "p95": 141,
            "p99": 111
          }
        }
      ]
    },
    {
      "id": "deepseek/deepseek-v4.1-flash",
      "name": "DeepSeek V4.1 Flash",
      "rank": 3,
      "volume": "11.6T",
      "endpoints": [
        {
          "provider": "Relace",
          "tag": "relace/prime",
          "tier": "priority",
          "rates": [
            0.03,
            0.0285,
            0.3
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "5980c87e-23a9-4a5f-b2b6-cd8aacf0536c",
          "cacheHitRate": 0.9344804165747684,
          "streamCancellation": true,
          "throughput": {
            "p50": 153,
            "p75": 101,
            "p90": 62,
            "p95": 45,
            "p99": 23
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
          "cacheHitRate": 0.8624346476254816,
          "streamCancellation": true,
          "throughput": {
            "p50": 176,
            "p75": 136,
            "p90": 102,
            "p95": 85,
            "p99": 50.91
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
          "cacheHitRate": 0.8787186166391622,
          "streamCancellation": true,
          "throughput": {
            "p50": 120,
            "p75": 107,
            "p90": 94,
            "p95": 81,
            "p99": 59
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
          "cacheHitRate": 0.927535731805671,
          "streamCancellation": true,
          "throughput": {
            "p50": 167,
            "p75": 133,
            "p90": 104,
            "p95": 87,
            "p99": 56.91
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
          "cacheHitRate": 0.9435847074603237,
          "streamCancellation": true,
          "throughput": {
            "p50": 165,
            "p75": 121,
            "p90": 80.2,
            "p95": 59.6,
            "p99": 31.24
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
          "cacheHitRate": 0.9141765515749705,
          "streamCancellation": false,
          "throughput": {
            "p50": 179,
            "p75": 133,
            "p90": 90,
            "p95": 71,
            "p99": 42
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
          "cacheHitRate": 0.7957200041597143,
          "streamCancellation": true,
          "throughput": {
            "p50": 127,
            "p75": 101,
            "p90": 83,
            "p95": 72,
            "p99": 53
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
          "cacheHitRate": 0.9057235627615302,
          "streamCancellation": true,
          "throughput": {
            "p50": 234,
            "p75": 148,
            "p90": 101,
            "p95": 83,
            "p99": 58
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
          "cacheHitRate": 0.8554292119611631,
          "streamCancellation": true,
          "throughput": {
            "p50": 151,
            "p75": 112,
            "p90": 85,
            "p95": 74,
            "p99": 59
          }
        },
        {
          "provider": "Relace",
          "tag": "relace",
          "tier": null,
          "rates": [
            0.15,
            0.02,
            0.2
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "c2a1fb64-77b5-4ecf-9e28-7d3b901a329f",
          "cacheHitRate": 0.8380319308635142,
          "streamCancellation": true,
          "throughput": {
            "p50": 151,
            "p75": 91,
            "p90": 60,
            "p95": 46,
            "p99": 23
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
          "cacheHitRate": 0.8636200856536616,
          "streamCancellation": true,
          "throughput": {
            "p50": 125,
            "p75": 100,
            "p90": 80,
            "p95": 70,
            "p99": 52.91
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
          "cacheHitRate": 0.8837842116803134,
          "streamCancellation": false,
          "throughput": {
            "p50": 95,
            "p75": 74,
            "p90": 60,
            "p95": 52,
            "p99": 38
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
          "cacheHitRate": 0.9185559969799026,
          "streamCancellation": true,
          "throughput": {
            "p50": 180,
            "p75": 139,
            "p90": 103,
            "p95": 86,
            "p99": 51.91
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
          "cacheHitRate": 0.9152576807522321,
          "streamCancellation": true,
          "throughput": {
            "p50": 168,
            "p75": 132,
            "p90": 98,
            "p95": 79,
            "p99": 45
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
          "cacheHitRate": 0.9273746367028035,
          "streamCancellation": true,
          "throughput": {
            "p50": 159,
            "p75": 68,
            "p90": 54,
            "p95": 49,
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
          "cacheHitRate": 0.8931865176566726,
          "streamCancellation": true,
          "throughput": {
            "p50": 187,
            "p75": 142,
            "p90": 107,
            "p95": 90,
            "p99": 61.91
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
          "cacheHitRate": 0.9138557562128269,
          "streamCancellation": true,
          "throughput": {
            "p50": 173,
            "p75": 107,
            "p90": 68,
            "p95": 53,
            "p99": 35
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
          "cacheHitRate": 0.8668072111975629,
          "streamCancellation": true,
          "throughput": {
            "p50": 181,
            "p75": 137,
            "p90": 103,
            "p95": 87,
            "p99": 58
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
          "cacheHitRate": 0.8870519350720942,
          "streamCancellation": true,
          "throughput": {
            "p50": 214,
            "p75": 153,
            "p90": 110,
            "p95": 93,
            "p99": 62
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
          "cacheHitRate": 0.9123004930637789,
          "streamCancellation": false,
          "throughput": {
            "p50": 118,
            "p75": 84.75,
            "p90": 66,
            "p95": 56,
            "p99": 40.95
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
          "cacheHitRate": 0.7692640680884243,
          "streamCancellation": true,
          "throughput": {
            "p50": 245,
            "p75": 205,
            "p90": 159,
            "p95": 125,
            "p99": 75.74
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
          "cacheHitRate": 0.8519126073444921,
          "streamCancellation": true,
          "throughput": {
            "p50": 331,
            "p75": 240,
            "p90": 174,
            "p95": 138,
            "p99": 84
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
          "cacheHitRate": 0.4515557210427092,
          "streamCancellation": false,
          "throughput": {
            "p50": 106,
            "p75": 58,
            "p90": 44.8,
            "p95": 34.8,
            "p99": 18.56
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
          "cacheHitRate": 0.8195423969860423,
          "streamCancellation": true,
          "throughput": {
            "p50": 175,
            "p75": 139,
            "p90": 108.2,
            "p95": 92.1,
            "p99": 60.1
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
          "cacheHitRate": 0.914702744008314,
          "streamCancellation": true,
          "throughput": {
            "p50": 228,
            "p75": 170,
            "p90": 121,
            "p95": 96,
            "p99": 51.91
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
          "cacheHitRate": 0.8094485224557761,
          "streamCancellation": true,
          "throughput": {
            "p50": 191,
            "p75": 133,
            "p90": 89,
            "p95": 64,
            "p99": 43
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
          "cacheHitRate": 0.9535029531231366,
          "streamCancellation": true,
          "throughput": {
            "p50": 135,
            "p75": 111,
            "p90": 91,
            "p95": 77.35,
            "p99": 54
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
          "cacheHitRate": 0.8362545692707839,
          "streamCancellation": true,
          "throughput": {
            "p50": 346,
            "p75": 259,
            "p90": 193,
            "p95": 160,
            "p99": 98.91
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
          "cacheHitRate": 0.9279123967140965,
          "streamCancellation": true,
          "throughput": {
            "p50": 160,
            "p75": 142,
            "p90": 126,
            "p95": 118,
            "p99": 98.8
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
          "cacheHitRate": 0.8155486270370204,
          "streamCancellation": true,
          "throughput": {
            "p50": 157.5,
            "p75": 124,
            "p90": 106,
            "p95": 94,
            "p99": 69.62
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
          "cacheHitRate": 0.566796587624976,
          "streamCancellation": true,
          "throughput": {
            "p50": 129,
            "p75": 83,
            "p90": 60.6,
            "p95": 48.3,
            "p99": 38
          }
        }
      ]
    },
    {
      "id": "z-ai/glm-5.3-flash",
      "name": "GLM 5.3 Flash",
      "rank": 4,
      "volume": "9.99T",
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
          "cacheHitRate": 0.6494618444879479,
          "streamCancellation": true,
          "throughput": {
            "p50": 59,
            "p75": 49,
            "p90": 42,
            "p95": 37,
            "p99": 29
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
          "cacheHitRate": 0.6016672936702873,
          "streamCancellation": true,
          "throughput": {
            "p50": 64,
            "p75": 48,
            "p90": 36,
            "p95": 31,
            "p99": 19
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
          "cacheHitRate": 0.5209493699536136,
          "streamCancellation": false,
          "throughput": {
            "p50": 51,
            "p75": 33,
            "p90": 25,
            "p95": 18.55,
            "p99": 12
          }
        },
        {
          "provider": "Hyperbolic",
          "tag": "hyperbolic/zdr/bf16",
          "tier": null,
          "rates": [
            0.06375,
            0.016,
            0.2175
          ],
          "status": 0,
          "quantization": "bf16",
          "privacy": "private",
          "endpointId": "5ecb411f-fc72-4a4c-adcd-7f043329a8b5",
          "cacheHitRate": 0.6544746723995507,
          "streamCancellation": true,
          "throughput": {
            "p50": 90,
            "p75": 69,
            "p90": 52,
            "p95": 42,
            "p99": 28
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
          "cacheHitRate": 0.721044900829951,
          "streamCancellation": true,
          "throughput": {
            "p50": 78,
            "p75": 57,
            "p90": 38,
            "p95": 30,
            "p99": 15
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
          "cacheHitRate": 0.8222065305474178,
          "streamCancellation": false,
          "throughput": {
            "p50": 115,
            "p75": 102,
            "p90": 76,
            "p95": 57,
            "p99": 40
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
          "cacheHitRate": 0.8373362499304883,
          "streamCancellation": true,
          "throughput": {
            "p50": 216,
            "p75": 147,
            "p90": 94,
            "p95": 68,
            "p99": 31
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
          "status": -5,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "331c15cd-a006-437a-b8da-91fdc9c26d29",
          "cacheHitRate": 0.6626552676411206,
          "streamCancellation": true,
          "throughput": {
            "p50": 59,
            "p75": 33,
            "p90": 18,
            "p95": 13,
            "p99": 3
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
          "cacheHitRate": 0.3504929879305253,
          "streamCancellation": true,
          "throughput": {
            "p50": 74,
            "p75": 67,
            "p90": 59,
            "p95": 56,
            "p99": 46.49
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
          "cacheHitRate": 0.7994520746359745,
          "streamCancellation": false,
          "throughput": {
            "p50": 88,
            "p75": 68,
            "p90": 54,
            "p95": 46,
            "p99": 23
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
          "cacheHitRate": 0.7161550200112953,
          "streamCancellation": true,
          "throughput": {
            "p50": 44,
            "p75": 36,
            "p90": 27,
            "p95": 22,
            "p99": 15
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
          "cacheHitRate": 0.7158228824270197,
          "streamCancellation": true,
          "throughput": {
            "p50": 123,
            "p75": 98,
            "p90": 76,
            "p95": 63,
            "p99": 40
          }
        },
        {
          "provider": "Doubleword",
          "tag": "doubleword/fp4",
          "tier": null,
          "rates": [
            0.1,
            0.018,
            0.34
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "384e78f1-dfc0-48ad-ae3d-f29d7105bb56",
          "cacheHitRate": 0.8150564714908226,
          "streamCancellation": false,
          "throughput": {
            "p50": 155,
            "p75": 117,
            "p90": 84,
            "p95": 67,
            "p99": 40.91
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
          "cacheHitRate": 0.5708581387352208,
          "streamCancellation": false,
          "throughput": {
            "p50": 53,
            "p75": 43,
            "p90": 35,
            "p95": 28,
            "p99": 19.51
          }
        },
        {
          "provider": "DekaLLM",
          "tag": "dekallm",
          "tier": null,
          "rates": [
            0.1,
            0.03,
            0.5
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "ed2af902-42fc-4f3f-9b4e-8bd1e982aa49",
          "cacheHitRate": 0.6653541108980122,
          "streamCancellation": true,
          "throughput": {
            "p50": 118,
            "p75": 45,
            "p90": 12,
            "p95": 9,
            "p99": 5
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
          "cacheHitRate": 0.9116351562738034,
          "streamCancellation": true,
          "throughput": {
            "p50": 232,
            "p75": 165,
            "p90": 114,
            "p95": 88,
            "p99": 52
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
          "cacheHitRate": 0.8202933877463983,
          "streamCancellation": true,
          "throughput": {
            "p50": 151,
            "p75": 125,
            "p90": 110,
            "p95": 99,
            "p99": 62.91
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
          "cacheHitRate": 0.8903348689546646,
          "streamCancellation": true,
          "throughput": {
            "p50": 198,
            "p75": 130,
            "p90": 97,
            "p95": 85,
            "p99": 39
          }
        },
        {
          "provider": "Mistral",
          "tag": "mistral/contributor",
          "tier": null,
          "rates": [
            0.12,
            0.024,
            0.4
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "train",
          "endpointId": "92281898-1bd6-4780-9c0d-41f14829371f",
          "cacheHitRate": 0.8618488565155714,
          "streamCancellation": false,
          "throughput": {
            "p50": 158,
            "p75": 106.75,
            "p90": 74.5,
            "p95": 49.25,
            "p99": 21.45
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
          "cacheHitRate": 0.71537977706312,
          "streamCancellation": false,
          "throughput": {
            "p50": 129,
            "p75": 107,
            "p90": 78,
            "p95": 61,
            "p99": 35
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
          "cacheHitRate": 0.68617553662633,
          "streamCancellation": true,
          "throughput": {
            "p50": 101,
            "p75": 81,
            "p90": 60.4,
            "p95": 50,
            "p99": 33
          }
        },
        {
          "provider": "InferenceNet",
          "tag": "inference-net/us",
          "tier": null,
          "rates": [
            0.13,
            0.026,
            0.4
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "565f1577-f737-412c-9690-0a414ba8fb84",
          "cacheHitRate": 0.9287640294449717,
          "streamCancellation": true,
          "throughput": {
            "p50": 106,
            "p75": 82,
            "p90": 64,
            "p95": 55,
            "p99": 39.29
          }
        },
        {
          "provider": "InferenceNet",
          "tag": "inference-net/fp4",
          "tier": null,
          "rates": [
            0.13,
            0.026,
            0.4
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "7688c4bb-df42-4097-a964-cf038b69f7f2",
          "cacheHitRate": 0.3018776826958317,
          "streamCancellation": true,
          "throughput": {
            "p50": 97,
            "p75": 73,
            "p90": 57,
            "p95": 48,
            "p99": 37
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
          "cacheHitRate": 0.8495622593231954,
          "streamCancellation": true,
          "throughput": {
            "p50": 168,
            "p75": 122,
            "p90": 91,
            "p95": 76,
            "p99": 57
          }
        },
        {
          "provider": "Inworld",
          "tag": "inworld",
          "tier": null,
          "rates": [
            0.15,
            0.03,
            0.5
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "f1e7c5c4-56e9-4278-81c1-b988de9d8f88",
          "cacheHitRate": 0.9066979140341569,
          "streamCancellation": false,
          "throughput": {
            "p50": 148,
            "p75": 104,
            "p90": 71,
            "p95": 53.3,
            "p99": 23.26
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
          "cacheHitRate": 0.9249797004332353,
          "streamCancellation": true,
          "throughput": {
            "p50": 261,
            "p75": 177,
            "p90": 129,
            "p95": 106.2,
            "p99": 69.72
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
          "cacheHitRate": 0.49323699960899614,
          "streamCancellation": true,
          "throughput": {
            "p50": 27,
            "p75": 22,
            "p90": 17,
            "p95": 15,
            "p99": 10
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
          "cacheHitRate": 0.6846670853660907,
          "streamCancellation": false,
          "throughput": {
            "p50": 146,
            "p75": 75,
            "p90": 22,
            "p95": 9,
            "p99": 3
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
          "cacheHitRate": 0.40245900118028205,
          "streamCancellation": false,
          "throughput": {
            "p50": 97,
            "p75": 49,
            "p90": 31,
            "p95": 22,
            "p99": 10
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
          "cacheHitRate": 0.8677760992920517,
          "streamCancellation": true,
          "throughput": {
            "p50": 136,
            "p75": 98,
            "p90": 71,
            "p95": 59,
            "p99": 38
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
          "cacheHitRate": 0.654744106402025,
          "streamCancellation": true,
          "throughput": {
            "p50": 41,
            "p75": 24,
            "p90": 12,
            "p95": 9,
            "p99": 5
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
          "cacheHitRate": 0.6134486388877268,
          "streamCancellation": true,
          "throughput": {
            "p50": 284,
            "p75": 189,
            "p90": 138,
            "p95": 114,
            "p99": 79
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
          "cacheHitRate": 0.7749232595834239,
          "streamCancellation": true,
          "throughput": {
            "p50": 139,
            "p75": 106,
            "p90": 83,
            "p95": 73,
            "p99": 57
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
          "cacheHitRate": 0.6611355868715113,
          "streamCancellation": true,
          "throughput": {
            "p50": 122,
            "p75": 90.5,
            "p90": 69,
            "p95": 55,
            "p99": 37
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
          "cacheHitRate": 0.8007450840383226,
          "streamCancellation": true,
          "throughput": {
            "p50": 103,
            "p75": 83,
            "p90": 61,
            "p95": 39,
            "p99": 14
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
          "cacheHitRate": 0.8134243880671833,
          "streamCancellation": true,
          "throughput": {
            "p50": 52,
            "p75": 42,
            "p90": 35,
            "p95": 31,
            "p99": 22
          }
        },
        {
          "provider": "Inceptron",
          "tag": "inceptron/fp8",
          "tier": null,
          "rates": [
            0.16,
            0.04,
            0.5
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "ab94d8f1-6d0e-4f86-9951-c8bbf2b5a562",
          "cacheHitRate": 0.7010609720602657,
          "streamCancellation": false,
          "throughput": {
            "p50": 117,
            "p75": 75,
            "p90": 46,
            "p95": 30,
            "p99": 12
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
          "cacheHitRate": 0.9038510284936607,
          "streamCancellation": true,
          "throughput": {
            "p50": 15,
            "p75": 13,
            "p90": 12,
            "p95": 11,
            "p99": 9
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
          "cacheHitRate": 0.5470989094595159,
          "streamCancellation": true,
          "throughput": {
            "p50": 39,
            "p75": 30,
            "p90": 27,
            "p95": 25,
            "p99": 16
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
          "cacheHitRate": 0.902606208861015,
          "streamCancellation": true,
          "throughput": {
            "p50": 239,
            "p75": 156,
            "p90": 96,
            "p95": 74.9,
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
          "cacheHitRate": 0.9272109945039824,
          "streamCancellation": true,
          "throughput": {
            "p50": 144,
            "p75": 111,
            "p90": 96,
            "p95": 90,
            "p99": 64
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
          "cacheHitRate": 0.8525542607482267,
          "streamCancellation": true,
          "throughput": {
            "p50": 129,
            "p75": 112,
            "p90": 78,
            "p95": 72,
            "p99": 58
          }
        },
        {
          "provider": "Ionstream",
          "tag": "ionstream/nvfp4",
          "tier": null,
          "rates": [
            0.22,
            0.05,
            0.2
          ],
          "status": 0,
          "quantization": "nvfp4",
          "privacy": "private",
          "endpointId": "04e6c4a9-e7dc-4cc5-8b51-cdc18f867992",
          "cacheHitRate": 0.8716088914500228,
          "streamCancellation": true,
          "throughput": {
            "p50": 166,
            "p75": 127,
            "p90": 96,
            "p95": 80,
            "p99": 47.91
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
          "cacheHitRate": 0.8064815161532181,
          "streamCancellation": true,
          "throughput": {
            "p50": 143,
            "p75": 106,
            "p90": 76,
            "p95": 62.2,
            "p99": 40.84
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
          "cacheHitRate": 0.8105223117560877,
          "streamCancellation": true,
          "throughput": {
            "p50": 276,
            "p75": 201,
            "p90": 141,
            "p95": 114,
            "p99": 65.03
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
          "cacheHitRate": 0.7641385514631112,
          "streamCancellation": true,
          "throughput": {
            "p50": 349,
            "p75": 242,
            "p90": 184,
            "p95": 157,
            "p99": 103.91
          }
        }
      ]
    },
    {
      "id": "tencent/hy4-flash",
      "name": "Hy4 flash",
      "rank": 5,
      "volume": "6.37T",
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
          "cacheHitRate": 0.9550273490607732,
          "streamCancellation": true,
          "throughput": {
            "p50": 138,
            "p75": 112,
            "p90": 87,
            "p95": 70,
            "p99": 39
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
          "cacheHitRate": 0.8880715179355944,
          "streamCancellation": false,
          "throughput": {
            "p50": 58,
            "p75": 36,
            "p90": 29,
            "p95": 24,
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
          "cacheHitRate": 0.6143167243625193,
          "streamCancellation": true,
          "throughput": {
            "p50": 75,
            "p75": 36,
            "p90": 20,
            "p95": 14,
            "p99": 9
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
          "cacheHitRate": 0.31157376414313476,
          "streamCancellation": true,
          "throughput": {
            "p50": 71,
            "p75": 60,
            "p90": 50,
            "p95": 44,
            "p99": 16.02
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
          "cacheHitRate": 0.9475505847492404,
          "streamCancellation": false,
          "throughput": {
            "p50": 78,
            "p75": 42,
            "p90": 25,
            "p95": 19,
            "p99": 12
          }
        }
      ]
    },
    {
      "id": "moonshotai/kimi-k3.1-pro",
      "name": "Kimi K3.1 Pro",
      "rank": 6,
      "volume": "4.61T",
      "endpoints": [
        {
          "provider": "Wafer",
          "tag": "wafer/us",
          "tier": null,
          "rates": [
            0.207,
            0.155,
            8.1
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "9dc2f681-3df0-4f3c-b8f4-5fb564629c5b",
          "cacheHitRate": 0.9186512642686115,
          "streamCancellation": true,
          "throughput": {
            "p50": 144,
            "p75": 106,
            "p90": 58,
            "p95": 40,
            "p99": 19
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
          "cacheHitRate": 0.4536559214675071,
          "streamCancellation": false,
          "throughput": {
            "p50": 80,
            "p75": 53,
            "p90": 38.6,
            "p95": 32,
            "p99": 19.56
          }
        },
        {
          "provider": "Relace",
          "tag": "relace/fp4",
          "tier": null,
          "rates": [
            0.7,
            0.13,
            8
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "23363b6e-be0a-4791-a053-3f43d3df7e97",
          "cacheHitRate": 0.4170682695478812,
          "streamCancellation": true,
          "throughput": {
            "p50": 95,
            "p75": 83,
            "p90": 58,
            "p95": 37,
            "p99": 5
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
          "cacheHitRate": 0.6911684109648764,
          "streamCancellation": true,
          "throughput": {
            "p50": 39,
            "p75": 25,
            "p90": 18,
            "p95": 14,
            "p99": 10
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
          "cacheHitRate": 0.8077364258965398,
          "streamCancellation": true,
          "throughput": {
            "p50": 55,
            "p75": 44,
            "p90": 33.6,
            "p95": 28,
            "p99": 15.48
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
          "cacheHitRate": 0.9150591384127487,
          "streamCancellation": true,
          "throughput": {
            "p50": 71.5,
            "p75": 39.75,
            "p90": 31,
            "p95": 29,
            "p99": 19.49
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
          "cacheHitRate": 0.8487282447027461,
          "streamCancellation": true,
          "throughput": {
            "p50": 74,
            "p75": 61,
            "p90": 45,
            "p95": 33,
            "p99": 18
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
          "cacheHitRate": 0.8662763325838466,
          "streamCancellation": true,
          "throughput": {
            "p50": 70,
            "p75": 58,
            "p90": 46,
            "p95": 38,
            "p99": 22.91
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
          "cacheHitRate": 0.9140662213448195,
          "streamCancellation": true,
          "throughput": {
            "p50": 67,
            "p75": 51,
            "p90": 29,
            "p95": 17,
            "p99": 7.95
          }
        },
        {
          "provider": "Nex AGI",
          "tag": "nex-agi/mxfp4",
          "tier": null,
          "rates": [
            1.38,
            0.138,
            6.9
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "logs",
          "endpointId": "22a5f649-fc8e-4e41-87cb-9fb43c637eef",
          "cacheHitRate": 0.8970695465488235,
          "streamCancellation": false,
          "throughput": {
            "p50": 72,
            "p75": 49,
            "p90": 35,
            "p95": 29,
            "p99": 19.9
          }
        },
        {
          "provider": "Relace",
          "tag": "relace/prime",
          "tier": "priority",
          "rates": [
            1.5,
            0.2,
            8
          ],
          "status": -2,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "53d7a711-e02f-4492-87b6-5bc5636d90b3",
          "cacheHitRate": 0.8780810730526626,
          "streamCancellation": true,
          "throughput": {
            "p50": 52.5,
            "p75": 34.25,
            "p90": 9.5,
            "p95": 4.5,
            "p99": 2.65
          }
        },
        {
          "provider": "Morph",
          "tag": "morph/fp8",
          "tier": null,
          "rates": [
            1.588,
            0.199,
            10.397
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "55900d51-3ed1-4f16-b2d6-c0a74c98d37b",
          "cacheHitRate": 0.7795111598641361,
          "streamCancellation": true,
          "throughput": {
            "p50": 62,
            "p75": 52,
            "p90": 38.8,
            "p95": 31,
            "p99": 21.27
          }
        },
        {
          "provider": "Doubleword",
          "tag": "doubleword/mxfp4/eu",
          "tier": null,
          "rates": [
            1.65,
            0.165,
            8.25
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "794610a5-a6fa-4723-afbf-052f3d54a0c4",
          "cacheHitRate": 0.7738022915005073,
          "streamCancellation": false,
          "throughput": {
            "p50": 120,
            "p75": 88,
            "p90": 65,
            "p95": 54.9,
            "p99": 40
          }
        },
        {
          "provider": "Doubleword",
          "tag": "doubleword/mxfp4",
          "tier": null,
          "rates": [
            1.65,
            0.165,
            8.25
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "5887e06d-10f1-424b-b440-496442340075",
          "cacheHitRate": 0.9232042035576022,
          "streamCancellation": false,
          "throughput": {
            "p50": 137,
            "p75": 105,
            "p90": 76,
            "p95": 60.9,
            "p99": 26.78
          }
        },
        {
          "provider": "Io Net",
          "tag": "io-net/fp4",
          "tier": null,
          "rates": [
            1.7,
            0.17,
            7
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "712e92eb-deda-4b89-9124-128af11f1f9b",
          "cacheHitRate": 0.9300582479786181,
          "streamCancellation": true,
          "throughput": {
            "p50": 86,
            "p75": 58,
            "p90": 43,
            "p95": 35,
            "p99": 26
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
          "cacheHitRate": 0.7243928896694743,
          "streamCancellation": true,
          "throughput": {
            "p50": 87,
            "p75": 52,
            "p90": 31,
            "p95": 23,
            "p99": 16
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
          "cacheHitRate": 0.9316244016577571,
          "streamCancellation": true,
          "throughput": {
            "p50": 152,
            "p75": 124,
            "p90": 89,
            "p95": 60,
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
          "cacheHitRate": 0.879184786290057,
          "streamCancellation": true,
          "throughput": {
            "p50": 61,
            "p75": 45,
            "p90": 35,
            "p95": 30,
            "p99": 13.64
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
          "cacheHitRate": 0.9470053756878037,
          "streamCancellation": true,
          "throughput": {
            "p50": 133,
            "p75": 96,
            "p90": 67,
            "p95": 46,
            "p99": 16
          }
        },
        {
          "provider": "Particle AI",
          "tag": "particle-ai/mxfp4",
          "tier": null,
          "rates": [
            1.914,
            0.191,
            9.569
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "e22f144a-bc42-4bd9-a90d-98048c552b2b",
          "cacheHitRate": 0.928493781868603,
          "streamCancellation": true,
          "throughput": {
            "p50": 133,
            "p75": 106,
            "p90": 85,
            "p95": 70,
            "p99": 42
          }
        },
        {
          "provider": "InferenceNet",
          "tag": "inference-net/us/fast",
          "tier": "priority",
          "rates": [
            2,
            0.2,
            7
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "4889efe8-e336-4e5f-896c-b1d06cb65657",
          "cacheHitRate": 0.953664466089398,
          "streamCancellation": true,
          "throughput": {
            "p50": 82,
            "p75": 68,
            "p90": 55.9,
            "p95": 44,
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
            7
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "ff212546-d734-444e-807e-119081f55d7b",
          "cacheHitRate": 0.9167554075070565,
          "streamCancellation": true,
          "throughput": {
            "p50": 87,
            "p75": 74,
            "p90": 63,
            "p95": 54,
            "p99": 35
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
          "cacheHitRate": 0.9647203349293785,
          "streamCancellation": true,
          "throughput": {
            "p50": 87,
            "p75": 69,
            "p90": 57,
            "p95": 48.8,
            "p99": 41.92
          }
        },
        {
          "provider": "Featherless",
          "tag": "featherless/mxfp4",
          "tier": null,
          "rates": [
            2,
            0.2,
            10
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "8cc41b3b-2eff-4533-88a6-7931601b8177",
          "cacheHitRate": 0.9400032519334846,
          "streamCancellation": true,
          "throughput": {
            "p50": 70,
            "p75": 44,
            "p90": 28,
            "p95": 19,
            "p99": 11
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
          "cacheHitRate": 0.8542273248500418,
          "streamCancellation": false,
          "throughput": {
            "p50": 166,
            "p75": 122,
            "p90": 86,
            "p95": 67.4,
            "p99": 44.24
          }
        },
        {
          "provider": "Inferact vLLM",
          "tag": "inferact-vllm/openrouter",
          "tier": null,
          "rates": [
            2,
            0.25,
            10
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "7037c65f-7342-44c8-b489-2723293a675f",
          "cacheHitRate": 0.9579029022109483,
          "streamCancellation": false,
          "throughput": {
            "p50": 136,
            "p75": 101,
            "p90": 77,
            "p95": 62,
            "p99": 35.29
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
          "cacheHitRate": 0.8438993227572478,
          "streamCancellation": true,
          "throughput": {
            "p50": 93,
            "p75": 63,
            "p90": 39,
            "p95": 26,
            "p99": 13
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
          "cacheHitRate": 0.6927641871267837,
          "streamCancellation": false,
          "throughput": {
            "p50": 139,
            "p75": 110,
            "p90": 85,
            "p95": 69,
            "p99": 28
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
          "cacheHitRate": 0.5014974853547816,
          "streamCancellation": false,
          "throughput": {
            "p50": 47,
            "p75": 37,
            "p90": 26,
            "p95": 21,
            "p99": 10.83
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
          "cacheHitRate": 0.8809996714281683,
          "streamCancellation": true,
          "throughput": {
            "p50": 67,
            "p75": 56.25,
            "p90": 46.6,
            "p95": 35.35,
            "p99": 11.56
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
          "cacheHitRate": 0.9531913405074279,
          "streamCancellation": false,
          "throughput": {
            "p50": 162.5,
            "p75": 121,
            "p90": 81,
            "p95": 59,
            "p99": 36.18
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
          "cacheHitRate": 0.9473230752536386,
          "streamCancellation": true,
          "throughput": {
            "p50": 143,
            "p75": 97,
            "p90": 62,
            "p95": 47.3,
            "p99": 20.66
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
          "cacheHitRate": 0.9667671882250434,
          "streamCancellation": true,
          "throughput": {
            "p50": 115,
            "p75": 67,
            "p90": 31.4,
            "p95": 13.65,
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
          "cacheHitRate": 0.806059203943347,
          "streamCancellation": true,
          "throughput": {
            "p50": 103,
            "p75": 86,
            "p90": 70,
            "p95": 58,
            "p99": 42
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
          "cacheHitRate": 0.9631402364768357,
          "streamCancellation": true,
          "throughput": {
            "p50": 60,
            "p75": 50,
            "p90": 40,
            "p95": 32,
            "p99": 16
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
          "cacheHitRate": 0.9196246096231054,
          "streamCancellation": true,
          "throughput": {
            "p50": 29,
            "p75": 25,
            "p90": 21,
            "p95": 18,
            "p99": 14
          }
        },
        {
          "provider": "Azure",
          "tag": "azure",
          "tier": null,
          "rates": [
            2.3,
            0.23,
            11.5
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "659eb4fe-c206-43b3-9e4a-dafcc42a18ac",
          "cacheHitRate": 0.8322865960918232,
          "streamCancellation": true,
          "throughput": {
            "p50": 90,
            "p75": 49,
            "p90": 36.6,
            "p95": 27.5,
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
          "cacheHitRate": 0.979680385985529,
          "streamCancellation": false,
          "throughput": {
            "p50": 38,
            "p75": 30,
            "p90": 22,
            "p95": 18,
            "p99": 9.87
          }
        },
        {
          "provider": "Particle AI",
          "tag": "particle-ai/mxfp4/fast",
          "tier": "priority",
          "rates": [
            2.5,
            0.167,
            11.8
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "aac3e2a5-7624-4690-8406-fa243f2a774c",
          "cacheHitRate": 0.9534376303434586,
          "streamCancellation": true,
          "throughput": {
            "p50": 155,
            "p75": 129,
            "p90": 106,
            "p95": 91,
            "p99": 52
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
          "cacheHitRate": 0.9850808334311534,
          "streamCancellation": true,
          "throughput": {
            "p50": 64,
            "p75": 44,
            "p90": 40,
            "p95": 34,
            "p99": 17.84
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
          "cacheHitRate": 0.8801847194469108,
          "streamCancellation": false,
          "throughput": {
            "p50": 144.5,
            "p75": 84.5,
            "p90": 55,
            "p95": 45,
            "p99": 32.3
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
          "cacheHitRate": 0.6898112308700054,
          "streamCancellation": true,
          "throughput": {
            "p50": 97.5,
            "p75": 65,
            "p90": 50.1,
            "p95": 42.05,
            "p99": 37.62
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
          "cacheHitRate": 0.5716856628674265,
          "streamCancellation": false,
          "throughput": {
            "p50": 123,
            "p75": 83,
            "p90": 47,
            "p95": 35,
            "p99": 19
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
          "cacheHitRate": 0.6779102799168806,
          "streamCancellation": false,
          "throughput": {
            "p50": 73,
            "p75": 47,
            "p90": 29,
            "p95": 21,
            "p99": 10
          }
        },
        {
          "provider": "Fireworks",
          "tag": "fireworks/ultrafast",
          "tier": "ultrafast",
          "rates": [
            5,
            0.5,
            25
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "121225c8-92b6-4795-9ef1-69f25b3a3462",
          "cacheHitRate": 0.989547417038975,
          "streamCancellation": true,
          "throughput": {
            "p50": 117,
            "p75": 92,
            "p90": 66,
            "p95": 42,
            "p99": 23
          }
        }
      ]
    },
    {
      "id": "z-ai/glm-5.4",
      "name": "GLM 5.4",
      "rank": 7,
      "volume": "3.71T",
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
          "cacheHitRate": 0.933423715679469,
          "streamCancellation": false,
          "throughput": {
            "p50": 137,
            "p75": 103,
            "p90": 75,
            "p95": 54.05,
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
          "cacheHitRate": 0.97313664084666,
          "streamCancellation": false,
          "throughput": {
            "p50": 59,
            "p75": 41,
            "p90": 27,
            "p95": 20,
            "p99": 11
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
          "cacheHitRate": 0.8030352375852501,
          "streamCancellation": false,
          "throughput": {
            "p50": 88,
            "p75": 74.25,
            "p90": 56,
            "p95": 40.45,
            "p99": 19
          }
        },
        {
          "provider": "Mistral",
          "tag": "mistral/nvfp4",
          "tier": null,
          "rates": [
            1.4,
            0.18,
            4.4
          ],
          "status": 0,
          "quantization": "nvfp4",
          "privacy": "private",
          "endpointId": "e539e830-21ea-40f5-a70b-5e91710fd562",
          "cacheHitRate": 0.48851736163024,
          "streamCancellation": false,
          "throughput": {
            "p50": 85,
            "p75": 72,
            "p90": 58,
            "p95": 47,
            "p99": 36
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
          "cacheHitRate": 0.9312687369311684,
          "streamCancellation": true,
          "throughput": {
            "p50": 211.5,
            "p75": 155,
            "p90": 109,
            "p95": 80,
            "p99": 40.91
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
          "cacheHitRate": 0.9065345418593794,
          "streamCancellation": true,
          "throughput": {
            "p50": 95,
            "p75": 72,
            "p90": 49,
            "p95": 39,
            "p99": 21.03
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
          "cacheHitRate": 0.9042582917605844,
          "streamCancellation": true,
          "throughput": {
            "p50": 79,
            "p75": 54.75,
            "p90": 31,
            "p95": 22.75,
            "p99": 13.35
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
          "cacheHitRate": 0.889500406930853,
          "streamCancellation": true,
          "throughput": {
            "p50": 108,
            "p75": 80,
            "p90": 52,
            "p95": 38,
            "p99": 24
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
          "cacheHitRate": 0.9090911258215549,
          "streamCancellation": true,
          "throughput": {
            "p50": 83,
            "p75": 61,
            "p90": 42,
            "p95": 34,
            "p99": 24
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
          "cacheHitRate": 0.9771299463437108,
          "streamCancellation": false,
          "throughput": {
            "p50": 57,
            "p75": 40,
            "p90": 26,
            "p95": 19,
            "p99": 10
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
          "cacheHitRate": 0.08694857023422294,
          "streamCancellation": false,
          "throughput": {
            "p50": 56,
            "p75": 42,
            "p90": 30,
            "p95": 26.3,
            "p99": 18
          }
        },
        {
          "provider": "Inferact vLLM",
          "tag": "inferact-vllm/openrouter",
          "tier": null,
          "rates": [
            2.2,
            0.5,
            6.5
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "71cc7b5a-0cca-472e-8503-863575a86fc4",
          "cacheHitRate": 0.945597040042893,
          "streamCancellation": false,
          "throughput": {
            "p50": 161,
            "p75": 117,
            "p90": 85,
            "p95": 71,
            "p99": 53
          }
        }
      ]
    },
    {
      "id": "minimax/minimax-m3.1-flash",
      "name": "MiniMax M3.1 Flash",
      "rank": 8,
      "volume": "3.37T",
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
          "cacheHitRate": 0.8132948192262464,
          "streamCancellation": true,
          "throughput": {
            "p50": 108,
            "p75": 83,
            "p90": 62,
            "p95": 51,
            "p99": 32.97
          }
        },
        {
          "provider": "Venice",
          "tag": "venice",
          "tier": null,
          "rates": [
            0.0975,
            0.00975,
            0.39
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "1ff00035-a428-4bae-94b0-ed47a6cd0105",
          "cacheHitRate": 0.9079166418203136,
          "streamCancellation": true,
          "throughput": {
            "p50": 285,
            "p75": 163,
            "p90": 89,
            "p95": 58,
            "p99": 27
          }
        },
        {
          "provider": "Doubleword",
          "tag": "doubleword/nvfp4",
          "tier": null,
          "rates": [
            0.11,
            0.011,
            0.48
          ],
          "status": 0,
          "quantization": "nvfp4",
          "privacy": "private",
          "endpointId": "91436691-a227-435b-8af4-2d1484cf7952",
          "cacheHitRate": 0.8878508449762409,
          "streamCancellation": false,
          "throughput": {
            "p50": 192,
            "p75": 150,
            "p90": 116,
            "p95": 95,
            "p99": 66.89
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
          "cacheHitRate": 0.8628962351924087,
          "streamCancellation": true,
          "throughput": {
            "p50": 105,
            "p75": 86,
            "p90": 70,
            "p95": 54,
            "p99": 22.18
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
          "cacheHitRate": 0.19304822932534338,
          "streamCancellation": true,
          "throughput": {
            "p50": 84,
            "p75": 66,
            "p90": 52,
            "p95": 43,
            "p99": 18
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
          "cacheHitRate": 0.9383626896343786,
          "streamCancellation": true,
          "throughput": {
            "p50": 243.5,
            "p75": 120.25,
            "p90": 72,
            "p95": 54.45,
            "p99": 27.47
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
          "cacheHitRate": 0.6013055104220231,
          "streamCancellation": false,
          "throughput": {
            "p50": 67,
            "p75": 50,
            "p90": 38,
            "p95": 24.1,
            "p99": 12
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
          "cacheHitRate": 0.9527480560313243,
          "streamCancellation": true,
          "throughput": {
            "p50": 146,
            "p75": 115,
            "p90": 87,
            "p95": 70,
            "p99": 32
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
          "cacheHitRate": 0.15706050549358563,
          "streamCancellation": true,
          "throughput": {
            "p50": 83,
            "p75": 66,
            "p90": 53,
            "p95": 43,
            "p99": 27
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
          "cacheHitRate": 0.9228445104441407,
          "streamCancellation": true,
          "throughput": {
            "p50": 195,
            "p75": 148,
            "p90": 110,
            "p95": 83,
            "p99": 40.62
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
          "cacheHitRate": 0.9150960104058968,
          "streamCancellation": false,
          "throughput": {
            "p50": 110,
            "p75": 78,
            "p90": 54,
            "p95": 42,
            "p99": 24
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
      "rank": 9,
      "volume": "3.35T",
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
          "status": -5,
          "quantization": "unknown",
          "privacy": "train",
          "endpointId": "72416acd-887a-4940-9ccc-1f22d9e17dbc",
          "cacheHitRate": 0,
          "streamCancellation": true
        }
      ]
    },
    {
      "id": "nvidia/nemotron-3.5-super-vl:free",
      "name": "Nemotron 3.5 Super VL (free)",
      "rank": 10,
      "volume": "3.26T",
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
          "status": -2,
          "quantization": "unknown",
          "privacy": "train",
          "endpointId": "ff554746-2f23-41b4-a264-94ee70f62cc3",
          "cacheHitRate": 0.8741849833374766,
          "streamCancellation": true,
          "throughput": {
            "p50": 82,
            "p75": 62,
            "p90": 43,
            "p95": 32,
            "p99": 18
          }
        }
      ]
    },
    {
      "id": "z-ai/glm-5.3",
      "name": "GLM 5.3",
      "rank": 11,
      "volume": "2.38T",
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
          "cacheHitRate": 0.8861850419145466,
          "streamCancellation": true,
          "throughput": {
            "p50": 110,
            "p75": 87,
            "p90": 68,
            "p95": 54,
            "p99": 27.91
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
          "cacheHitRate": 0.7598139903818341,
          "streamCancellation": true,
          "throughput": {
            "p50": 38,
            "p75": 31,
            "p90": 25,
            "p95": 22,
            "p99": 16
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
          "cacheHitRate": 0.7796950911610543,
          "streamCancellation": true,
          "throughput": {
            "p50": 111,
            "p75": 90,
            "p90": 71,
            "p95": 57,
            "p99": 28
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
          "cacheHitRate": 0.9085404899885544,
          "streamCancellation": true,
          "throughput": {
            "p50": 121,
            "p75": 89,
            "p90": 60,
            "p95": 46,
            "p99": 26.91
          }
        },
        {
          "provider": "InferenceNet",
          "tag": "inference-net/us",
          "tier": null,
          "rates": [
            0.32,
            0.085,
            2.8
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "1061ce74-29d3-48aa-9023-6cd65a1f4fef",
          "cacheHitRate": 0.8525046171017185,
          "streamCancellation": true,
          "throughput": {
            "p50": 87,
            "p75": 71,
            "p90": 56,
            "p95": 44,
            "p99": 23
          }
        },
        {
          "provider": "InferenceNet",
          "tag": "inference-net/fp4",
          "tier": null,
          "rates": [
            0.32,
            0.085,
            2.8
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "11786268-f727-4553-928a-5b0d8033b513",
          "cacheHitRate": 0.8285324447111501,
          "streamCancellation": true,
          "throughput": {
            "p50": 85,
            "p75": 73,
            "p90": 61,
            "p95": 53,
            "p99": 37.57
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
          "cacheHitRate": 0.8445850832351768,
          "streamCancellation": true,
          "throughput": {
            "p50": 105,
            "p75": 85,
            "p90": 61,
            "p95": 45,
            "p99": 34
          }
        },
        {
          "provider": "Doubleword",
          "tag": "doubleword/nvfp4/eu",
          "tier": null,
          "rates": [
            0.45,
            0.0675,
            1.75
          ],
          "status": 0,
          "quantization": "nvfp4",
          "privacy": "private",
          "endpointId": "c7b3d21f-8b3b-41a0-b6a4-8e39d2fe0ea2",
          "cacheHitRate": 0.8329999047535149,
          "streamCancellation": false,
          "throughput": {
            "p50": 88,
            "p75": 70,
            "p90": 56,
            "p95": 47,
            "p99": 31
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
          "cacheHitRate": 0.6005370629528605,
          "streamCancellation": false,
          "throughput": {
            "p50": 75,
            "p75": 63,
            "p90": 52,
            "p95": 44,
            "p99": 25.22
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
          "cacheHitRate": 0.2799497380212902,
          "streamCancellation": true
        },
        {
          "provider": "Cloudflare",
          "tag": "cloudflare",
          "tier": null,
          "rates": [
            0.45,
            0.0001,
            2
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "a243c90a-4976-4c24-81cb-0370f9232eb3",
          "cacheHitRate": 0.8964025782333925,
          "streamCancellation": true,
          "throughput": {
            "p50": 84,
            "p75": 65,
            "p90": 48,
            "p95": 40,
            "p99": 30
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
          "cacheHitRate": 0.9305776096459216,
          "streamCancellation": false,
          "throughput": {
            "p50": 58,
            "p75": 47,
            "p90": 35.7,
            "p95": 28,
            "p99": 18.57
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
          "cacheHitRate": 0.8571455182105292,
          "streamCancellation": false,
          "throughput": {
            "p50": 71,
            "p75": 61,
            "p90": 54,
            "p95": 49,
            "p99": 38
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
          "cacheHitRate": 0.9065993515432674,
          "streamCancellation": true,
          "throughput": {
            "p50": 129,
            "p75": 109,
            "p90": 87,
            "p95": 68,
            "p99": 38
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
          "cacheHitRate": 0.950727793040572,
          "streamCancellation": false,
          "throughput": {
            "p50": 146,
            "p75": 114,
            "p90": 88,
            "p95": 74,
            "p99": 45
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
          "cacheHitRate": 0.8300423720439191,
          "streamCancellation": true,
          "throughput": {
            "p50": 74.5,
            "p75": 61,
            "p90": 50,
            "p95": 41,
            "p99": 13.54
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
          "cacheHitRate": 0.9372008320814713,
          "streamCancellation": true,
          "throughput": {
            "p50": 108,
            "p75": 81,
            "p90": 62.3,
            "p95": 52.15,
            "p99": 33
          }
        },
        {
          "provider": "Inceptron",
          "tag": "inceptron/fp4",
          "tier": null,
          "rates": [
            0.6,
            0.11,
            1.98
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "fcd269ed-cf26-4492-a7de-57bb66d6b3ea",
          "cacheHitRate": 0.9446079276116859,
          "streamCancellation": false,
          "throughput": {
            "p50": 119,
            "p75": 70.25,
            "p90": 38.5,
            "p95": 28,
            "p99": 11.3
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
          "cacheHitRate": 0.8118760878664099,
          "streamCancellation": false,
          "throughput": {
            "p50": 101,
            "p75": 81,
            "p90": 72,
            "p95": 68,
            "p99": 57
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
          "cacheHitRate": 0.6166885236464553,
          "streamCancellation": false,
          "throughput": {
            "p50": 52,
            "p75": 48,
            "p90": 35,
            "p95": 31,
            "p99": 24.54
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
          "cacheHitRate": 0.9391906321902743,
          "streamCancellation": true,
          "throughput": {
            "p50": 89,
            "p75": 62,
            "p90": 48,
            "p95": 37.2,
            "p99": 18.16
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
          "cacheHitRate": 0.7003922057113064,
          "streamCancellation": true,
          "throughput": {
            "p50": 120,
            "p75": 103,
            "p90": 91,
            "p95": 85,
            "p99": 71.91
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
          "cacheHitRate": 0.8823334501665481,
          "streamCancellation": true,
          "throughput": {
            "p50": 73,
            "p75": 54,
            "p90": 44,
            "p95": 39,
            "p99": 30.07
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
          "cacheHitRate": 0.4405251723056413,
          "streamCancellation": true,
          "throughput": {
            "p50": 72,
            "p75": 54,
            "p90": 33,
            "p95": 17.5,
            "p99": 6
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
          "cacheHitRate": 0.7772104393768137,
          "streamCancellation": true,
          "throughput": {
            "p50": 116,
            "p75": 96,
            "p90": 76,
            "p95": 43.85,
            "p99": 10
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
          "cacheHitRate": 0.34997118432834184,
          "streamCancellation": true,
          "throughput": {
            "p50": 106,
            "p75": 86,
            "p90": 69,
            "p95": 58,
            "p99": 34.35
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
          "cacheHitRate": 0.7182205616511276,
          "streamCancellation": true,
          "throughput": {
            "p50": 120,
            "p75": 103,
            "p90": 90,
            "p95": 81,
            "p99": 52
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
          "cacheHitRate": 0.9441793140509478,
          "streamCancellation": true,
          "throughput": {
            "p50": 58,
            "p75": 44,
            "p90": 36,
            "p95": 32,
            "p99": 25
          }
        },
        {
          "provider": "BaseTen",
          "tag": "baseten/fp4/us",
          "tier": null,
          "rates": [
            1.078,
            0.1078,
            3.388
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "5e1c1e2e-7a35-4a5a-b406-0a68a100a4b8",
          "cacheHitRate": 0.9382086846918346,
          "streamCancellation": true,
          "throughput": {
            "p50": 116,
            "p75": 87,
            "p90": 66.3,
            "p95": 51.15,
            "p99": 35
          }
        },
        {
          "provider": "BaseTen",
          "tag": "baseten/fp4",
          "tier": null,
          "rates": [
            1.078,
            0.1078,
            3.388
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "98b6133d-ac3d-4d5c-856f-593d9d5fbaa0",
          "cacheHitRate": 0.9522446472938509,
          "streamCancellation": true,
          "throughput": {
            "p50": 94,
            "p75": 77,
            "p90": 61,
            "p95": 50,
            "p99": 34.47
          }
        },
        {
          "provider": "Mistral",
          "tag": "mistral/contributor",
          "tier": null,
          "rates": [
            1.12,
            0.112,
            3.52
          ],
          "status": 0,
          "quantization": "nvfp4",
          "privacy": "train",
          "endpointId": "5cb095e2-b555-42bb-b413-77ab8fe02c57",
          "cacheHitRate": 0.017277212748449376,
          "streamCancellation": false,
          "throughput": {
            "p50": 100.5,
            "p75": 86.75,
            "p90": 71.7,
            "p95": 68.85,
            "p99": 55.84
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
          "cacheHitRate": 0.8440424878125753,
          "streamCancellation": false,
          "throughput": {
            "p50": 63,
            "p75": 39,
            "p90": 29,
            "p95": 22,
            "p99": 8.72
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
          "cacheHitRate": 0.49514940842555094,
          "streamCancellation": true,
          "throughput": {
            "p50": 48,
            "p75": 32,
            "p90": 24,
            "p95": 20,
            "p99": 10.37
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
          "cacheHitRate": 0.877084109864257,
          "streamCancellation": true,
          "throughput": {
            "p50": 155,
            "p75": 121,
            "p90": 91,
            "p95": 77,
            "p99": 52.58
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
          "cacheHitRate": 0.6678842172789078,
          "streamCancellation": true,
          "throughput": {
            "p50": 126,
            "p75": 111,
            "p90": 97,
            "p95": 88,
            "p99": 65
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
          "cacheHitRate": 0.5950151696438299,
          "streamCancellation": false,
          "throughput": {
            "p50": 49,
            "p75": 40,
            "p90": 33,
            "p95": 26,
            "p99": 17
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
          "cacheHitRate": 0.8171782477508424,
          "streamCancellation": false,
          "throughput": {
            "p50": 170.5,
            "p75": 111.75,
            "p90": 85,
            "p95": 71.35,
            "p99": 35.28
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
          "cacheHitRate": 0.7556679178827065,
          "streamCancellation": false,
          "throughput": {
            "p50": 93,
            "p75": 71,
            "p90": 53,
            "p95": 41,
            "p99": 21.35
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
          "cacheHitRate": 0.4664205947797047,
          "streamCancellation": true,
          "throughput": {
            "p50": 177.5,
            "p75": 130,
            "p90": 103.8,
            "p95": 93.35,
            "p99": 73.37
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
          "cacheHitRate": 0.7036887357081127,
          "streamCancellation": true,
          "throughput": {
            "p50": 123,
            "p75": 94,
            "p90": 73,
            "p95": 51,
            "p99": 27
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
          "cacheHitRate": 0.508420390231472,
          "streamCancellation": true,
          "throughput": {
            "p50": 60,
            "p75": 26,
            "p90": 15,
            "p95": 11,
            "p99": 8.4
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
          "cacheHitRate": 0.8441190151795702,
          "streamCancellation": true,
          "throughput": {
            "p50": 96,
            "p75": 75,
            "p90": 52,
            "p95": 42,
            "p99": 27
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
          "cacheHitRate": 0.3843133490135842,
          "streamCancellation": false,
          "throughput": {
            "p50": 137,
            "p75": 91,
            "p90": 60,
            "p95": 50,
            "p99": 26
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
          "cacheHitRate": 0.9717941407299835,
          "streamCancellation": true,
          "throughput": {
            "p50": 167,
            "p75": 114,
            "p90": 74.7,
            "p95": 57.85,
            "p99": 37.77
          }
        },
        {
          "provider": "BaseTen",
          "tag": "baseten/us/fast",
          "tier": "priority",
          "rates": [
            1.617,
            0.1617,
            5.082
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "a8f798b5-02d2-4271-81cf-d44b073aeab0",
          "cacheHitRate": 0.8911738116457073,
          "streamCancellation": true,
          "throughput": {
            "p50": 317,
            "p75": 194,
            "p90": 119,
            "p95": 79,
            "p99": 41.8
          }
        },
        {
          "provider": "BaseTen",
          "tag": "baseten/fast",
          "tier": "priority",
          "rates": [
            1.617,
            0.1617,
            5.082
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "1d1b0387-30bf-4b5a-a438-c232ebfc6b2c",
          "cacheHitRate": 0.8058044292758656,
          "streamCancellation": true,
          "throughput": {
            "p50": 227,
            "p75": 178.25,
            "p90": 140,
            "p95": 124.65,
            "p99": 68.65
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
          "cacheHitRate": 0.7369605812048866,
          "streamCancellation": false,
          "throughput": {
            "p50": 127,
            "p75": 84,
            "p90": 49,
            "p95": 32,
            "p99": 16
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
          "cacheHitRate": 0.9052854634345507,
          "streamCancellation": false,
          "throughput": {
            "p50": 91,
            "p75": 49,
            "p90": 36.6,
            "p95": 31.4,
            "p99": 27.28
          }
        },
        {
          "provider": "Doubleword",
          "tag": "doubleword/eu/fast",
          "tier": "priority",
          "rates": [
            2.1,
            0.21,
            6.6
          ],
          "status": 0,
          "quantization": "nvfp4",
          "privacy": "private",
          "endpointId": "e2a6387a-a245-4a3f-8536-942ce58b2fe5",
          "cacheHitRate": 0.9373445147884737,
          "streamCancellation": false,
          "throughput": {
            "p50": 111,
            "p75": 86.75,
            "p90": 63.5,
            "p95": 51.75,
            "p99": 33.05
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
          "cacheHitRate": 0.6614407990783185,
          "streamCancellation": false,
          "throughput": {
            "p50": 70,
            "p75": 60.5,
            "p90": 46.8,
            "p95": 43,
            "p99": 27.31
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
          "cacheHitRate": 0.77099851916611,
          "streamCancellation": true,
          "throughput": {
            "p50": 159,
            "p75": 116,
            "p90": 86,
            "p95": 68,
            "p99": 25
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
          "cacheHitRate": 0.9447302398779008,
          "streamCancellation": true,
          "throughput": {
            "p50": 91,
            "p75": 62,
            "p90": 44.9,
            "p95": 40.6,
            "p99": 29
          }
        }
      ]
    },
    {
      "id": "qwen/qwen4-35b-a3b",
      "name": "Qwen4 35B A3B",
      "rank": 12,
      "volume": "2.21T",
      "endpoints": [
        {
          "provider": "Venice",
          "tag": "venice/fp8",
          "tier": null,
          "rates": [
            0.02,
            null,
            0.15
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "4b3cff29-3fdb-48e6-802d-04ed4bf8e0ec",
          "cacheHitRate": 0,
          "streamCancellation": true,
          "throughput": {
            "p50": 114,
            "p75": 85,
            "p90": 65,
            "p95": 54,
            "p99": 30.91
          }
        },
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
          "cacheHitRate": 0.0947995386920506,
          "streamCancellation": false,
          "throughput": {
            "p50": 85,
            "p75": 66,
            "p90": 53,
            "p95": 41,
            "p99": 18.66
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
          "cacheHitRate": 0.8755935206762943,
          "streamCancellation": false,
          "throughput": {
            "p50": 175,
            "p75": 139,
            "p90": 110,
            "p95": 94,
            "p99": 67
          }
        },
        {
          "provider": "Chutes",
          "tag": "chutes/fp4",
          "tier": null,
          "rates": [
            0.036,
            0.0018,
            0.22
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "logs",
          "endpointId": "7aff2353-cdb0-408c-bc0e-6a3512d9ca63",
          "cacheHitRate": 0.6225248884681478,
          "streamCancellation": true,
          "throughput": {
            "p50": 87,
            "p75": 52,
            "p90": 36,
            "p95": 31,
            "p99": 25
          }
        },
        {
          "provider": "Pearl Research",
          "tag": "pearl-research/fp8",
          "tier": null,
          "rates": [
            0.04,
            0.003,
            0.3
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "5d09f3a9-f658-4a33-888f-41ec2ae14a65",
          "cacheHitRate": 0.9119027543670356,
          "streamCancellation": false,
          "throughput": {
            "p50": 145,
            "p75": 88,
            "p90": 59,
            "p95": 48,
            "p99": 29
          }
        },
        {
          "provider": "Io Net",
          "tag": "io-net/fp8",
          "tier": null,
          "rates": [
            0.045,
            0.0023,
            0.268
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "3cb24ce7-74a1-4b71-966f-1124ed9941c9",
          "cacheHitRate": 0.8311479877441815,
          "streamCancellation": true,
          "throughput": {
            "p50": 133,
            "p75": 101,
            "p90": 75,
            "p95": 59,
            "p99": 37
          }
        },
        {
          "provider": "Featherless",
          "tag": "featherless/bf16",
          "tier": null,
          "rates": [
            0.045,
            0.00225,
            0.27
          ],
          "status": 0,
          "quantization": "bf16",
          "privacy": "private",
          "endpointId": "4329bf90-c579-4bc5-a43a-54e4859dcce5",
          "cacheHitRate": 0.8595025674556549,
          "streamCancellation": true,
          "throughput": {
            "p50": 106,
            "p75": 81,
            "p90": 56,
            "p95": 44,
            "p99": 32.31
          }
        },
        {
          "provider": "Makora",
          "tag": "makora/fp4",
          "tier": null,
          "rates": [
            0.06,
            0.003,
            0.34
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "10e68a09-d2a8-4d72-9d3e-88bff7643c08",
          "cacheHitRate": 0.852701398082334,
          "streamCancellation": true,
          "throughput": {
            "p50": 296,
            "p75": 218,
            "p90": 161,
            "p95": 140,
            "p99": 75.91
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
          "cacheHitRate": 0.8459842682108136,
          "streamCancellation": false,
          "throughput": {
            "p50": 186,
            "p75": 142,
            "p90": 106,
            "p95": 80,
            "p99": 43
          }
        },
        {
          "provider": "CoreWeave",
          "tag": "coreweave/bf16",
          "tier": null,
          "rates": [
            0.06,
            0.003,
            0.36
          ],
          "status": 0,
          "quantization": "bf16",
          "privacy": "private",
          "endpointId": "9044fd8f-2db9-4357-93d6-6dbdaf2eda9e",
          "cacheHitRate": 0.09835642843416846,
          "streamCancellation": true,
          "throughput": {
            "p50": 282,
            "p75": 240,
            "p90": 189.7,
            "p95": 160,
            "p99": 110
          }
        },
        {
          "provider": "Inworld",
          "tag": "inworld",
          "tier": null,
          "rates": [
            0.06,
            0.003,
            0.36
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "0e2e9943-d4af-46d2-b633-16938b30126c",
          "cacheHitRate": 0.8282924850398217,
          "streamCancellation": false,
          "throughput": {
            "p50": 355,
            "p75": 237,
            "p90": 154,
            "p95": 121,
            "p99": 66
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
          "cacheHitRate": 0.767996979919823,
          "streamCancellation": true,
          "throughput": {
            "p50": 240,
            "p75": 183,
            "p90": 134,
            "p95": 109,
            "p99": 54.91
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
          "cacheHitRate": 0.4059504407603972,
          "streamCancellation": true,
          "throughput": {
            "p50": 108,
            "p75": 73,
            "p90": 56,
            "p95": 48,
            "p99": 35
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
          "cacheHitRate": 0.8547285573065599,
          "streamCancellation": false,
          "throughput": {
            "p50": 196,
            "p75": 130,
            "p90": 96,
            "p95": 80,
            "p99": 48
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
          "cacheHitRate": 0.8951193041637294,
          "streamCancellation": true,
          "throughput": {
            "p50": 152,
            "p75": 127,
            "p90": 104,
            "p95": 92,
            "p99": 63.85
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
          "cacheHitRate": 0.047788693313791035,
          "streamCancellation": true,
          "throughput": {
            "p50": 113,
            "p75": 92,
            "p90": 75,
            "p95": 64,
            "p99": 41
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
          "cacheHitRate": 0.8933305790601053,
          "streamCancellation": false,
          "throughput": {
            "p50": 96,
            "p75": 86,
            "p90": 72,
            "p95": 58,
            "p99": 36.91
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
          "cacheHitRate": 0.5949714473291294,
          "streamCancellation": false,
          "throughput": {
            "p50": 138.5,
            "p75": 88.5,
            "p90": 60.9,
            "p95": 47.8,
            "p99": 33.11
          }
        }
      ]
    },
    {
      "id": "deepseek/deepseek-v4-flash-0731",
      "name": "DeepSeek V4 Flash 0731",
      "rank": 13,
      "volume": "1.91T",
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
          "cacheHitRate": 0.6028064779582376,
          "streamCancellation": true,
          "throughput": {
            "p50": 89,
            "p75": 67,
            "p90": 51,
            "p95": 44,
            "p99": 27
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
          "cacheHitRate": 0.4239706337304465,
          "streamCancellation": true,
          "throughput": {
            "p50": 198,
            "p75": 174.75,
            "p90": 155,
            "p95": 109,
            "p99": 54.99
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
          "cacheHitRate": 0.6388531324132893,
          "streamCancellation": true,
          "throughput": {
            "p50": 132,
            "p75": 105,
            "p90": 87,
            "p95": 76,
            "p99": 48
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
          "cacheHitRate": 0.6937810757610929,
          "streamCancellation": true,
          "throughput": {
            "p50": 145,
            "p75": 97,
            "p90": 79,
            "p95": 71,
            "p99": 54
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
          "cacheHitRate": 0.8031811626883408,
          "streamCancellation": true,
          "throughput": {
            "p50": 184,
            "p75": 133,
            "p90": 101,
            "p95": 81,
            "p99": 39.91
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
          "cacheHitRate": 0.8776462257986183,
          "streamCancellation": true,
          "throughput": {
            "p50": 101,
            "p75": 73,
            "p90": 53,
            "p95": 42,
            "p99": 26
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
          "cacheHitRate": 0.8227575462551479,
          "streamCancellation": false,
          "throughput": {
            "p50": 118,
            "p75": 97,
            "p90": 77,
            "p95": 65,
            "p99": 36.31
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
          "cacheHitRate": 0.5396907312097108,
          "streamCancellation": true,
          "throughput": {
            "p50": 97,
            "p75": 81,
            "p90": 70.1,
            "p95": 63,
            "p99": 42
          }
        },
        {
          "provider": "Inworld",
          "tag": "inworld",
          "tier": null,
          "rates": [
            0.1,
            0.02,
            0.2
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "e0cc92cb-5ca5-46a7-858a-1fd25b6cf150",
          "cacheHitRate": 0.7066579444625097,
          "streamCancellation": false,
          "throughput": {
            "p50": 100,
            "p75": 76,
            "p90": 61,
            "p95": 53,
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
          "cacheHitRate": 0.9119933686851103,
          "streamCancellation": true,
          "throughput": {
            "p50": 142,
            "p75": 107,
            "p90": 76,
            "p95": 58,
            "p99": 33.62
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
          "cacheHitRate": 0.323354090721359,
          "streamCancellation": true,
          "throughput": {
            "p50": 69,
            "p75": 53,
            "p90": 41,
            "p95": 35,
            "p99": 18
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
          "cacheHitRate": 0.5883023742142683,
          "streamCancellation": true,
          "throughput": {
            "p50": 193,
            "p75": 109.25,
            "p90": 74,
            "p95": 61,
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
          "cacheHitRate": 0.6060712068988658,
          "streamCancellation": true,
          "throughput": {
            "p50": 174,
            "p75": 93,
            "p90": 66,
            "p95": 54,
            "p99": 39.8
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
          "cacheHitRate": 0.6438644707047267,
          "streamCancellation": true,
          "throughput": {
            "p50": 177,
            "p75": 128,
            "p90": 91,
            "p95": 70,
            "p99": 32.91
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
          "cacheHitRate": 0.48731129067730583,
          "streamCancellation": true,
          "throughput": {
            "p50": 156,
            "p75": 137,
            "p90": 117,
            "p95": 104,
            "p99": 75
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
          "cacheHitRate": 0.7082823339551991,
          "streamCancellation": true,
          "throughput": {
            "p50": 74,
            "p75": 59,
            "p90": 47,
            "p95": 42,
            "p99": 34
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
          "cacheHitRate": 0.8558631728451296,
          "streamCancellation": true,
          "throughput": {
            "p50": 89,
            "p75": 74,
            "p90": 60.2,
            "p95": 57.2,
            "p99": 39.64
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
          "cacheHitRate": 0.48724796320396485,
          "streamCancellation": false,
          "throughput": {
            "p50": 22,
            "p75": 20,
            "p90": 19,
            "p95": 17,
            "p99": 12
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
          "cacheHitRate": 0.7932382171062645,
          "streamCancellation": false,
          "throughput": {
            "p50": 101,
            "p75": 71,
            "p90": 48.6,
            "p95": 33.8,
            "p99": 16.6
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
          "cacheHitRate": 0.37343832103335506,
          "streamCancellation": false,
          "throughput": {
            "p50": 106,
            "p75": 72,
            "p90": 51,
            "p95": 43,
            "p99": 29.22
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
      "rank": 14,
      "volume": "1.87T",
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
          "cacheHitRate": 0.623683601277221,
          "streamCancellation": true,
          "throughput": {
            "p50": 104,
            "p75": 78,
            "p90": 59,
            "p95": 48,
            "p99": 20.91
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
          "cacheHitRate": 0.6586168670816501,
          "streamCancellation": true,
          "throughput": {
            "p50": 94,
            "p75": 70,
            "p90": 51,
            "p95": 42,
            "p99": 33
          }
        },
        {
          "provider": "StreamLake",
          "tag": "streamlake/fp8",
          "tier": null,
          "rates": [
            0.084,
            0.0168,
            0.168
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "13515b01-fed6-4afb-a382-ca3b4d7d7b8b",
          "cacheHitRate": 0.756048347519214,
          "streamCancellation": true,
          "throughput": {
            "p50": 109,
            "p75": 74,
            "p90": 51,
            "p95": 43,
            "p99": 29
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
          "cacheHitRate": 0.6525610060740904,
          "streamCancellation": true,
          "throughput": {
            "p50": 152,
            "p75": 123,
            "p90": 97,
            "p95": 83,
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
          "cacheHitRate": 0.6007747154927187,
          "streamCancellation": false,
          "throughput": {
            "p50": 40,
            "p75": 35,
            "p90": 28,
            "p95": 23,
            "p99": 18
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
          "cacheHitRate": 0.7155036891811489,
          "streamCancellation": true,
          "throughput": {
            "p50": 160,
            "p75": 121,
            "p90": 93,
            "p95": 77,
            "p99": 51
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
          "cacheHitRate": 0.34726727119620365,
          "streamCancellation": true,
          "throughput": {
            "p50": 81,
            "p75": 58,
            "p90": 41,
            "p95": 32,
            "p99": 18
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
          "cacheHitRate": 0.6534140877039488,
          "streamCancellation": true,
          "throughput": {
            "p50": 117,
            "p75": 78,
            "p90": 55,
            "p95": 49.8,
            "p99": 35
          }
        }
      ]
    },
    {
      "id": "xiaomi/mimo-v2.6-flash",
      "name": "MiMo-V2.6-Flash",
      "rank": 15,
      "volume": "1.23T",
      "endpoints": [
        {
          "provider": "StreamLake",
          "tag": "streamlake",
          "tier": null,
          "rates": [
            0.14,
            0.0028,
            0.28
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "logs",
          "endpointId": "cbe8fec2-5d4a-4fea-b495-1bb4eb3f4295",
          "cacheHitRate": 0.09226958300807508,
          "streamCancellation": true,
          "throughput": {
            "p50": 36,
            "p75": 28,
            "p90": 24,
            "p95": 21,
            "p99": 16.4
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
          "cacheHitRate": 0.7851965463177208,
          "streamCancellation": true,
          "throughput": {
            "p50": 82,
            "p75": 54,
            "p90": 34,
            "p95": 26.55,
            "p99": 15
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
          "cacheHitRate": 0.952872556395708,
          "streamCancellation": false,
          "throughput": {
            "p50": 36,
            "p75": 27,
            "p90": 22,
            "p95": 19,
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
          "cacheHitRate": 0.3506999606269407,
          "streamCancellation": true,
          "throughput": {
            "p50": 223,
            "p75": 190.5,
            "p90": 126.6,
            "p95": 93.4,
            "p99": 78.4
          }
        },
        {
          "provider": "Makora",
          "tag": "makora/fp8",
          "tier": null,
          "rates": [
            0.35,
            0.06,
            0.28
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "784c9d91-dce7-4a89-adc1-98960547e58e",
          "cacheHitRate": 0.8196661731133698,
          "streamCancellation": true,
          "throughput": {
            "p50": 227,
            "p75": 173,
            "p90": 130,
            "p95": 104,
            "p99": 57
          }
        }
      ]
    },
    {
      "id": "thinkingmachines/inkling-2-small",
      "name": "Inkling 2 Small",
      "rank": 16,
      "volume": "1.07T",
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
          "cacheHitRate": 0.8909844337782958,
          "streamCancellation": false,
          "throughput": {
            "p50": 324.5,
            "p75": 273.5,
            "p90": 216.6,
            "p95": 187.1,
            "p99": 133.1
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
          "cacheHitRate": 0.9496698513475501,
          "streamCancellation": false,
          "throughput": {
            "p50": 182,
            "p75": 110,
            "p90": 65,
            "p95": 47.3,
            "p99": 29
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
          "cacheHitRate": 0.7926552198996417,
          "streamCancellation": true,
          "throughput": {
            "p50": 226,
            "p75": 181,
            "p90": 151,
            "p95": 133,
            "p99": 89
          }
        },
        {
          "provider": "Cerebras",
          "tag": "cerebras/fp16",
          "tier": null,
          "rates": [
            0.19,
            null,
            1.5
          ],
          "status": 0,
          "quantization": "fp16",
          "privacy": "private",
          "endpointId": "fa6e64a0-6b05-4808-933a-8db04d7da5dc",
          "cacheHitRate": 0.6073171132394737,
          "streamCancellation": true,
          "throughput": {
            "p50": 434.5,
            "p75": 291,
            "p90": 220.1,
            "p95": 171.7,
            "p99": 99.55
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
          "cacheHitRate": 0.8501491995498797,
          "streamCancellation": true,
          "throughput": {
            "p50": 193,
            "p75": 85,
            "p90": 66.2,
            "p95": 58.2,
            "p99": 49.44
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
          "cacheHitRate": 0.8300296067347961,
          "streamCancellation": true,
          "throughput": {
            "p50": 280.5,
            "p75": 246.5,
            "p90": 222,
            "p95": 197.9,
            "p99": 168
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
          "cacheHitRate": 0.7614865942776687,
          "streamCancellation": true,
          "throughput": {
            "p50": 67,
            "p75": 40,
            "p90": 12,
            "p95": 8,
            "p99": 5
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
          "cacheHitRate": 0.7472394184423172,
          "streamCancellation": false,
          "throughput": {
            "p50": 238,
            "p75": 181.5,
            "p90": 144,
            "p95": 134,
            "p99": 93.51
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/fp4",
          "tier": null,
          "rates": [
            0.3,
            0.03,
            1
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "bbdb95c2-f953-450c-b1f3-318e8d2f27ac",
          "cacheHitRate": 0.9403546768830185,
          "streamCancellation": true,
          "throughput": {
            "p50": 145,
            "p75": 98,
            "p90": 64.5,
            "p95": 51,
            "p99": 26.75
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
          "cacheHitRate": 0.9911763259355283,
          "streamCancellation": true,
          "throughput": {
            "p50": 90,
            "p75": 73,
            "p90": 33.6,
            "p95": 14,
            "p99": 6.58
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
          "cacheHitRate": 0.2674586961989978,
          "streamCancellation": false,
          "throughput": {
            "p50": 112,
            "p75": 81,
            "p90": 62,
            "p95": 49,
            "p99": 4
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
          "cacheHitRate": 0.7046662762551238,
          "streamCancellation": true,
          "throughput": {
            "p50": 308,
            "p75": 237,
            "p90": 180,
            "p95": 145.1,
            "p99": 64.06
          }
        }
      ]
    },
    {
      "id": "amazon/ergo-1.0",
      "name": "Amazon Ergo",
      "rank": 17,
      "volume": "914B",
      "endpoints": [
        {
          "provider": "Doubleword",
          "tag": "doubleword/mxfp4/eu",
          "tier": null,
          "rates": [
            0.78,
            0.02574,
            2.34
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "b7a113d8-188a-4809-978f-87c4a14c2003",
          "cacheHitRate": 0.9744135507171843,
          "streamCancellation": false,
          "throughput": {
            "p50": 141,
            "p75": 103,
            "p90": 73,
            "p95": 58,
            "p99": 37.39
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
          "cacheHitRate": 0.9657480856326759,
          "streamCancellation": false,
          "throughput": {
            "p50": 123,
            "p75": 93,
            "p90": 66,
            "p95": 51,
            "p99": 27
          }
        },
        {
          "provider": "Chutes",
          "tag": "chutes/mxfp4",
          "tier": null,
          "rates": [
            0.85,
            0.028475,
            2.65
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "logs",
          "endpointId": "23e6388d-8b09-4c96-b498-e12ff71f2fc2",
          "cacheHitRate": 0.08996191792504153,
          "streamCancellation": true,
          "throughput": {
            "p50": 104,
            "p75": 78,
            "p90": 50.2,
            "p95": 38,
            "p99": 21
          }
        },
        {
          "provider": "InferenceNet",
          "tag": "inference-net/mxfp4/us",
          "tier": null,
          "rates": [
            0.9,
            0.027,
            3.65
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "c5eb3f80-f51a-49c2-9c74-34c0a2297916",
          "cacheHitRate": 0.9109429677407357,
          "streamCancellation": true,
          "throughput": {
            "p50": 245,
            "p75": 195,
            "p90": 148,
            "p95": 117,
            "p99": 67.12
          }
        },
        {
          "provider": "InferenceNet",
          "tag": "inference-net/mxfp4",
          "tier": null,
          "rates": [
            0.9,
            0.027,
            3.65
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "39107a0b-bfcd-4049-bc83-f16861884c09",
          "cacheHitRate": 0.5613282139029142,
          "streamCancellation": true,
          "throughput": {
            "p50": 264,
            "p75": 212,
            "p90": 165.6,
            "p95": 137.3,
            "p99": 101.1
          }
        },
        {
          "provider": "PrimaLabs",
          "tag": "primalabs/mxfp4",
          "tier": null,
          "rates": [
            0.95,
            0.0285,
            2.85
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "136196d3-cb8d-49d3-b91b-2e8e4a2dcbfe",
          "cacheHitRate": 0.9810974124193522,
          "streamCancellation": false,
          "throughput": {
            "p50": 181,
            "p75": 125.5,
            "p90": 77,
            "p95": 57,
            "p99": 36.86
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
          "cacheHitRate": 0.9858169712981651,
          "streamCancellation": true,
          "throughput": {
            "p50": 99.5,
            "p75": 73,
            "p90": 61.7,
            "p95": 54.5,
            "p99": 41.42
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
          "cacheHitRate": 0.8699897904990717,
          "streamCancellation": true,
          "throughput": {
            "p50": 143,
            "p75": 105,
            "p90": 76,
            "p95": 63,
            "p99": 42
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
          "cacheHitRate": 0.9345812906313526,
          "streamCancellation": true,
          "throughput": {
            "p50": 202,
            "p75": 137,
            "p90": 90,
            "p95": 67,
            "p99": 29.79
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
          "cacheHitRate": 0.6994055418970244,
          "streamCancellation": true,
          "throughput": {
            "p50": 22,
            "p75": 18,
            "p90": 16,
            "p95": 14,
            "p99": 11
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
          "cacheHitRate": 0.9480775258463305,
          "streamCancellation": false,
          "throughput": {
            "p50": 128,
            "p75": 67,
            "p90": 41,
            "p95": 29,
            "p99": 17.42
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
          "cacheHitRate": 0.9596643757651327,
          "streamCancellation": false,
          "throughput": {
            "p50": 116,
            "p75": 52,
            "p90": 26,
            "p95": 20.4,
            "p99": 13.84
          }
        }
      ]
    },
    {
      "id": "xiaomi/mimo-v2.6-pro",
      "name": "MiMo-V2.6-Pro",
      "rank": 18,
      "volume": "869B",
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
          "cacheHitRate": 0.47609658822463774,
          "streamCancellation": true,
          "throughput": {
            "p50": 42,
            "p75": 30,
            "p90": 23,
            "p95": 18,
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
          "cacheHitRate": 0.9234107577873831,
          "streamCancellation": false,
          "throughput": {
            "p50": 53,
            "p75": 43,
            "p90": 31,
            "p95": 26,
            "p99": 18
          }
        },
        {
          "provider": "PrimaLabs",
          "tag": "primalabs/fp8",
          "tier": null,
          "rates": [
            1.584,
            0.0144,
            3.168
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "88c54a5a-ef06-404a-9445-9f998779850e",
          "cacheHitRate": 0.9093763757666508,
          "streamCancellation": false,
          "throughput": {
            "p50": 131,
            "p75": 96,
            "p90": 71,
            "p95": 53,
            "p99": 20
          }
        }
      ]
    },
    {
      "id": "tencent/hy4",
      "name": "Hy4",
      "rank": 19,
      "volume": "685B",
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
          "cacheHitRate": 0.9656337661610058,
          "streamCancellation": false,
          "throughput": {
            "p50": 44,
            "p75": 28,
            "p90": 17,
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
          "cacheHitRate": 0.9485390201585545,
          "streamCancellation": true,
          "throughput": {
            "p50": 46,
            "p75": 36.5,
            "p90": 28,
            "p95": 24,
            "p99": 16.26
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
          "cacheHitRate": 0.9651087857755862,
          "streamCancellation": true,
          "throughput": {
            "p50": 120,
            "p75": 83,
            "p90": 49.9,
            "p95": 37,
            "p99": 13.78
          }
        }
      ]
    },
    {
      "id": "google/gemma-4-31b-it",
      "name": "Gemma 4 31B",
      "rank": 20,
      "volume": "673B",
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
          "cacheHitRate": 0,
          "streamCancellation": true,
          "throughput": {
            "p50": 47,
            "p75": 40,
            "p90": 35,
            "p95": 8.1,
            "p99": 3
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
          "cacheHitRate": 0.22761763858847212,
          "streamCancellation": false,
          "throughput": {
            "p50": 209,
            "p75": 135,
            "p90": 85,
            "p95": 53,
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
          "cacheHitRate": 0.3672342112314173,
          "streamCancellation": true,
          "throughput": {
            "p50": 93,
            "p75": 70,
            "p90": 57,
            "p95": 46,
            "p99": 26
          }
        },
        {
          "provider": "Featherless",
          "tag": "featherless/fp8",
          "tier": null,
          "rates": [
            0.108,
            0.09,
            0.324
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "84596ce3-1854-4df2-8f97-313a717a505f",
          "cacheHitRate": 0.24289983259564513,
          "streamCancellation": true,
          "throughput": {
            "p50": 96,
            "p75": 60,
            "p90": 35.8,
            "p95": 25,
            "p99": 15.14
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
          "cacheHitRate": 0.25980147010368454,
          "streamCancellation": true,
          "throughput": {
            "p50": 111,
            "p75": 83,
            "p90": 66,
            "p95": 57,
            "p99": 41
          }
        },
        {
          "provider": "Chutes",
          "tag": "chutes/fp4",
          "tier": null,
          "rates": [
            0.12,
            0.0708,
            0.37
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "logs",
          "endpointId": "5a7d69c8-0cb3-4b4b-995d-c711e42bd42e",
          "cacheHitRate": 0.41486915249114603,
          "streamCancellation": true,
          "throughput": {
            "p50": 82,
            "p75": 53,
            "p90": 35,
            "p95": 26,
            "p99": 18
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
          "cacheHitRate": 0.2893265248554959,
          "streamCancellation": false,
          "throughput": {
            "p50": 139,
            "p75": 92,
            "p90": 73,
            "p95": 61,
            "p99": 41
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
          "cacheHitRate": 0.38364772779616074,
          "streamCancellation": true,
          "throughput": {
            "p50": 160,
            "p75": 129,
            "p90": 99,
            "p95": 77,
            "p99": 39
          }
        },
        {
          "provider": "Inworld",
          "tag": "inworld",
          "tier": null,
          "rates": [
            0.13,
            0.065,
            0.38
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "7692f6d7-787f-48f8-9a86-6a462ea69786",
          "cacheHitRate": 0.41320488043268716,
          "streamCancellation": false,
          "throughput": {
            "p50": 183,
            "p75": 134,
            "p90": 99,
            "p95": 83,
            "p99": 54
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
          "cacheHitRate": 0.35193738124066626,
          "streamCancellation": true,
          "throughput": {
            "p50": 63,
            "p75": 46,
            "p90": 33,
            "p95": 26,
            "p99": 18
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
          "cacheHitRate": 0.04146523081516943,
          "streamCancellation": false,
          "throughput": {
            "p50": 123,
            "p75": 103,
            "p90": 74,
            "p95": 60,
            "p99": 33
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
          "cacheHitRate": 0.38753140524352186,
          "streamCancellation": true,
          "throughput": {
            "p50": 74,
            "p75": 66,
            "p90": 60,
            "p95": 56,
            "p99": 19.54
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
          "cacheHitRate": 0.08553589064893395,
          "streamCancellation": true,
          "throughput": {
            "p50": 136,
            "p75": 103,
            "p90": 77,
            "p95": 63,
            "p99": 35.91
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
          "cacheHitRate": 0.33622643726867774,
          "streamCancellation": true,
          "throughput": {
            "p50": 75,
            "p75": 61.25,
            "p90": 48,
            "p95": 42,
            "p99": 29.57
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
            "p50": 60,
            "p75": 43,
            "p90": 29,
            "p95": 22,
            "p99": 12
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
          "cacheHitRate": 0.35804215246084836,
          "streamCancellation": true,
          "throughput": {
            "p50": 50,
            "p75": 40,
            "p90": 34,
            "p95": 32,
            "p99": 28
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
          "cacheHitRate": 0.2894031023680365,
          "streamCancellation": false,
          "throughput": {
            "p50": 104,
            "p75": 90,
            "p90": 71,
            "p95": 54,
            "p99": 29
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
            "p50": 57,
            "p75": 41,
            "p90": 30,
            "p95": 24,
            "p99": 16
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
          "cacheHitRate": 0.3665669129541928,
          "streamCancellation": false,
          "throughput": {
            "p50": 210,
            "p75": 162,
            "p90": 126,
            "p95": 98.55,
            "p99": 47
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
            "p50": 78,
            "p75": 61,
            "p90": 46.8,
            "p95": 36,
            "p99": 22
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
          "cacheHitRate": 0.3744923094075247,
          "streamCancellation": true,
          "throughput": {
            "p50": 116,
            "p75": 97,
            "p90": 77,
            "p95": 63,
            "p99": 37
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
            "p50": 83,
            "p75": 52,
            "p90": 21,
            "p95": 14,
            "p99": 7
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
          "cacheHitRate": 0.14623573444017723,
          "streamCancellation": false,
          "throughput": {
            "p50": 45,
            "p75": 39,
            "p90": 31,
            "p95": 24,
            "p99": 13
          }
        }
      ]
    },
    {
      "id": "deepseek/deepseek-v4-pro-0813",
      "name": "DeepSeek V4 Pro 0813",
      "rank": 21,
      "volume": "625B",
      "endpoints": [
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
          "cacheHitRate": 0.6899741656057667,
          "streamCancellation": true,
          "throughput": {
            "p50": 91,
            "p75": 65,
            "p90": 47,
            "p95": 36,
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
          "cacheHitRate": 0.8388196515718173,
          "streamCancellation": true,
          "throughput": {
            "p50": 75,
            "p75": 50,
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
          "provider": "StreamLake",
          "tag": "streamlake",
          "tier": null,
          "rates": [
            0.768636,
            0.0256212,
            2.305908
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "logs",
          "endpointId": "072c1c23-c069-4242-bb6d-1b30ca5f4eb8",
          "cacheHitRate": 0.758089372589638,
          "streamCancellation": true,
          "throughput": {
            "p50": 86,
            "p75": 74,
            "p90": 59,
            "p95": 47.35,
            "p99": 31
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
          "cacheHitRate": 0.6630051643955343,
          "streamCancellation": true,
          "throughput": {
            "p50": 87,
            "p75": 68,
            "p90": 52,
            "p95": 42,
            "p99": 22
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
          "cacheHitRate": 0.6542497140992817,
          "streamCancellation": true,
          "throughput": {
            "p50": 77,
            "p75": 62.75,
            "p90": 46,
            "p95": 36.35,
            "p99": 21.14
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
          "cacheHitRate": 0.8642778552428669,
          "streamCancellation": true,
          "throughput": {
            "p50": 54,
            "p75": 40,
            "p90": 35,
            "p95": 32.75,
            "p99": 19.25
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
          "cacheHitRate": 0.8079106495084886,
          "streamCancellation": false,
          "throughput": {
            "p50": 62,
            "p75": 50,
            "p90": 41,
            "p95": 35,
            "p99": 26.58
          }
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
          "cacheHitRate": 0.5723252319696204,
          "streamCancellation": true,
          "throughput": {
            "p50": 107.5,
            "p75": 87,
            "p90": 65,
            "p95": 54,
            "p99": 37.13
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
          "cacheHitRate": 0.8480332161689141,
          "streamCancellation": true,
          "throughput": {
            "p50": 67,
            "p75": 52.5,
            "p90": 37,
            "p95": 30,
            "p99": 20
          }
        },
        {
          "provider": "Inworld",
          "tag": "inworld",
          "tier": null,
          "rates": [
            1.32,
            0.044,
            3.96
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "a582f90b-b040-4c5d-b2df-d8e1aef70783",
          "cacheHitRate": 0.8061822783983065,
          "streamCancellation": false,
          "throughput": {
            "p50": 120,
            "p75": 83,
            "p90": 60,
            "p95": 44,
            "p99": 19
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
          "cacheHitRate": 0.17282728518722226,
          "streamCancellation": true,
          "throughput": {
            "p50": 48,
            "p75": 41,
            "p90": 36,
            "p95": 34,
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
          "cacheHitRate": 0.60304844973884,
          "streamCancellation": false,
          "throughput": {
            "p50": 65,
            "p75": 54,
            "p90": 25,
            "p95": 19,
            "p99": 14.69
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
          "cacheHitRate": 0.6903511910183042,
          "streamCancellation": false,
          "throughput": {
            "p50": 68,
            "p75": 41,
            "p90": 28,
            "p95": 23,
            "p99": 12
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
          "cacheHitRate": 0.6821257410655543,
          "streamCancellation": true,
          "throughput": {
            "p50": 42,
            "p75": 38,
            "p90": 35,
            "p95": 32,
            "p99": 26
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
          "cacheHitRate": 0.8536473068932638,
          "streamCancellation": true,
          "throughput": {
            "p50": 57,
            "p75": 50,
            "p90": 44,
            "p95": 39,
            "p99": 30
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
          "cacheHitRate": 0.8648335577262262,
          "streamCancellation": true,
          "throughput": {
            "p50": 137,
            "p75": 101,
            "p90": 73.6,
            "p95": 57,
            "p99": 28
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
          "cacheHitRate": 0.6430546582460098,
          "streamCancellation": false,
          "throughput": {
            "p50": 51,
            "p75": 39,
            "p90": 29,
            "p95": 18,
            "p99": 7
          }
        },
        {
          "provider": "Alibaba",
          "tag": "alibaba",
          "tier": null,
          "rates": [
            1.452,
            0.1452,
            4.356
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "logs",
          "endpointId": "e719d276-b080-47ee-ae4f-63ed656a0b7a",
          "cacheHitRate": 0.8037242160519282,
          "streamCancellation": false,
          "throughput": {
            "p50": 69.5,
            "p75": 58,
            "p90": 49.9,
            "p95": 47,
            "p99": 40.59
          },
          "schedule": [
            {
              "rates": [
                1.452,
                0.1452,
                4.356
              ],
              "utc_start": 0,
              "utc_end": 1400
            },
            {
              "rates": [
                0.726,
                0.0726,
                2.178
              ],
              "utc_start": 1400,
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
          "cacheHitRate": 0.6831250655812825,
          "streamCancellation": true,
          "throughput": {
            "p50": 57,
            "p75": 45,
            "p90": 38,
            "p95": 34,
            "p99": 23.3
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
          "cacheHitRate": 0.3951823247139844,
          "streamCancellation": true,
          "throughput": {
            "p50": 51,
            "p75": 47,
            "p90": 38,
            "p95": 35.9,
            "p99": 32
          }
        }
      ]
    },
    {
      "id": "mistralai/mistral-5-nano",
      "name": "Mistral 5 Nano",
      "rank": 22,
      "volume": "589B",
      "endpoints": [
        {
          "provider": "Mistral",
          "tag": "mistral/contributor",
          "tier": null,
          "rates": [
            0.042,
            0.005,
            0.12
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "train",
          "endpointId": "f2be07e3-bce1-4620-a250-dc6ca72ec32e",
          "cacheHitRate": 0.9407812048062459,
          "streamCancellation": false,
          "throughput": {
            "p50": 204,
            "p75": 142,
            "p90": 92,
            "p95": 67,
            "p99": 43
          }
        },
        {
          "provider": "Mistral",
          "tag": "mistral/zdr",
          "tier": null,
          "rates": [
            0.0525,
            0.00625,
            0.15
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "fe4fdb39-c8d2-43dd-be19-d8b2070f51db",
          "cacheHitRate": 0.9724439469188914,
          "streamCancellation": false,
          "throughput": {
            "p50": 215,
            "p75": 153,
            "p90": 89,
            "p95": 56.55,
            "p99": 25
          }
        }
      ]
    },
    {
      "id": "mistralai/mistral-5-flash",
      "name": "Mistral 5 Flash",
      "rank": 23,
      "volume": "579B",
      "endpoints": [
        {
          "provider": "Mistral",
          "tag": "mistral/contributor",
          "tier": null,
          "rates": [
            0.084,
            0.01,
            0.24
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "train",
          "endpointId": "fbb6b99a-d7a4-4d05-a7cb-33ececb7b61f",
          "cacheHitRate": 0.9049960849040717,
          "streamCancellation": false,
          "throughput": {
            "p50": 127,
            "p75": 92,
            "p90": 59,
            "p95": 43,
            "p99": 21
          }
        },
        {
          "provider": "Mistral",
          "tag": "mistral/zdr",
          "tier": null,
          "rates": [
            0.105,
            0.0125,
            0.3
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "1c20bfc7-3647-43ec-817a-0ad5ce5b2884",
          "cacheHitRate": 0.9560533052942572,
          "streamCancellation": false,
          "throughput": {
            "p50": 141,
            "p75": 102,
            "p90": 68,
            "p95": 50,
            "p99": 27
          }
        }
      ]
    },
    {
      "id": "qwen/qwen3.8-27b",
      "name": "Qwen3.8 27B",
      "rank": 24,
      "volume": "542B",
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
          "cacheHitRate": 0.12616783401464274,
          "streamCancellation": false,
          "throughput": {
            "p50": 49,
            "p75": 42,
            "p90": 28,
            "p95": 24.4,
            "p99": 12.08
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
          "cacheHitRate": 0.5084257858065045,
          "streamCancellation": true,
          "throughput": {
            "p50": 86,
            "p75": 57,
            "p90": 45,
            "p95": 37,
            "p99": 24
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
          "cacheHitRate": 0.7939404095316166,
          "streamCancellation": true,
          "throughput": {
            "p50": 174,
            "p75": 128,
            "p90": 94,
            "p95": 75,
            "p99": 39.19
          }
        },
        {
          "provider": "PrimeIntellect",
          "tag": "primeintellect/flex",
          "tier": "flex",
          "rates": [
            0.056,
            0.046,
            1.81
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "3b527ad0-c5e2-4b70-a913-8774d5b1a887",
          "cacheHitRate": 0.3897920283608727,
          "streamCancellation": false,
          "throughput": {
            "p50": 174,
            "p75": 143.5,
            "p90": 118,
            "p95": 108,
            "p99": 97.48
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
          "cacheHitRate": 0.5004356637569325,
          "streamCancellation": true,
          "throughput": {
            "p50": 26,
            "p75": 13,
            "p90": 11,
            "p95": 10,
            "p99": 9
          }
        },
        {
          "provider": "Chutes",
          "tag": "chutes/fp8",
          "tier": null,
          "rates": [
            0.075,
            0.0204,
            1.56
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "864c5d5b-af7f-4dda-a797-eb7d1e566f2f",
          "cacheHitRate": 0.7399144866456264,
          "streamCancellation": true,
          "throughput": {
            "p50": 46,
            "p75": 38,
            "p90": 32,
            "p95": 26,
            "p99": 6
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
          "cacheHitRate": 0.6562713155329843,
          "streamCancellation": false,
          "throughput": {
            "p50": 222,
            "p75": 136,
            "p90": 88.4,
            "p95": 72.9,
            "p99": 50.76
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
          "cacheHitRate": 0.8093764366863538,
          "streamCancellation": false,
          "throughput": {
            "p50": 142,
            "p75": 107,
            "p90": 68.9,
            "p95": 53.95,
            "p99": 29
          }
        },
        {
          "provider": "Inferact vLLM",
          "tag": "inferact-vllm/nvfp4",
          "tier": null,
          "rates": [
            0.14,
            0.045,
            1.6
          ],
          "status": 0,
          "quantization": "nvfp4",
          "privacy": "private",
          "endpointId": "9ddfdb8d-2449-420c-afae-b8c60412ae53",
          "cacheHitRate": 0.6378239349681187,
          "streamCancellation": false,
          "throughput": {
            "p50": 263,
            "p75": 196,
            "p90": 147.4,
            "p95": 124,
            "p99": 87.04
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
          "cacheHitRate": 0.3951821656048997,
          "streamCancellation": true,
          "throughput": {
            "p50": 59,
            "p75": 42,
            "p90": 29,
            "p95": 23,
            "p99": 13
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
          "cacheHitRate": 0.0045851578440587815,
          "streamCancellation": true,
          "throughput": {
            "p50": 89,
            "p75": 77,
            "p90": 40,
            "p95": 27,
            "p99": 12
          }
        },
        {
          "provider": "CoreWeave",
          "tag": "coreweave/fp8",
          "tier": null,
          "rates": [
            0.2,
            0.15,
            1.25
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "adcebe80-d2d9-40e1-a7a4-37444a12860e",
          "cacheHitRate": 0.7680424330202681,
          "streamCancellation": true,
          "throughput": {
            "p50": 74,
            "p75": 65,
            "p90": 54,
            "p95": 51,
            "p99": 43.52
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
          "cacheHitRate": 0.8828444514527302,
          "streamCancellation": true,
          "throughput": {
            "p50": 164,
            "p75": 135,
            "p90": 108,
            "p95": 87,
            "p99": 44.96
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
          "cacheHitRate": 0.5156779470265516,
          "streamCancellation": true,
          "throughput": {
            "p50": 82,
            "p75": 66,
            "p90": 54,
            "p95": 45,
            "p99": 27.86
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
          "cacheHitRate": 0.44686339040875245,
          "streamCancellation": true,
          "throughput": {
            "p50": 60,
            "p75": 56,
            "p90": 51,
            "p95": 48,
            "p99": 40
          }
        },
        {
          "provider": "PrimeIntellect",
          "tag": "primeintellect/fp8",
          "tier": null,
          "rates": [
            0.227,
            0.047,
            2.079
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "a5d87341-6ae9-4c73-94c3-447f3c3b6373",
          "cacheHitRate": 0.21595912540386206,
          "streamCancellation": false,
          "throughput": {
            "p50": 180,
            "p75": 139.75,
            "p90": 104.7,
            "p95": 87,
            "p99": 54.68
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
          "cacheHitRate": 0.4486786055958891,
          "streamCancellation": true,
          "throughput": {
            "p50": 65,
            "p75": 57,
            "p90": 51.5,
            "p95": 42.75,
            "p99": 27.6
          }
        },
        {
          "provider": "Crusoe",
          "tag": "crusoe/bf16",
          "tier": null,
          "rates": [
            0.25,
            0.15,
            2
          ],
          "status": 0,
          "quantization": "bf16",
          "privacy": "private",
          "endpointId": "5ea61ac9-6001-4bd1-af73-066c3a7d325a",
          "cacheHitRate": 0.6986453275961361,
          "streamCancellation": true,
          "throughput": {
            "p50": 122,
            "p75": 92,
            "p90": 63,
            "p95": 47,
            "p99": 22.9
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
          "cacheHitRate": 0.10642224159957821,
          "streamCancellation": false,
          "throughput": {
            "p50": 21,
            "p75": 17,
            "p90": 11,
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
          "cacheHitRate": 0.9471981490628614,
          "streamCancellation": false,
          "throughput": {
            "p50": 54,
            "p75": 39,
            "p90": 25,
            "p95": 17,
            "p99": 8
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
          "cacheHitRate": 0.8902467256556561,
          "streamCancellation": false,
          "throughput": {
            "p50": 328,
            "p75": 235.5,
            "p90": 134.2,
            "p95": 59,
            "p99": 15.1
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
          "cacheHitRate": 0.011119391090501102,
          "streamCancellation": false,
          "throughput": {
            "p50": 171.5,
            "p75": 138,
            "p90": 105.5,
            "p95": 68.75,
            "p99": 32.9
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
            "p50": 40,
            "p75": 34,
            "p90": 26,
            "p95": 17,
            "p99": 5
          }
        },
        {
          "provider": "Cerebras",
          "tag": "cerebras/fp16",
          "tier": null,
          "rates": [
            0.99,
            null,
            1.49
          ],
          "status": 0,
          "quantization": "fp16",
          "privacy": "private",
          "endpointId": "8eba9d88-f1f1-4280-a5da-29582a63cb76",
          "cacheHitRate": 0.4040410661466484,
          "streamCancellation": true,
          "throughput": {
            "p50": 686,
            "p75": 394.5,
            "p90": 240.4,
            "p95": 151.4,
            "p99": 83.84
          }
        }
      ]
    },
    {
      "id": "z-ai/glm-5.2",
      "name": "GLM 5.2",
      "rank": 25,
      "volume": "508B",
      "endpoints": [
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
          "cacheHitRate": 0.6664335299814096,
          "streamCancellation": true,
          "throughput": {
            "p50": 150,
            "p75": 124,
            "p90": 96,
            "p95": 77,
            "p99": 42
          }
        },
        {
          "provider": "Wafer",
          "tag": "wafer",
          "tier": null,
          "rates": [
            0.19,
            0.18,
            7.6
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "f63eff9a-3ae9-4bad-9303-ba1709491054",
          "cacheHitRate": 0.7784324447563564,
          "streamCancellation": true,
          "throughput": {
            "p50": 143,
            "p75": 115,
            "p90": 83,
            "p95": 68,
            "p99": 31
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
          "cacheHitRate": 0.8045067224490172,
          "streamCancellation": true,
          "throughput": {
            "p50": 63,
            "p75": 50,
            "p90": 35.3,
            "p95": 24,
            "p99": 12
          }
        },
        {
          "provider": "StreamLake",
          "tag": "streamlake/fp8",
          "tier": null,
          "rates": [
            0.55552,
            0.103168,
            1.74592
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "d3402db2-8df2-4611-8495-9c1c08ebc154",
          "cacheHitRate": 0.8715014889890648,
          "streamCancellation": true,
          "throughput": {
            "p50": 37,
            "p75": 28,
            "p90": 21,
            "p95": 19,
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
          "cacheHitRate": 0.5443431060846141,
          "streamCancellation": true,
          "throughput": {
            "p50": 92,
            "p75": 70.25,
            "p90": 50,
            "p95": 37,
            "p99": 15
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
          "cacheHitRate": 0.6291858024350702,
          "streamCancellation": true,
          "throughput": {
            "p50": 208,
            "p75": 164,
            "p90": 73,
            "p95": 65,
            "p99": 52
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
          "cacheHitRate": 0.8689996252634699,
          "streamCancellation": false,
          "throughput": {
            "p50": 63,
            "p75": 58,
            "p90": 53,
            "p95": 51,
            "p99": 43.38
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
          "cacheHitRate": 0.6073700277083557,
          "streamCancellation": true,
          "throughput": {
            "p50": 99,
            "p75": 87,
            "p90": 71,
            "p95": 59.1,
            "p99": 36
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
          "cacheHitRate": 0.6137192905339952,
          "streamCancellation": true,
          "throughput": {
            "p50": 33,
            "p75": 30,
            "p90": 27,
            "p95": 25,
            "p99": 16.94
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
          "cacheHitRate": 0.6220372601804569,
          "streamCancellation": true,
          "throughput": {
            "p50": 92,
            "p75": 70,
            "p90": 48.6,
            "p95": 36.2,
            "p99": 18.56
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
          "cacheHitRate": 0.8410924026198935,
          "streamCancellation": false,
          "throughput": {
            "p50": 66,
            "p75": 51,
            "p90": 40.8,
            "p95": 32.8,
            "p99": 25.24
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
          "cacheHitRate": 0.8017277194705955,
          "streamCancellation": false,
          "throughput": {
            "p50": 68,
            "p75": 61,
            "p90": 56,
            "p95": 47.5,
            "p99": 35.5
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
          "cacheHitRate": 0.7389874705948817,
          "streamCancellation": false,
          "throughput": {
            "p50": 140,
            "p75": 101,
            "p90": 51,
            "p95": 45,
            "p99": 31.76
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
          "cacheHitRate": 0.716278055061328,
          "streamCancellation": true,
          "throughput": {
            "p50": 126,
            "p75": 95,
            "p90": 72.7,
            "p95": 60,
            "p99": 39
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
          "cacheHitRate": 0.7705475469717723,
          "streamCancellation": true,
          "throughput": {
            "p50": 192,
            "p75": 107,
            "p90": 45,
            "p95": 25,
            "p99": 13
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
          "cacheHitRate": 0.7282905594169902,
          "streamCancellation": true,
          "throughput": {
            "p50": 180,
            "p75": 114.5,
            "p90": 97,
            "p95": 88,
            "p99": 66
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
          "cacheHitRate": 0.42839149259927783,
          "streamCancellation": true,
          "throughput": {
            "p50": 176,
            "p75": 122,
            "p90": 84,
            "p95": 66,
            "p99": 43.87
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
          "cacheHitRate": 0.7722805105701246,
          "streamCancellation": true,
          "throughput": {
            "p50": 111,
            "p75": 84,
            "p90": 60.7,
            "p95": 45,
            "p99": 19.37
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
          "cacheHitRate": 0.9043643418126436,
          "streamCancellation": true,
          "throughput": {
            "p50": 76,
            "p75": 66,
            "p90": 47.9,
            "p95": 41.95,
            "p99": 25.78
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
          "cacheHitRate": 0.7433091426427078,
          "streamCancellation": true,
          "throughput": {
            "p50": 202,
            "p75": 166,
            "p90": 125,
            "p95": 106,
            "p99": 76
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
          "cacheHitRate": 0.713775444906266,
          "streamCancellation": true,
          "throughput": {
            "p50": 196,
            "p75": 147.5,
            "p90": 120,
            "p95": 106,
            "p99": 79.22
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
          "cacheHitRate": 0.8259336235244223,
          "streamCancellation": false,
          "throughput": {
            "p50": 103,
            "p75": 69,
            "p90": 32,
            "p95": 25,
            "p99": 21
          }
        }
      ]
    },
    {
      "id": "moonshotai/kimi-k3",
      "name": "Kimi K3",
      "rank": 26,
      "volume": "466B",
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
          "cacheHitRate": 0.9292290258415036,
          "streamCancellation": true,
          "throughput": {
            "p50": 122,
            "p75": 89,
            "p90": 52,
            "p95": 32,
            "p99": 15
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
          "cacheHitRate": 0.9135839813795709,
          "streamCancellation": true,
          "throughput": {
            "p50": 117.5,
            "p75": 88,
            "p90": 37,
            "p95": 33,
            "p99": 26.83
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
          "cacheHitRate": 0.8822290409168141,
          "streamCancellation": true,
          "throughput": {
            "p50": 125,
            "p75": 97,
            "p90": 78,
            "p95": 67,
            "p99": 34.35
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
          "status": -2,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "57615dec-899a-41e7-8cab-1e2914497f0c",
          "cacheHitRate": 0.6733850411043002,
          "streamCancellation": true,
          "throughput": {
            "p50": 59,
            "p75": 45,
            "p90": 33,
            "p95": 26,
            "p99": 22
          }
        },
        {
          "provider": "Makora",
          "tag": "makora/fp4",
          "tier": null,
          "rates": [
            0.8,
            0.3,
            18
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "ef3af8e5-7a36-4eaa-af96-b68ca1dcdb68",
          "cacheHitRate": 0.8285088620029808,
          "streamCancellation": true,
          "throughput": {
            "p50": 106,
            "p75": 82.5,
            "p90": 60,
            "p95": 46.5,
            "p99": 35.1
          }
        },
        {
          "provider": "Inferact vLLM",
          "tag": "inferact-vllm/us",
          "tier": null,
          "rates": [
            1.09,
            0.17,
            11.8
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "03b9dc0f-9d24-4621-8af4-f84edddae6b3",
          "cacheHitRate": 0.4386893035541684,
          "streamCancellation": false,
          "throughput": {
            "p50": 83,
            "p75": 64,
            "p90": 50.6,
            "p95": 46,
            "p99": 36.52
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
          "cacheHitRate": 0.9115434343381938,
          "streamCancellation": true,
          "throughput": {
            "p50": 93,
            "p75": 65,
            "p90": 42,
            "p95": 33,
            "p99": 22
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
          "cacheHitRate": 0.8433249125191534,
          "streamCancellation": true,
          "throughput": {
            "p50": 109.5,
            "p75": 81,
            "p90": 52.7,
            "p95": 41,
            "p99": 33.07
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
          "cacheHitRate": 0.9154293397333386,
          "streamCancellation": true,
          "throughput": {
            "p50": 73,
            "p75": 64,
            "p90": 53,
            "p95": 47,
            "p99": 35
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
          "cacheHitRate": 0.36022531312234995,
          "streamCancellation": true,
          "throughput": {
            "p50": 28,
            "p75": 20,
            "p90": 13,
            "p95": 10,
            "p99": 4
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
          "cacheHitRate": 0.8353756042592301,
          "streamCancellation": true,
          "throughput": {
            "p50": 116.5,
            "p75": 85.75,
            "p90": 55.4,
            "p95": 43.35,
            "p99": 32.47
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
          "cacheHitRate": 0.8995223322770975,
          "streamCancellation": true,
          "throughput": {
            "p50": 117.5,
            "p75": 83,
            "p90": 49,
            "p95": 32.5,
            "p99": 18.55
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
          "cacheHitRate": 0.7926225761041684,
          "streamCancellation": false,
          "throughput": {
            "p50": 61,
            "p75": 43,
            "p90": 30.2,
            "p95": 26,
            "p99": 14.62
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
          "cacheHitRate": 0.8608504401912487,
          "streamCancellation": true,
          "throughput": {
            "p50": 118,
            "p75": 88.5,
            "p90": 71,
            "p95": 56.9,
            "p99": 33.54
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
          "cacheHitRate": 0.6227344386548894,
          "streamCancellation": true,
          "throughput": {
            "p50": 39,
            "p75": 30,
            "p90": 22,
            "p95": 17,
            "p99": 10.65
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
          "cacheHitRate": 0.7548197036265198,
          "streamCancellation": true,
          "throughput": {
            "p50": 103,
            "p75": 87,
            "p90": 75,
            "p95": 67,
            "p99": 48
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
          "cacheHitRate": 0.05609437700665341,
          "streamCancellation": false,
          "throughput": {
            "p50": 109,
            "p75": 86.75,
            "p90": 57,
            "p95": 48.7,
            "p99": 21.42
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
          "cacheHitRate": 0.8936846992238775,
          "streamCancellation": false,
          "throughput": {
            "p50": 143,
            "p75": 99,
            "p90": 65.8,
            "p95": 47.9,
            "p99": 30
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
          "cacheHitRate": 0.9624770369873752,
          "streamCancellation": false,
          "throughput": {
            "p50": 149,
            "p75": 97,
            "p90": 68,
            "p95": 54,
            "p99": 29.91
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
          "cacheHitRate": 0.8575670217643595,
          "streamCancellation": true,
          "throughput": {
            "p50": 116,
            "p75": 83.5,
            "p90": 63.2,
            "p95": 54.1,
            "p99": 36.56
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
          "cacheHitRate": 0.9600446491176438,
          "streamCancellation": true,
          "throughput": {
            "p50": 125,
            "p75": 94,
            "p90": 70,
            "p95": 55.7,
            "p99": 39.27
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
          "cacheHitRate": 0.9141236470648832,
          "streamCancellation": true,
          "throughput": {
            "p50": 82,
            "p75": 64.25,
            "p90": 45.5,
            "p95": 38.5,
            "p99": 35.85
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
          "cacheHitRate": 0.6962835509299294,
          "streamCancellation": true,
          "throughput": {
            "p50": 78,
            "p75": 70,
            "p90": 68,
            "p95": 62.7,
            "p99": 49.98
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
          "cacheHitRate": 0.7310158417318539,
          "streamCancellation": true,
          "throughput": {
            "p50": 102,
            "p75": 89,
            "p90": 71,
            "p95": 56,
            "p99": 28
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
          "cacheHitRate": 0.7156629102259953,
          "streamCancellation": true,
          "throughput": {
            "p50": 56,
            "p75": 35,
            "p90": 21.2,
            "p95": 17,
            "p99": 6.32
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
          "cacheHitRate": 0.8229480013805757,
          "streamCancellation": false,
          "throughput": {
            "p50": 228,
            "p75": 152.25,
            "p90": 91.5,
            "p95": 70.55,
            "p99": 42.46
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
          "cacheHitRate": 0.7745742558987757,
          "streamCancellation": false,
          "throughput": {
            "p50": 78,
            "p75": 72,
            "p90": 65,
            "p95": 60.05,
            "p99": 50.71
          }
        },
        {
          "provider": "Together",
          "tag": "together/us",
          "tier": null,
          "rates": [
            3.75,
            0.375,
            18.75
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "af74698c-4848-4d8c-a202-2b76aafb7b5a",
          "cacheHitRate": 0.8206349316579602,
          "streamCancellation": true,
          "throughput": {
            "p50": 103,
            "p75": 86,
            "p90": 67,
            "p95": 52,
            "p99": 37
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
          "cacheHitRate": 0.6710473469341163,
          "streamCancellation": true,
          "throughput": {
            "p50": 109,
            "p75": 81,
            "p90": 56,
            "p95": 43,
            "p99": 20.98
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
          "cacheHitRate": 0.5819748108211431,
          "streamCancellation": true,
          "throughput": {
            "p50": 58,
            "p75": 37.5,
            "p90": 26.2,
            "p95": 20.7,
            "p99": 14.24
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
          "cacheHitRate": 0.5236018421385473,
          "streamCancellation": true,
          "throughput": {
            "p50": 159,
            "p75": 113.5,
            "p90": 92.5,
            "p95": 78.25,
            "p99": 25.8
          }
        }
      ]
    },
    {
      "id": "google/gemma-4-26b-a4b-it",
      "name": "Gemma 4 26B A4B",
      "rank": 27,
      "volume": "454B",
      "endpoints": [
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
          "cacheHitRate": 0,
          "streamCancellation": false,
          "throughput": {
            "p50": 91,
            "p75": 77,
            "p90": 64,
            "p95": 55,
            "p99": 40
          }
        },
        {
          "provider": "Chutes",
          "tag": "chutes/fp4",
          "tier": null,
          "rates": [
            0.04,
            0.0108,
            0.146
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "logs",
          "endpointId": "e8770fd7-efc7-4854-828b-19d94bfb45d9",
          "cacheHitRate": 0.36754967592234383,
          "streamCancellation": true,
          "throughput": {
            "p50": 91,
            "p75": 66,
            "p90": 47,
            "p95": 38,
            "p99": 24
          }
        },
        {
          "provider": "NextBit",
          "tag": "nextbit/fp4",
          "tier": null,
          "rates": [
            0.05625,
            0.028125,
            0.16875
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "e22ce918-7adb-4e4f-b2e2-c6c5b3066b69",
          "cacheHitRate": 0.367601800813438,
          "streamCancellation": false,
          "throughput": {
            "p50": 132,
            "p75": 106,
            "p90": 87,
            "p95": 75,
            "p99": 48.91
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
          "cacheHitRate": 0.22387786857583425,
          "streamCancellation": true,
          "throughput": {
            "p50": 103,
            "p75": 79,
            "p90": 64,
            "p95": 56,
            "p99": 43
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
          "cacheHitRate": 0.22577389893953131,
          "streamCancellation": true,
          "throughput": {
            "p50": 109,
            "p75": 87,
            "p90": 72,
            "p95": 65,
            "p99": 53.23
          }
        },
        {
          "provider": "Inworld",
          "tag": "inworld",
          "tier": null,
          "rates": [
            0.07,
            0.035,
            0.34
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "b7cbc0c6-74bc-4625-846f-36856f5e0394",
          "cacheHitRate": 0.2830731964668691,
          "streamCancellation": false,
          "throughput": {
            "p50": 114,
            "p75": 95,
            "p90": 79,
            "p95": 70.4,
            "p99": 52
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
            "p50": 81,
            "p75": 71,
            "p90": 59,
            "p95": 51,
            "p99": 38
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
          "cacheHitRate": 0.34104838734002646,
          "streamCancellation": true,
          "throughput": {
            "p50": 177,
            "p75": 143,
            "p90": 119,
            "p95": 107,
            "p99": 83
          }
        },
        {
          "provider": "Inferact vLLM",
          "tag": "inferact-vllm/nvfp4",
          "tier": null,
          "rates": [
            0.08,
            0.04,
            0.24
          ],
          "status": 0,
          "quantization": "nvfp4",
          "privacy": "private",
          "endpointId": "2b5e9d1b-8de2-46ca-ab82-005b8cf4734b",
          "cacheHitRate": 0.320923452744892,
          "streamCancellation": false,
          "throughput": {
            "p50": 205.5,
            "p75": 160,
            "p90": 131,
            "p95": 117,
            "p99": 86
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
          "cacheHitRate": 0.3436165362459259,
          "streamCancellation": true,
          "throughput": {
            "p50": 139,
            "p75": 118,
            "p90": 98.1,
            "p95": 89,
            "p99": 67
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
          "cacheHitRate": 0.0419665068004597,
          "streamCancellation": true,
          "throughput": {
            "p50": 51,
            "p75": 46,
            "p90": 41,
            "p95": 37,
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
          "cacheHitRate": 0.01444471932944372,
          "streamCancellation": false,
          "throughput": {
            "p50": 61,
            "p75": 17,
            "p90": 11,
            "p95": 9,
            "p99": 8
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
          "cacheHitRate": 0.025831929646117153,
          "streamCancellation": false,
          "throughput": {
            "p50": 133,
            "p75": 97,
            "p90": 70,
            "p95": 53,
            "p99": 32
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
          "cacheHitRate": 0.29445176473114437,
          "streamCancellation": true,
          "throughput": {
            "p50": 87,
            "p75": 68,
            "p90": 51.4,
            "p95": 43.7,
            "p99": 35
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
          "cacheHitRate": 0.2577741332084691,
          "streamCancellation": false,
          "throughput": {
            "p50": 106.5,
            "p75": 62,
            "p90": 40,
            "p95": 37.7,
            "p99": 28.11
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
          "cacheHitRate": 0.49303793089554215,
          "streamCancellation": false,
          "throughput": {
            "p50": 34,
            "p75": 28,
            "p90": 24,
            "p95": 22,
            "p99": 17
          }
        }
      ]
    },
    {
      "id": "nvidia/nemotron-3.5-lightning:free",
      "name": "Nemotron 3.5 Lightning (free)",
      "rank": 28,
      "volume": "446B",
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
          "cacheHitRate": 0.8069959557904752,
          "streamCancellation": true,
          "throughput": {
            "p50": 90,
            "p75": 67,
            "p90": 44,
            "p95": 32,
            "p99": 12
          }
        }
      ]
    },
    {
      "id": "openai/gpt-oss-120b",
      "name": "gpt-oss-120b",
      "rank": 29,
      "volume": "441B",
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
          "cacheHitRate": 0.6534449573065364,
          "streamCancellation": true,
          "throughput": {
            "p50": 40,
            "p75": 30,
            "p90": 25,
            "p95": 23,
            "p99": 19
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
          "cacheHitRate": 0.5855490232083553,
          "streamCancellation": true,
          "throughput": {
            "p50": 116,
            "p75": 96,
            "p90": 79,
            "p95": 70,
            "p99": 53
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
          "cacheHitRate": 0.24196819864096622,
          "streamCancellation": true,
          "throughput": {
            "p50": 110,
            "p75": 86,
            "p90": 71,
            "p95": 62,
            "p99": 44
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
          "cacheHitRate": 0.39395101975086466,
          "streamCancellation": true,
          "throughput": {
            "p50": 44,
            "p75": 33,
            "p90": 25,
            "p95": 21,
            "p99": 16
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
          "cacheHitRate": 0.497284327840834,
          "streamCancellation": true,
          "throughput": {
            "p50": 168,
            "p75": 135,
            "p90": 113,
            "p95": 103,
            "p99": 87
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
          "cacheHitRate": 0.19080253278855544,
          "streamCancellation": true,
          "throughput": {
            "p50": 57,
            "p75": 50,
            "p90": 41,
            "p95": 38,
            "p99": 25.14
          }
        },
        {
          "provider": "BaseTen",
          "tag": "baseten/fp4/us",
          "tier": null,
          "rates": [
            0.077,
            0.077,
            0.385
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "8727923e-c4b6-4dac-b5d5-6f2238b35a25",
          "cacheHitRate": 0.4564312016048916,
          "streamCancellation": true,
          "throughput": {
            "p50": 214.5,
            "p75": 186,
            "p90": 168,
            "p95": 146.8,
            "p99": 106.97
          }
        },
        {
          "provider": "BaseTen",
          "tag": "baseten/fp4",
          "tier": null,
          "rates": [
            0.077,
            0.077,
            0.385
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "000e507a-4d52-4dee-927a-8ece3a7b0c28",
          "cacheHitRate": 0.5930135640703139,
          "streamCancellation": true,
          "throughput": {
            "p50": 241,
            "p75": 215,
            "p90": 179,
            "p95": 159,
            "p99": 122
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
          "cacheHitRate": 0.31390219919972473,
          "streamCancellation": false,
          "throughput": {
            "p50": 234,
            "p75": 218,
            "p90": 197,
            "p95": 176,
            "p99": 133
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
          "cacheHitRate": 0.4181919474415488,
          "streamCancellation": true,
          "throughput": {
            "p50": 123,
            "p75": 100,
            "p90": 85,
            "p95": 77,
            "p99": 67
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
          "cacheHitRate": 0.4635406301276859,
          "streamCancellation": false,
          "throughput": {
            "p50": 161,
            "p75": 132,
            "p90": 97,
            "p95": 71,
            "p99": 42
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
            "p50": 183.5,
            "p75": 11.5,
            "p90": 4,
            "p95": 4,
            "p99": 3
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
          "cacheHitRate": 0.868644707454709,
          "streamCancellation": false,
          "throughput": {
            "p50": 296,
            "p75": 174,
            "p90": 115.5,
            "p95": 91,
            "p99": 64.9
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
            "p50": 337,
            "p75": 219,
            "p90": 137,
            "p95": 105,
            "p99": 60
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
            "p50": 64,
            "p75": 49,
            "p90": 35,
            "p95": 29,
            "p99": 20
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
          "cacheHitRate": 0.3478582157201368,
          "streamCancellation": true,
          "throughput": {
            "p50": 203,
            "p75": 174,
            "p90": 155,
            "p95": 135.7,
            "p99": 100.27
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
            "p50": 250,
            "p75": 198.75,
            "p90": 157.8,
            "p95": 136.35,
            "p99": 100.83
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
          "cacheHitRate": 0.031741949202997374,
          "streamCancellation": false,
          "throughput": {
            "p50": 462,
            "p75": 346,
            "p90": 244,
            "p95": 190,
            "p99": 110
          }
        },
        {
          "provider": "Cerebras",
          "tag": "cerebras/fp16",
          "tier": null,
          "rates": [
            0.35,
            null,
            0.75
          ],
          "status": 0,
          "quantization": "fp16",
          "privacy": "private",
          "endpointId": "20cbeb96-747f-42b6-a371-266a1bcd1e6c",
          "cacheHitRate": 0.6840097501671413,
          "streamCancellation": true,
          "throughput": {
            "p50": 878,
            "p75": 565,
            "p90": 391,
            "p95": 310.55,
            "p99": 191
          }
        }
      ]
    },
    {
      "id": "deepseek/deepseek-v4-pro",
      "name": "DeepSeek V4 Pro 0423",
      "rank": 30,
      "volume": "415B",
      "endpoints": [
        {
          "provider": "Relace",
          "tag": "relace/fp4",
          "tier": null,
          "rates": [
            0.881228,
            0.2,
            1.5082
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "2ea81970-3427-4ca6-a707-824832e58904",
          "cacheHitRate": 0.7916337986797984,
          "streamCancellation": true,
          "throughput": {
            "p50": 94,
            "p75": 73,
            "p90": 54,
            "p95": 43,
            "p99": 21
          }
        },
        {
          "provider": "StreamLake",
          "tag": "streamlake/fp8",
          "tier": null,
          "rates": [
            0.891228,
            0.074269,
            1.782456
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "b3598fb1-4093-4373-93ec-4c671abaf943",
          "cacheHitRate": 0.8700142402582763,
          "streamCancellation": true,
          "throughput": {
            "p50": 42,
            "p75": 38,
            "p90": 33,
            "p95": 29,
            "p99": 22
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
          "cacheHitRate": 0.9082604878703008,
          "streamCancellation": false,
          "throughput": {
            "p50": 50,
            "p75": 36,
            "p90": 26,
            "p95": 20.4,
            "p99": 12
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
          "cacheHitRate": 0.5991705285906386,
          "streamCancellation": true,
          "throughput": {
            "p50": 48,
            "p75": 41,
            "p90": 34,
            "p95": 31,
            "p99": 26.59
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
          "cacheHitRate": 0.7606246694222448,
          "streamCancellation": true,
          "throughput": {
            "p50": 52,
            "p75": 38,
            "p90": 29,
            "p95": 25,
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
          "cacheHitRate": 0.7644024253518605,
          "streamCancellation": false,
          "throughput": {
            "p50": 43,
            "p75": 37,
            "p90": 30,
            "p95": 26,
            "p99": 21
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
          "cacheHitRate": 0.850130748735272,
          "streamCancellation": false,
          "throughput": {
            "p50": 85,
            "p75": 66,
            "p90": 48,
            "p95": 38,
            "p99": 29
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
          "cacheHitRate": 0.7401211998594648,
          "streamCancellation": true,
          "throughput": {
            "p50": 47,
            "p75": 42,
            "p90": 34.5,
            "p95": 28.25,
            "p99": 25.65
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
          "cacheHitRate": 0.8464629922622706,
          "streamCancellation": true,
          "throughput": {
            "p50": 129,
            "p75": 74,
            "p90": 47,
            "p95": 37,
            "p99": 24.7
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
          "cacheHitRate": 0.8501486206844535,
          "streamCancellation": true,
          "throughput": {
            "p50": 56,
            "p75": 44,
            "p90": 36,
            "p95": 32,
            "p99": 23.2
          }
        }
      ]
    },
    {
      "id": "thinkingmachines/inkling-2-mini",
      "name": "Inkling 2 Mini",
      "rank": 31,
      "volume": "404B",
      "endpoints": [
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
          "cacheHitRate": 0.15693148192680562,
          "streamCancellation": false,
          "throughput": {
            "p50": 45,
            "p75": 31,
            "p90": 21,
            "p95": 15,
            "p99": 7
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
          "cacheHitRate": 0.7218119977016056,
          "streamCancellation": false,
          "throughput": {
            "p50": 312,
            "p75": 275.25,
            "p90": 234.9,
            "p95": 174.6,
            "p99": 99.22
          }
        },
        {
          "provider": "Chutes",
          "tag": "chutes/fp4",
          "tier": null,
          "rates": [
            0.06,
            0.02838,
            0.24
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "logs",
          "endpointId": "9d9783fc-310e-43aa-a882-4c4455214ca7",
          "cacheHitRate": 0.8691731226815755,
          "streamCancellation": true,
          "throughput": {
            "p50": 89.5,
            "p75": 29.75,
            "p90": 12.3,
            "p95": 10,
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
          "cacheHitRate": 0.8535352316223845,
          "streamCancellation": false,
          "throughput": {
            "p50": 133,
            "p75": 112,
            "p90": 88,
            "p95": 66,
            "p99": 41
          }
        },
        {
          "provider": "Inworld",
          "tag": "inworld",
          "tier": null,
          "rates": [
            0.075,
            0.015,
            0.3
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "c4fffd1e-b9cc-4688-aaa7-a79913a526af",
          "cacheHitRate": 0.9884301209394207,
          "streamCancellation": false,
          "throughput": {
            "p50": 198,
            "p75": 111,
            "p90": 55,
            "p95": 43,
            "p99": 28.58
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
          "cacheHitRate": 0.9024889042934034,
          "streamCancellation": false,
          "throughput": {
            "p50": 184,
            "p75": 143,
            "p90": 103.4,
            "p95": 81.2,
            "p99": 48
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
          "cacheHitRate": 0.9495598687291181,
          "streamCancellation": true,
          "throughput": {
            "p50": 158,
            "p75": 93,
            "p90": 59,
            "p95": 47,
            "p99": 27
          }
        },
        {
          "provider": "Io Net",
          "tag": "io-net/nvfp4",
          "tier": null,
          "rates": [
            0.14,
            0.048,
            0.35
          ],
          "status": 0,
          "quantization": "nvfp4",
          "privacy": "private",
          "endpointId": "79706ebb-13e8-4c8e-9a54-8c0d406c0f70",
          "cacheHitRate": 0.9030229509894385,
          "streamCancellation": true,
          "throughput": {
            "p50": 94,
            "p75": 45,
            "p90": 31,
            "p95": 25,
            "p99": 15.2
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
          "cacheHitRate": 0.9652011622669933,
          "streamCancellation": false,
          "throughput": {
            "p50": 241,
            "p75": 157,
            "p90": 110,
            "p95": 90,
            "p99": 63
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
          "cacheHitRate": 0.833775563042701,
          "streamCancellation": false,
          "throughput": {
            "p50": 247.5,
            "p75": 172.25,
            "p90": 109,
            "p95": 87.25,
            "p99": 63.3
          }
        }
      ]
    },
    {
      "id": "mistralai/mistral-nemo",
      "name": "Mistral Nemo",
      "rank": 32,
      "volume": "378B",
      "endpoints": [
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
            "p50": 31,
            "p75": 22,
            "p90": 17,
            "p95": 15,
            "p99": 10
          }
        },
        {
          "provider": "Io Net",
          "tag": "io-net/fp8",
          "tier": null,
          "rates": [
            0.028,
            0.019,
            0.03
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "3a7bd110-77e6-43b7-aa15-c18f1f68feb8",
          "cacheHitRate": 0.440592126114796,
          "streamCancellation": true,
          "throughput": {
            "p50": 52,
            "p75": 44,
            "p90": 35,
            "p95": 28,
            "p99": 14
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
            "p50": 31,
            "p75": 25,
            "p90": 18,
            "p95": 15,
            "p99": 12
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
          "cacheHitRate": 0.6668159461352162,
          "streamCancellation": false,
          "throughput": {
            "p50": 60,
            "p75": 44,
            "p90": 32,
            "p95": 27,
            "p99": 6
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
          "cacheHitRate": 0.5892924516520749,
          "streamCancellation": true,
          "throughput": {
            "p50": 31,
            "p75": 29,
            "p90": 27,
            "p95": 26,
            "p99": 20
          }
        }
      ]
    },
    {
      "id": "minimax/minimax-m3",
      "name": "MiniMax M3",
      "rank": 33,
      "volume": "354B",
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
          "cacheHitRate": 0.5538866630801258,
          "streamCancellation": true,
          "throughput": {
            "p50": 37,
            "p75": 30,
            "p90": 25,
            "p95": 22,
            "p99": 16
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
          "cacheHitRate": 0.7274974247921427,
          "streamCancellation": true,
          "throughput": {
            "p50": 216,
            "p75": 166,
            "p90": 125,
            "p95": 107.25,
            "p99": 76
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
          "cacheHitRate": 0.8873930651820264,
          "streamCancellation": true,
          "throughput": {
            "p50": 59,
            "p75": 50,
            "p90": 42,
            "p95": 32,
            "p99": 22.42
          }
        },
        {
          "provider": "PrimaLabs",
          "tag": "primalabs/nvfp4",
          "tier": null,
          "rates": [
            0.3,
            0.06,
            1.2
          ],
          "status": 0,
          "quantization": "nvfp4",
          "privacy": "private",
          "endpointId": "1bd80a05-44be-4dc0-ad03-e3685286183c",
          "cacheHitRate": 0.9472973766605661,
          "streamCancellation": false,
          "throughput": {
            "p50": 227,
            "p75": 154,
            "p90": 100,
            "p95": 64.05,
            "p99": 33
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
          "cacheHitRate": 0.868809895349207,
          "streamCancellation": true,
          "throughput": {
            "p50": 129,
            "p75": 103,
            "p90": 70.5,
            "p95": 61,
            "p99": 38.25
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
          "cacheHitRate": 0.9957220402463156,
          "streamCancellation": false,
          "throughput": {
            "p50": 19,
            "p75": 16,
            "p90": 14,
            "p95": 12,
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
          "endpointId": "03ef79d0-404d-4955-92c8-242957fe371a",
          "cacheHitRate": 0.6817044254406331,
          "streamCancellation": true,
          "throughput": {
            "p50": 142,
            "p75": 94,
            "p90": 61,
            "p95": 49,
            "p99": 26
          }
        }
      ]
    },
    {
      "id": "recursive/flint-v1.1:free",
      "name": "Flint 1.1 (free)",
      "rank": 34,
      "volume": "347B",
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
          "cacheHitRate": 0.5950510517197204,
          "streamCancellation": false,
          "throughput": {
            "p50": 20,
            "p75": 16,
            "p90": 12,
            "p95": 9,
            "p99": 5
          }
        }
      ]
    },
    {
      "id": "deepseek/deepseek-v3.2",
      "name": "DeepSeek V3.2",
      "rank": 35,
      "volume": "302B",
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
          "endpointId": "b39a588a-b338-43ba-b046-226b9e24afa8",
          "cacheHitRate": 0.6920374374653094,
          "streamCancellation": false,
          "throughput": {
            "p50": 19,
            "p75": 17,
            "p90": 13,
            "p95": 11,
            "p99": 0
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
          "status": -2,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "f270e10b-1d21-4345-9e4e-662ddb5ba441",
          "cacheHitRate": 0.689301085592002,
          "streamCancellation": true,
          "throughput": {
            "p50": 16,
            "p75": 12,
            "p90": 8,
            "p95": 6,
            "p99": 4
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
            0.63,
            0.07,
            1.12
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "79268b39-fdd2-49ae-bdfc-ef3af90f0c3c",
          "cacheHitRate": 0.3348058880600033,
          "streamCancellation": true,
          "throughput": {
            "p50": 19,
            "p75": 15,
            "p90": 12,
            "p95": 10,
            "p99": 7
          }
        }
      ]
    },
    {
      "id": "qwen/qwen3.6-35b-a3b",
      "name": "Qwen3.6 35B A3B",
      "rank": 36,
      "volume": "220B",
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
          "cacheHitRate": 0.06320577667510671,
          "streamCancellation": false,
          "throughput": {
            "p50": 49,
            "p75": 42,
            "p90": 36,
            "p95": 32,
            "p99": 24.91
          }
        },
        {
          "provider": "PrimeIntellect",
          "tag": "primeintellect/flex",
          "tier": "flex",
          "rates": [
            0.057,
            0.052,
            0.429
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "3c1cf9fa-ff00-42ec-8ee8-01b7d47f1b91",
          "cacheHitRate": 0.09698017525387184,
          "streamCancellation": false,
          "throughput": {
            "p50": 310,
            "p75": 214,
            "p90": 170,
            "p95": 151,
            "p99": 108.11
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
            "p50": 78,
            "p75": 66,
            "p90": 51,
            "p95": 43,
            "p99": 32.4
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
          "cacheHitRate": 0.06579992328859563,
          "streamCancellation": false,
          "throughput": {
            "p50": 59,
            "p75": 43.75,
            "p90": 29,
            "p95": 19,
            "p99": 8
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
          "cacheHitRate": 0.06497559199331002,
          "streamCancellation": true,
          "throughput": {
            "p50": 139,
            "p75": 120,
            "p90": 100,
            "p95": 88,
            "p99": 64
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
          "cacheHitRate": 0.11569356888690911,
          "streamCancellation": true,
          "throughput": {
            "p50": 57,
            "p75": 42,
            "p90": 34,
            "p95": 30,
            "p99": 24
          }
        },
        {
          "provider": "Parasail",
          "tag": "parasail/fp8",
          "tier": null,
          "rates": [
            0.1,
            0.025,
            0.9
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "57ebdffc-b059-4d92-a1ac-94436bae3d31",
          "cacheHitRate": 0.8710477048782811,
          "streamCancellation": true,
          "throughput": {
            "p50": 160,
            "p75": 112,
            "p90": 77,
            "p95": 62,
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
          "cacheHitRate": 0.41557107955016115,
          "streamCancellation": true,
          "throughput": {
            "p50": 101,
            "p75": 82,
            "p90": 68,
            "p95": 59,
            "p99": 43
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
          "cacheHitRate": 0.4326926254256203,
          "streamCancellation": false,
          "throughput": {
            "p50": 299,
            "p75": 199,
            "p90": 140,
            "p95": 119,
            "p99": 93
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
          "cacheHitRate": 0.10369787196513576,
          "streamCancellation": true,
          "throughput": {
            "p50": 128,
            "p75": 66,
            "p90": 31,
            "p95": 25,
            "p99": 16.91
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
          "cacheHitRate": 0.17703020970394298,
          "streamCancellation": false,
          "throughput": {
            "p50": 316,
            "p75": 205,
            "p90": 150.1,
            "p95": 109.2,
            "p99": 51.05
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
            "p50": 55,
            "p75": 36,
            "p90": 28,
            "p95": 19,
            "p99": 16
          }
        }
      ]
    },
    {
      "id": "nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free",
      "name": "Nemotron 3 Nano Omni (free)",
      "rank": 37,
      "volume": "217B",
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
          "status": -5,
          "quantization": "unknown",
          "privacy": "train",
          "endpointId": "36402cf4-40a3-4188-b964-5625d8052cc0",
          "cacheHitRate": 0.7664568554142153,
          "streamCancellation": true,
          "throughput": {
            "p50": 86,
            "p75": 65,
            "p90": 47,
            "p95": 37,
            "p99": 22
          }
        }
      ]
    },
    {
      "id": "mistralai/mistral-large-4-0",
      "name": "Mistral Large 4",
      "rank": 38,
      "volume": "133B",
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
          "cacheHitRate": 0.6912027387293169,
          "streamCancellation": false,
          "throughput": {
            "p50": 101,
            "p75": 82,
            "p90": 59,
            "p95": 41,
            "p99": 17
          }
        }
      ]
    },
    {
      "id": "nvidia/nemotron-3-ultra-550b-a55b",
      "name": "Nemotron 3 Ultra",
      "rank": 39,
      "volume": "125B",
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
          "cacheHitRate": 0.6116664882138436,
          "streamCancellation": false,
          "throughput": {
            "p50": 144,
            "p75": 80.5,
            "p90": 36.8,
            "p95": 22,
            "p99": 12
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
          "cacheHitRate": 0.8251349960652435,
          "streamCancellation": true,
          "throughput": {
            "p50": 129,
            "p75": 99,
            "p90": 79.6,
            "p95": 66.3,
            "p99": 38.6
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
          "cacheHitRate": 0.19169268794279407,
          "streamCancellation": true,
          "throughput": {
            "p50": 88,
            "p75": 55,
            "p90": 39,
            "p95": 29,
            "p99": 17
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
          "cacheHitRate": 0.8181657733327775,
          "streamCancellation": true,
          "throughput": {
            "p50": 205,
            "p75": 140,
            "p90": 95.7,
            "p95": 77,
            "p99": 46.71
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
          "cacheHitRate": 0.5575190544837225,
          "streamCancellation": true,
          "throughput": {
            "p50": 84,
            "p75": 47,
            "p90": 28,
            "p95": 23,
            "p99": 11.58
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
          "cacheHitRate": 0.8983412350768504,
          "streamCancellation": true,
          "throughput": {
            "p50": 123,
            "p75": 98,
            "p90": 74,
            "p95": 61,
            "p99": 37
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
          "cacheHitRate": 0.7317563621740543,
          "streamCancellation": true,
          "throughput": {
            "p50": 168,
            "p75": 143,
            "p90": 124,
            "p95": 113,
            "p99": 82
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
          "cacheHitRate": 0.35808675416317387,
          "streamCancellation": true,
          "throughput": {
            "p50": 154,
            "p75": 95,
            "p90": 56,
            "p95": 40,
            "p99": 23.31
          }
        }
      ]
    },
    {
      "id": "nvidia/nemotron-3.5-super-vl",
      "name": "Nemotron 3.5 Super VL",
      "rank": 40,
      "volume": "120B",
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
          "cacheHitRate": 0.08127185694089635,
          "streamCancellation": false,
          "throughput": {
            "p50": 31,
            "p75": 21,
            "p90": 14,
            "p95": 10,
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
          "cacheHitRate": 0.4382232398638049,
          "streamCancellation": true,
          "throughput": {
            "p50": 274,
            "p75": 162.5,
            "p90": 91,
            "p95": 83,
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
          "cacheHitRate": 0.30007026873888804,
          "streamCancellation": false,
          "throughput": {
            "p50": 149,
            "p75": 113,
            "p90": 89,
            "p95": 81,
            "p99": 62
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
          "cacheHitRate": 0.7862434808806018,
          "streamCancellation": true,
          "throughput": {
            "p50": 421,
            "p75": 276.5,
            "p90": 114,
            "p95": 90.9,
            "p99": 66.78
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
          "cacheHitRate": 0.8113638416634338,
          "streamCancellation": false,
          "throughput": {
            "p50": 270,
            "p75": 168,
            "p90": 99.5,
            "p95": 77,
            "p99": 46.05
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
          "cacheHitRate": 0.7253396409143981,
          "streamCancellation": true,
          "throughput": {
            "p50": 346,
            "p75": 227.5,
            "p90": 116.6,
            "p95": 93.4,
            "p99": 77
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
          "cacheHitRate": 0.14580794898783403,
          "streamCancellation": true,
          "throughput": {
            "p50": 345,
            "p75": 260.75,
            "p90": 137,
            "p95": 94,
            "p99": 63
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
          "cacheHitRate": 0.18876386335629583,
          "streamCancellation": true,
          "throughput": {
            "p50": 305,
            "p75": 250,
            "p90": 184,
            "p95": 145,
            "p99": 81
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
            "p50": 276.5,
            "p75": 162,
            "p90": 92,
            "p95": 68,
            "p99": 36.47
          }
        }
      ]
    },
    {
      "id": "openai/gpt-oss-20b",
      "name": "gpt-oss-20b",
      "rank": 41,
      "volume": "116B",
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
          "cacheHitRate": 0.23775141206678196,
          "streamCancellation": false,
          "throughput": {
            "p50": 94,
            "p75": 75,
            "p90": 60.9,
            "p95": 48,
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
          "cacheHitRate": 0.5696467839205306,
          "streamCancellation": true,
          "throughput": {
            "p50": 68,
            "p75": 54,
            "p90": 40,
            "p95": 31,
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
          "cacheHitRate": 0.4016956151309084,
          "streamCancellation": true,
          "throughput": {
            "p50": 234,
            "p75": 159,
            "p90": 79.4,
            "p95": 64.8,
            "p99": 45.08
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
          "cacheHitRate": 0.28234753419262193,
          "streamCancellation": true,
          "throughput": {
            "p50": 58,
            "p75": 51,
            "p90": 47,
            "p95": 44,
            "p99": 39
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
          "cacheHitRate": 0.09579266908214576,
          "streamCancellation": true,
          "throughput": {
            "p50": 271,
            "p75": 207,
            "p90": 149,
            "p95": 113.5,
            "p99": 58.8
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
          "cacheHitRate": 0.42943452659942055,
          "streamCancellation": true,
          "throughput": {
            "p50": 193,
            "p75": 170,
            "p90": 154,
            "p95": 146,
            "p99": 125.6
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
            "p50": 65.5,
            "p75": 40,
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
            "p50": 407.5,
            "p75": 298,
            "p90": 205,
            "p95": 161.15,
            "p99": 103.06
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
            "p50": 162,
            "p75": 124.25,
            "p90": 90,
            "p95": 74,
            "p99": 46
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
          "cacheHitRate": 0.45138060545699804,
          "streamCancellation": false,
          "throughput": {
            "p50": 579,
            "p75": 410,
            "p90": 280.1,
            "p95": 220.55,
            "p99": 136.91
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
          "cacheHitRate": 0.38676049709986476,
          "streamCancellation": false,
          "throughput": {
            "p50": 183,
            "p75": 143,
            "p90": 124,
            "p95": 115,
            "p99": 102
          }
        }
      ]
    },
    {
      "id": "inclusionai/ling-3.0-flash",
      "name": "Ling 3.0 Flash",
      "rank": 42,
      "volume": "112B",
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
          "cacheHitRate": 0.5491911197693526,
          "streamCancellation": false,
          "throughput": {
            "p50": 120,
            "p75": 101,
            "p90": 82,
            "p95": 70,
            "p99": 49
          }
        }
      ]
    },
    {
      "id": "qwen/qwen3.5-9b",
      "name": "Qwen3.5-9B",
      "rank": 43,
      "volume": "80.5B",
      "endpoints": [
        {
          "provider": "PrimeIntellect",
          "tag": "primeintellect/flex",
          "tier": "flex",
          "rates": [
            0.031,
            0.028,
            0.045
          ],
          "status": 0,
          "quantization": "bf16",
          "privacy": "private",
          "endpointId": "ce2f31de-296c-48f7-bb11-cd4cf51abc12",
          "cacheHitRate": 0.11622009179884406,
          "streamCancellation": false,
          "throughput": {
            "p50": 100,
            "p75": 55,
            "p90": 28,
            "p95": 19,
            "p99": 11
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
          "cacheHitRate": 0.47841761779327757,
          "streamCancellation": false,
          "throughput": {
            "p50": 84,
            "p75": 69,
            "p90": 54,
            "p95": 44,
            "p99": 31.39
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
            "p50": 11,
            "p75": 7,
            "p90": 5.6,
            "p95": 4.2,
            "p99": 1.64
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
          "cacheHitRate": 0.6185077655196227,
          "streamCancellation": false,
          "throughput": {
            "p50": 326,
            "p75": 190,
            "p90": 127,
            "p95": 99.25,
            "p99": 54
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
            "p75": 18,
            "p90": 14,
            "p95": 13,
            "p99": 9.2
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
          "cacheHitRate": 0.04207920233866287,
          "streamCancellation": true,
          "throughput": {
            "p50": 70.5,
            "p75": 36,
            "p90": 13.9,
            "p95": 7,
            "p99": 5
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
            "p50": 27,
            "p75": 18,
            "p90": 10,
            "p95": 6,
            "p99": 2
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
          "cacheHitRate": 0.04480740693869803,
          "streamCancellation": false,
          "throughput": {
            "p50": 231,
            "p75": 188,
            "p90": 104.3,
            "p95": 99.3,
            "p99": 87.83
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
          "cacheHitRate": 0.4352802281204771,
          "streamCancellation": true,
          "throughput": {
            "p50": 134,
            "p75": 96,
            "p90": 74.7,
            "p95": 58.7,
            "p99": 49.61
          }
        }
      ]
    },
    {
      "id": "moonshotai/kimi-k2.6",
      "name": "Kimi K2.6",
      "rank": 44,
      "volume": "79.5B",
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
          "cacheHitRate": 0.5923333699349418,
          "streamCancellation": true,
          "throughput": {
            "p50": 34,
            "p75": 30.75,
            "p90": 27,
            "p95": 22.15,
            "p99": 13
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
          "cacheHitRate": 0.0015945784333266893,
          "streamCancellation": true,
          "throughput": {
            "p50": 37,
            "p75": 17,
            "p90": 13,
            "p95": 11,
            "p99": 7.06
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
          "cacheHitRate": 0.69692083081455,
          "streamCancellation": true,
          "throughput": {
            "p50": 105,
            "p75": 75,
            "p90": 54,
            "p95": 47,
            "p99": 38.6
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
          "cacheHitRate": 0.6653106989293013,
          "streamCancellation": true,
          "throughput": {
            "p50": 74,
            "p75": 65,
            "p90": 56,
            "p95": 48,
            "p99": 42
          }
        },
        {
          "provider": "Inceptron",
          "tag": "inceptron/int4",
          "tier": null,
          "rates": [
            0.7125,
            0.15,
            3.41
          ],
          "status": 0,
          "quantization": "int4",
          "privacy": "private",
          "endpointId": "9bdd7d54-5cfa-4fa8-988b-345ef4b9fd68",
          "cacheHitRate": 0.55936869171123,
          "streamCancellation": false,
          "throughput": {
            "p50": 105,
            "p75": 85,
            "p90": 70,
            "p95": 60,
            "p99": 40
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
          "cacheHitRate": 0.8147190408313962,
          "streamCancellation": true,
          "throughput": {
            "p50": 28,
            "p75": 24,
            "p90": 19,
            "p95": 17,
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
          "cacheHitRate": 0.9112033558327423,
          "streamCancellation": true,
          "throughput": {
            "p50": 58,
            "p75": 45,
            "p90": 38,
            "p95": 34.4,
            "p99": 22.36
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
          "cacheHitRate": 0.3761462265013483,
          "streamCancellation": false,
          "throughput": {
            "p50": 25,
            "p75": 22,
            "p90": 20,
            "p95": 20,
            "p99": 17.24
          }
        },
        {
          "provider": "Azure",
          "tag": "azure",
          "tier": null,
          "rates": [
            0.95,
            0.16,
            4
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "3a42cda9-581f-414c-851c-313ce1d9a80c",
          "cacheHitRate": 0.3268012962070643,
          "streamCancellation": true,
          "throughput": {
            "p50": 128.5,
            "p75": 76,
            "p90": 49,
            "p95": 39,
            "p99": 22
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
          "cacheHitRate": 0.6969315670010744,
          "streamCancellation": true,
          "throughput": {
            "p50": 41,
            "p75": 34,
            "p90": 26,
            "p95": 23,
            "p99": 16.38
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
          "cacheHitRate": 0.5203646706430992,
          "streamCancellation": true,
          "throughput": {
            "p50": 23.5,
            "p75": 17,
            "p90": 14.3,
            "p95": 13.15,
            "p99": 8
          }
        }
      ]
    },
    {
      "id": "prime-intellect/intellect-4:free",
      "name": "INTELLECT-4 (free)",
      "rank": 45,
      "volume": "78.4B",
      "endpoints": [
        {
          "provider": "PrimeIntellect",
          "tag": "primeintellect/mxfp8",
          "tier": null,
          "rates": [
            0,
            null,
            0
          ],
          "status": 0,
          "quantization": "mxfp8",
          "privacy": "train",
          "endpointId": "26c0c5c5-310b-4671-82a0-d64acdb02d15",
          "cacheHitRate": 0.7980052654626026,
          "streamCancellation": false,
          "throughput": {
            "p50": 84,
            "p75": 52,
            "p90": 31,
            "p95": 21,
            "p99": 11
          }
        }
      ]
    },
    {
      "id": "z-ai/glm-5.3:free",
      "name": "GLM 5.3 (free)",
      "rank": 46,
      "volume": "73.2B",
      "endpoints": [
        {
          "provider": "Decart",
          "tag": "decart/fp4",
          "tier": null,
          "rates": [
            0,
            null,
            0
          ],
          "status": -5,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "0632e4fd-14c2-4c2a-ab3e-432288ace080",
          "cacheHitRate": 0.6483804608994312,
          "streamCancellation": false,
          "throughput": {
            "p50": 45,
            "p75": 42,
            "p90": 40,
            "p95": 38,
            "p99": 24
          }
        }
      ]
    },
    {
      "id": "liquid/lfm-3-1.7b:free",
      "name": "LFM3-1.7B (free)",
      "rank": 47,
      "volume": "61.3B",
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
          "cacheHitRate": 0.3472683061471411,
          "streamCancellation": true,
          "throughput": {
            "p50": 252,
            "p75": 183,
            "p90": 100,
            "p95": 64,
            "p99": 30
          }
        }
      ]
    },
    {
      "id": "meta/muse-spark-open",
      "name": "Muse Spark Open",
      "rank": 48,
      "volume": "59.7B",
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
          "cacheHitRate": 0.8214864480266569,
          "streamCancellation": true,
          "throughput": {
            "p50": 475,
            "p75": 251.25,
            "p90": 106.3,
            "p95": 49.65,
            "p99": 29.29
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
          "cacheHitRate": 0.8508018420254798,
          "streamCancellation": true,
          "throughput": {
            "p50": 280.5,
            "p75": 214,
            "p90": 159.5,
            "p95": 109.5,
            "p99": 75.25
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
          "cacheHitRate": 0.6194924981074059,
          "streamCancellation": false,
          "throughput": {
            "p50": 130,
            "p75": 104,
            "p90": 76,
            "p95": 61,
            "p99": 39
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
          "cacheHitRate": 0.7101701460627928,
          "streamCancellation": true,
          "throughput": {
            "p50": 154,
            "p75": 113,
            "p90": 61,
            "p95": 33,
            "p99": 11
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
          "cacheHitRate": 0.9024986623426282,
          "streamCancellation": true,
          "throughput": {
            "p50": 212,
            "p75": 157,
            "p90": 121,
            "p95": 100,
            "p99": 64
          }
        }
      ]
    },
    {
      "id": "moonshotai/kimi-k2.7-code",
      "name": "Kimi K2.7 Code",
      "rank": 49,
      "volume": "48.6B",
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
          "cacheHitRate": 0.5269643103515629,
          "streamCancellation": true,
          "throughput": {
            "p50": 113,
            "p75": 89.5,
            "p90": 70.6,
            "p95": 59.3,
            "p99": 43.06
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
          "cacheHitRate": 0.8065903654541602,
          "streamCancellation": false,
          "throughput": {
            "p50": 70,
            "p75": 47,
            "p90": 27.4,
            "p95": 20,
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
          "cacheHitRate": 0.6242065866745103,
          "streamCancellation": false,
          "throughput": {
            "p50": 21,
            "p75": 20,
            "p90": 19,
            "p95": 17,
            "p99": 17
          }
        },
        {
          "provider": "Azure",
          "tag": "azure",
          "tier": null,
          "rates": [
            0.95,
            0.19,
            4
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "a0eb735f-6265-4662-8535-75e0e965a87e",
          "cacheHitRate": 0.6297233063862662,
          "streamCancellation": true,
          "throughput": {
            "p50": 111,
            "p75": 52,
            "p90": 28,
            "p95": 22,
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
          "cacheHitRate": 0.5838414774676958,
          "streamCancellation": false,
          "throughput": {
            "p50": 89,
            "p75": 79,
            "p90": 65,
            "p95": 48.5,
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
          "cacheHitRate": 0.8884616594300553,
          "streamCancellation": true,
          "throughput": {
            "p50": 58,
            "p75": 40,
            "p90": 23.8,
            "p95": 20,
            "p99": 6.32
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
          "cacheHitRate": 0.7862045889734772,
          "streamCancellation": true,
          "throughput": {
            "p50": 173,
            "p75": 127.5,
            "p90": 72.6,
            "p95": 50.75,
            "p99": 26.88
          }
        }
      ]
    },
    {
      "id": "deepseek/deepseek-chat-v3.1",
      "name": "DeepSeek V3.1",
      "rank": 50,
      "volume": "43.1B",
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
          "cacheHitRate": 0.5103698065626658,
          "streamCancellation": true,
          "throughput": {
            "p50": 40,
            "p75": 33,
            "p90": 27,
            "p95": 24,
            "p99": 18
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
          "cacheHitRate": 0.5107170538094253,
          "streamCancellation": false,
          "throughput": {
            "p50": 18,
            "p75": 17,
            "p90": 15,
            "p95": 12.75,
            "p99": 7.95
          }
        }
      ]
    }
  ],
  "refreshedAt": "2026-12-20T02:01:12.774Z"
};
