window.OPEN_MODEL_DATA = {
  "weekThrough": "2026-12-21",
  "pricingDate": "2026-12-22",
  "models": [
    {
      "id": "deepseek/deepseek-v4.1-flash-1214",
      "name": "DeepSeek V4.1 Flash 1214",
      "rank": 1,
      "volume": "121T",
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
          "cacheHitRate": 0.8958711906530725,
          "streamCancellation": true,
          "throughput": {
            "p50": 173,
            "p75": 104,
            "p90": 46,
            "p95": 25,
            "p99": 10
          }
        },
        {
          "provider": "Inferact vLLM",
          "tag": "inferact-vllm/openrouter",
          "tier": null,
          "rates": [
            0.034,
            0.009,
            0.46
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "edb0254a-bf19-418c-bcd8-6aa53580085f",
          "cacheHitRate": 0.9422321590788598,
          "streamCancellation": false,
          "throughput": {
            "p50": 225,
            "p75": 153,
            "p90": 106,
            "p95": 96,
            "p99": 67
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
          "cacheHitRate": 0.9337243316490926,
          "streamCancellation": true,
          "throughput": {
            "p50": 106,
            "p75": 86,
            "p90": 63,
            "p95": 52,
            "p99": 37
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
          "cacheHitRate": 0.9398686658687736,
          "streamCancellation": true,
          "throughput": {
            "p50": 119,
            "p75": 67,
            "p90": 36,
            "p95": 24,
            "p99": 10
          }
        },
        {
          "provider": "Wafer",
          "tag": "wafer/us",
          "tier": null,
          "rates": [
            0.036,
            0.01,
            0.35
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "762221f2-f237-4466-adc7-f14272e5207d",
          "cacheHitRate": 0.8950181066898717,
          "streamCancellation": true,
          "throughput": {
            "p50": 126,
            "p75": 79,
            "p90": 54,
            "p95": 43,
            "p99": 27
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
          "cacheHitRate": 0.9459538805340808,
          "streamCancellation": true,
          "throughput": {
            "p50": 111,
            "p75": 75,
            "p90": 46,
            "p95": 34,
            "p99": 18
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
          "cacheHitRate": 0.9542456588147228,
          "streamCancellation": false,
          "throughput": {
            "p50": 144,
            "p75": 100,
            "p90": 65,
            "p95": 55,
            "p99": 34
          }
        },
        {
          "provider": "Hyperbolic",
          "tag": "hyperbolic/fp4",
          "tier": null,
          "rates": [
            0.0525,
            0.00105,
            0.21
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "logs",
          "endpointId": "9775e509-becc-4db2-8a84-4a3f31e7a043",
          "cacheHitRate": 0.9423713838472868,
          "streamCancellation": true,
          "throughput": {
            "p50": 120.5,
            "p75": 70,
            "p90": 35,
            "p95": 25.55,
            "p99": 13
          }
        },
        {
          "provider": "Particle AI",
          "tag": "particle-ai/us",
          "tier": null,
          "rates": [
            0.0575,
            0.00492,
            0.45
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "65550b26-4ef3-48a7-80e0-26796399b134",
          "cacheHitRate": 0.9664554059390652,
          "streamCancellation": true,
          "throughput": {
            "p50": 141,
            "p75": 102,
            "p90": 69,
            "p95": 51,
            "p99": 26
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
          "cacheHitRate": 0.92710931939243,
          "streamCancellation": true,
          "throughput": {
            "p50": 153,
            "p75": 113,
            "p90": 76,
            "p95": 55,
            "p99": 23.91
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
          "cacheHitRate": 0.8922860051076059,
          "streamCancellation": true,
          "throughput": {
            "p50": 154,
            "p75": 105.25,
            "p90": 71.1,
            "p95": 57.1,
            "p99": 38
          }
        },
        {
          "provider": "Doubleword",
          "tag": "doubleword/fp8/us",
          "tier": null,
          "rates": [
            0.07,
            0.0049,
            0.32
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "7449b551-79d6-414c-8279-19938038f219",
          "cacheHitRate": 0.9057396634209482,
          "streamCancellation": false,
          "throughput": {
            "p50": 176,
            "p75": 118,
            "p90": 81,
            "p95": 65,
            "p99": 33
          }
        },
        {
          "provider": "Doubleword",
          "tag": "doubleword/fp8",
          "tier": null,
          "rates": [
            0.07,
            0.0049,
            0.32
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "4da5303c-fd8d-49a2-a213-bd03563bf5a5",
          "cacheHitRate": 0.9310416510945534,
          "streamCancellation": false,
          "throughput": {
            "p50": 159,
            "p75": 101,
            "p90": 73,
            "p95": 57,
            "p99": 30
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
          "cacheHitRate": 0.9673518817189237,
          "streamCancellation": false,
          "throughput": {
            "p50": 107,
            "p75": 76,
            "p90": 58,
            "p95": 45,
            "p99": 17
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
          "cacheHitRate": 0.954549416008016,
          "streamCancellation": true,
          "throughput": {
            "p50": 204,
            "p75": 141,
            "p90": 85,
            "p95": 55,
            "p99": 21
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
          "cacheHitRate": 0.9296610166562916,
          "streamCancellation": true,
          "throughput": {
            "p50": 230,
            "p75": 194,
            "p90": 141,
            "p95": 107,
            "p99": 53.91
          }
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
          "cacheHitRate": 0.9661384396214412,
          "streamCancellation": true,
          "throughput": {
            "p50": 126,
            "p75": 96,
            "p90": 66,
            "p95": 53,
            "p99": 34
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
          "cacheHitRate": 0.9480561459717431,
          "streamCancellation": true,
          "throughput": {
            "p50": 106,
            "p75": 68,
            "p90": 43,
            "p95": 31,
            "p99": 16
          }
        },
        {
          "provider": "Nex AGI",
          "tag": "nex-agi",
          "tier": null,
          "rates": [
            0.0825,
            0.00165,
            0.33
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "logs",
          "endpointId": "070a0e47-9961-49af-983b-86e11b990238",
          "cacheHitRate": 0.8866183564886267,
          "streamCancellation": false,
          "throughput": {
            "p50": 191,
            "p75": 119,
            "p90": 83,
            "p95": 65,
            "p99": 34.19
          }
        },
        {
          "provider": "Sail Research",
          "tag": "sail-research/fp4/us",
          "tier": null,
          "rates": [
            0.09,
            0.0006,
            0.24
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "247a189b-6a80-404c-aa53-ba6ead31484d",
          "cacheHitRate": 0.9695010815239792,
          "streamCancellation": true,
          "throughput": {
            "p50": 184,
            "p75": 133,
            "p90": 88,
            "p95": 67,
            "p99": 39
          }
        },
        {
          "provider": "Sail Research",
          "tag": "sail-research/fp4",
          "tier": null,
          "rates": [
            0.09,
            0.0006,
            0.24
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "fd8babcc-adbd-4594-b640-d34ef271c560",
          "cacheHitRate": 0.9402463799087544,
          "streamCancellation": true,
          "throughput": {
            "p50": 145,
            "p75": 97,
            "p90": 69,
            "p95": 55,
            "p99": 22.91
          }
        },
        {
          "provider": "Morph",
          "tag": "morph/fp8",
          "tier": null,
          "rates": [
            0.09,
            0.003,
            0.391
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "725f32d8-566a-49fb-90d1-549e6f6205af",
          "cacheHitRate": 0.8910735202341384,
          "streamCancellation": true,
          "throughput": {
            "p50": 233,
            "p75": 170,
            "p90": 126,
            "p95": 101,
            "p99": 53.91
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
          "cacheHitRate": 0.9415338007035067,
          "streamCancellation": true,
          "throughput": {
            "p50": 195,
            "p75": 152,
            "p90": 99,
            "p95": 73,
            "p99": 36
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
          "cacheHitRate": 0.9489683727383428,
          "streamCancellation": true,
          "throughput": {
            "p50": 135,
            "p75": 100,
            "p90": 75,
            "p95": 65,
            "p99": 44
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
          "cacheHitRate": 0.9108562826580762,
          "streamCancellation": false,
          "throughput": {
            "p50": 68,
            "p75": 51,
            "p90": 43,
            "p95": 39,
            "p99": 30.32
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
          "cacheHitRate": 0.921281831118599,
          "streamCancellation": true,
          "throughput": {
            "p50": 78,
            "p75": 43,
            "p90": 22,
            "p95": 13,
            "p99": 6.6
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
          "cacheHitRate": 0.937903225796034,
          "streamCancellation": true,
          "throughput": {
            "p50": 200,
            "p75": 133,
            "p90": 87,
            "p95": 63,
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
          "cacheHitRate": 0.937700916983911,
          "streamCancellation": true,
          "throughput": {
            "p50": 118,
            "p75": 75,
            "p90": 45,
            "p95": 32,
            "p99": 16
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
          "cacheHitRate": 0.8614628781626631,
          "streamCancellation": true,
          "throughput": {
            "p50": 142.5,
            "p75": 83,
            "p90": 62,
            "p95": 49,
            "p99": 25.58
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
          "cacheHitRate": 0.9209137627597335,
          "streamCancellation": false,
          "throughput": {
            "p50": 197,
            "p75": 157,
            "p90": 126,
            "p95": 108,
            "p99": 65
          }
        },
        {
          "provider": "Anyscale",
          "tag": "anyscale/prime",
          "tier": "priority",
          "rates": [
            0.108,
            0.00216,
            0.432
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "ff955a64-9b1e-440d-8368-33f683e49279",
          "cacheHitRate": 0.938046512209309,
          "streamCancellation": false,
          "throughput": {
            "p50": 116,
            "p75": 71,
            "p90": 39,
            "p95": 26,
            "p99": 12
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
          "cacheHitRate": 0.9678988569653282,
          "streamCancellation": false,
          "throughput": {
            "p50": 148,
            "p75": 99,
            "p90": 70,
            "p95": 58,
            "p99": 37
          }
        },
        {
          "provider": "Ionstream",
          "tag": "ionstream",
          "tier": null,
          "rates": [
            0.11,
            0.0116,
            0.25
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "5d7134a4-93a1-4fcc-a47d-fb2b6672b14d",
          "cacheHitRate": 0.938703169593204,
          "streamCancellation": true,
          "throughput": {
            "p50": 141,
            "p75": 97,
            "p90": 76,
            "p95": 67,
            "p99": 39.91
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
          "cacheHitRate": 0.9399291879482924,
          "streamCancellation": true,
          "throughput": {
            "p50": 99,
            "p75": 70,
            "p90": 51,
            "p95": 41,
            "p99": 26.61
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
          "cacheHitRate": 0.8580716328896534,
          "streamCancellation": true,
          "throughput": {
            "p50": 40,
            "p75": 32,
            "p90": 26,
            "p95": 23,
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
          "endpointId": "c1d7d0b1-ce11-4fa0-9aa1-c764a9b1c253",
          "cacheHitRate": 0.9525157348579617,
          "streamCancellation": false,
          "throughput": {
            "p50": 110,
            "p75": 92,
            "p90": 69,
            "p95": 56,
            "p99": 42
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
          "cacheHitRate": 0.9298613593953376,
          "streamCancellation": false,
          "throughput": {
            "p50": 154,
            "p75": 96,
            "p90": 82,
            "p95": 73,
            "p99": 41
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
          "cacheHitRate": 0.8923560592969807,
          "streamCancellation": false,
          "throughput": {
            "p50": 205,
            "p75": 145,
            "p90": 118,
            "p95": 99.55,
            "p99": 55.82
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
          "cacheHitRate": 0.5760202041094457,
          "streamCancellation": true,
          "throughput": {
            "p50": 122,
            "p75": 89,
            "p90": 69,
            "p95": 58,
            "p99": 38
          }
        },
        {
          "provider": "InferenceNet",
          "tag": "inference-net/fp8/us",
          "tier": null,
          "rates": [
            0.14,
            0.006,
            0.22
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "1113c015-024c-494b-b9ae-1a0733e93edc",
          "cacheHitRate": 0.9511655934982719,
          "streamCancellation": true,
          "throughput": {
            "p50": 174,
            "p75": 123,
            "p90": 100,
            "p95": 90.55,
            "p99": 67
          }
        },
        {
          "provider": "InferenceNet",
          "tag": "inference-net/fp8",
          "tier": null,
          "rates": [
            0.14,
            0.006,
            0.22
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "d033dd49-d7a4-4bba-abb7-ba47cc77da18",
          "cacheHitRate": 0.9525997123453623,
          "streamCancellation": true,
          "throughput": {
            "p50": 168,
            "p75": 120,
            "p90": 100.1,
            "p95": 90,
            "p99": 65.91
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
          "cacheHitRate": 0.9639794061355166,
          "streamCancellation": false,
          "throughput": {
            "p50": 115,
            "p75": 85,
            "p90": 56.9,
            "p95": 42,
            "p99": 21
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
          "cacheHitRate": 0.9673523632761378,
          "streamCancellation": true,
          "throughput": {
            "p50": 174,
            "p75": 115,
            "p90": 75,
            "p95": 54,
            "p99": 24
          }
        },
        {
          "provider": "Krea",
          "tag": "krea/fp8",
          "tier": null,
          "rates": [
            0.15,
            0.003,
            0.6
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "a4cfd0a2-2346-40c5-9733-874c85cafee4",
          "cacheHitRate": 0.9350372152172638,
          "streamCancellation": false,
          "throughput": {
            "p50": 279,
            "p75": 176.75,
            "p90": 130,
            "p95": 103,
            "p99": 66.9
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
          "cacheHitRate": 0.8850477720939625,
          "streamCancellation": true,
          "throughput": {
            "p50": 85,
            "p75": 70,
            "p90": 53,
            "p95": 42,
            "p99": 26.31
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
          "cacheHitRate": 0.9526927919822022,
          "streamCancellation": true,
          "throughput": {
            "p50": 204,
            "p75": 150,
            "p90": 106,
            "p95": 90,
            "p99": 54.91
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
          "cacheHitRate": 0.9666320349401435,
          "streamCancellation": true,
          "throughput": {
            "p50": 178,
            "p75": 126,
            "p90": 92,
            "p95": 75,
            "p99": 38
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
          "cacheHitRate": 0.9379290951936935,
          "streamCancellation": false,
          "throughput": {
            "p50": 109,
            "p75": 82,
            "p90": 57,
            "p95": 43,
            "p99": 18.91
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
          "cacheHitRate": 0.9584331575553803,
          "streamCancellation": true,
          "throughput": {
            "p50": 176,
            "p75": 137,
            "p90": 106,
            "p95": 87,
            "p99": 46.91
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
          "cacheHitRate": 0.9829628071257355,
          "streamCancellation": true,
          "throughput": {
            "p50": 150,
            "p75": 95,
            "p90": 60.8,
            "p95": 50.6,
            "p99": 32.3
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
          "cacheHitRate": 0.911879929949986,
          "streamCancellation": true,
          "throughput": {
            "p50": 377,
            "p75": 256,
            "p90": 175,
            "p95": 149,
            "p99": 105.82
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
          "cacheHitRate": 0.9514164436306723,
          "streamCancellation": true,
          "throughput": {
            "p50": 241,
            "p75": 180,
            "p90": 109,
            "p95": 80.45,
            "p99": 41.69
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
          "cacheHitRate": 0.8899092084570811,
          "streamCancellation": true,
          "throughput": {
            "p50": 208,
            "p75": 155,
            "p90": 111.6,
            "p95": 85.6,
            "p99": 52.28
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
          "cacheHitRate": 0.9698919521845023,
          "streamCancellation": true,
          "throughput": {
            "p50": 251,
            "p75": 219.5,
            "p90": 190,
            "p95": 158.6,
            "p99": 100.45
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
          "cacheHitRate": 0.9384193074288892,
          "streamCancellation": true,
          "throughput": {
            "p50": 438,
            "p75": 312,
            "p90": 217,
            "p95": 168.55,
            "p99": 99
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
          "cacheHitRate": 0.9663544519192221,
          "streamCancellation": true,
          "throughput": {
            "p50": 247,
            "p75": 181,
            "p90": 124,
            "p95": 91.5,
            "p99": 55.8
          }
        },
        {
          "provider": "Inworld",
          "tag": "inworld/us",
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
          "cacheHitRate": 0.34295109021470493,
          "streamCancellation": false,
          "throughput": {
            "p50": 158,
            "p75": 138,
            "p90": 117.8,
            "p95": 99.4,
            "p99": 79.8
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
          "cacheHitRate": 0.985662511457718,
          "streamCancellation": false,
          "throughput": {
            "p50": 120,
            "p75": 92,
            "p90": 67,
            "p95": 51.1,
            "p99": 30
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
          "cacheHitRate": 0.9536709577328126,
          "streamCancellation": true,
          "throughput": {
            "p50": 180,
            "p75": 127,
            "p90": 92,
            "p95": 77,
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
          "cacheHitRate": 0.9473757372935175,
          "streamCancellation": true,
          "throughput": {
            "p50": 456,
            "p75": 244,
            "p90": 139,
            "p95": 98,
            "p99": 49
          }
        },
        {
          "provider": "InferenceNet",
          "tag": "inference-net/us/fast",
          "tier": "priority",
          "rates": [
            0.38,
            0.035,
            1.5
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "3d912098-49d9-49d8-8ba5-d065ad497daa",
          "cacheHitRate": 0.9327093564559978,
          "streamCancellation": true,
          "throughput": {
            "p50": 387.5,
            "p75": 254.75,
            "p90": 188,
            "p95": 145,
            "p99": 69.09
          }
        },
        {
          "provider": "InferenceNet",
          "tag": "inference-net/fast",
          "tier": "priority",
          "rates": [
            0.38,
            0.035,
            1.5
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "a4496c43-54a0-4bb2-bfb4-a0d7541078d8",
          "cacheHitRate": 0.9477746026847231,
          "streamCancellation": true,
          "throughput": {
            "p50": 462,
            "p75": 336,
            "p90": 224.9,
            "p95": 170.95,
            "p99": 69.98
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
          "cacheHitRate": 0.9570756216983481,
          "streamCancellation": true,
          "throughput": {
            "p50": 491,
            "p75": 341,
            "p90": 213,
            "p95": 157.8,
            "p99": 90.32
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
          "cacheHitRate": 0.1665726408609287,
          "streamCancellation": true,
          "throughput": {
            "p50": 87,
            "p75": 64,
            "p90": 42,
            "p95": 36,
            "p99": 23
          }
        },
        {
          "provider": "Morph",
          "tag": "morph/fast",
          "tier": "priority",
          "rates": [
            0.585,
            0.045,
            2.365
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "46e74080-b6be-42b7-bf87-e93311510a6e",
          "cacheHitRate": 0.9517667884210671,
          "streamCancellation": true,
          "throughput": {
            "p50": 487,
            "p75": 344,
            "p90": 230.3,
            "p95": 170,
            "p99": 62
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
          "cacheHitRate": 0.9457691430498372,
          "streamCancellation": true,
          "throughput": {
            "p50": 542.5,
            "p75": 348,
            "p90": 219,
            "p95": 166,
            "p99": 86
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
          "cacheHitRate": 0.895246296892679,
          "streamCancellation": false,
          "throughput": {
            "p50": 564,
            "p75": 394,
            "p90": 251,
            "p95": 172,
            "p99": 87.4
          }
        }
      ]
    },
    {
      "id": "deepseek/deepseek-v4.1-flash-1017",
      "name": "DeepSeek V4.1 Flash 1017",
      "rank": 2,
      "volume": "44T",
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
          "cacheHitRate": 0.7741542631345921,
          "streamCancellation": true,
          "throughput": {
            "p50": 219,
            "p75": 142,
            "p90": 78,
            "p95": 68,
            "p99": 54
          }
        },
        {
          "provider": "Wafer",
          "tag": "wafer/us",
          "tier": null,
          "rates": [
            0.04,
            0.0111,
            0.555
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "913e3d9a-dc7e-4e84-b892-35169efa3de3",
          "cacheHitRate": 0.5656637217213564,
          "streamCancellation": true,
          "throughput": {
            "p50": 110,
            "p75": 84,
            "p90": 62,
            "p95": 51.55,
            "p99": 35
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
          "cacheHitRate": 0.816025435417306,
          "streamCancellation": false,
          "throughput": {
            "p50": 98,
            "p75": 76,
            "p90": 57,
            "p95": 44,
            "p99": 26.91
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
          "cacheHitRate": 0.8710454905036288,
          "streamCancellation": true,
          "throughput": {
            "p50": 121,
            "p75": 91,
            "p90": 67,
            "p95": 51,
            "p99": 22.91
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
          "cacheHitRate": 0.9369669364751761,
          "streamCancellation": false,
          "throughput": {
            "p50": 140,
            "p75": 91,
            "p90": 66,
            "p95": 52,
            "p99": 30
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
          "cacheHitRate": 0.9039653531130201,
          "streamCancellation": true,
          "throughput": {
            "p50": 199,
            "p75": 143,
            "p90": 102,
            "p95": 81,
            "p99": 45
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
          "cacheHitRate": 0.5175759734720743,
          "streamCancellation": false,
          "throughput": {
            "p50": 72,
            "p75": 55,
            "p90": 39,
            "p95": 31,
            "p99": 19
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
          "cacheHitRate": 0.9044459423621264,
          "streamCancellation": true,
          "throughput": {
            "p50": 129,
            "p75": 107,
            "p90": 81,
            "p95": 67,
            "p99": 46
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
          "cacheHitRate": 0.7368351757767269,
          "streamCancellation": true,
          "throughput": {
            "p50": 150,
            "p75": 101,
            "p90": 69,
            "p95": 55.05,
            "p99": 36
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
          "cacheHitRate": 0.8226437677883093,
          "streamCancellation": true,
          "throughput": {
            "p50": 130,
            "p75": 91,
            "p90": 64,
            "p95": 48,
            "p99": 27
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
          "cacheHitRate": 0.8799058545976822,
          "streamCancellation": true,
          "throughput": {
            "p50": 174,
            "p75": 133,
            "p90": 104,
            "p95": 87,
            "p99": 58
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
          "cacheHitRate": 0.9249694638222801,
          "streamCancellation": true,
          "throughput": {
            "p50": 192,
            "p75": 145,
            "p90": 114,
            "p95": 97,
            "p99": 65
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
          "cacheHitRate": 0.8536970553136074,
          "streamCancellation": true,
          "throughput": {
            "p50": 152,
            "p75": 119,
            "p90": 102,
            "p95": 90,
            "p99": 69.05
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
          "cacheHitRate": 0.9233774357698726,
          "streamCancellation": true,
          "throughput": {
            "p50": 166,
            "p75": 111,
            "p90": 76,
            "p95": 58,
            "p99": 33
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
          "cacheHitRate": 0.9076549386180205,
          "streamCancellation": true,
          "throughput": {
            "p50": 110,
            "p75": 79,
            "p90": 52,
            "p95": 39,
            "p99": 24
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
          "cacheHitRate": 0.8361095660419827,
          "streamCancellation": true,
          "throughput": {
            "p50": 106,
            "p75": 78,
            "p90": 60,
            "p95": 41,
            "p99": 11
          }
        },
        {
          "provider": "Sail Research",
          "tag": "sail-research/fp4/us",
          "tier": null,
          "rates": [
            0.09,
            0.00015,
            0.3
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "8f31c510-c6ab-4ce3-9c0d-162d2d78fe02",
          "cacheHitRate": 0.9306926336514534,
          "streamCancellation": true,
          "throughput": {
            "p50": 187,
            "p75": 128,
            "p90": 84,
            "p95": 66,
            "p99": 40
          }
        },
        {
          "provider": "Sail Research",
          "tag": "sail-research/fp4",
          "tier": null,
          "rates": [
            0.09,
            0.00015,
            0.3
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "a79e9269-183e-4bf8-8d54-6f667d8be0b0",
          "cacheHitRate": 0.8980834721132238,
          "streamCancellation": true,
          "throughput": {
            "p50": 168,
            "p75": 111,
            "p90": 77,
            "p95": 62,
            "p99": 40.91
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
          "cacheHitRate": 0.9287589085595808,
          "streamCancellation": true,
          "throughput": {
            "p50": 171,
            "p75": 130,
            "p90": 100,
            "p95": 83,
            "p99": 58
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
          "cacheHitRate": 0.9361090286856267,
          "streamCancellation": true,
          "throughput": {
            "p50": 127,
            "p75": 94,
            "p90": 75,
            "p95": 64,
            "p99": 42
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
          "cacheHitRate": 0.8906735994599058,
          "streamCancellation": true,
          "throughput": {
            "p50": 157,
            "p75": 115.75,
            "p90": 85,
            "p95": 64,
            "p99": 29.91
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
          "cacheHitRate": 0.8729738304767085,
          "streamCancellation": false,
          "throughput": {
            "p50": 150,
            "p75": 102,
            "p90": 71,
            "p95": 59,
            "p99": 37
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
          "cacheHitRate": 0.9105789203934086,
          "streamCancellation": true,
          "throughput": {
            "p50": 50,
            "p75": 39,
            "p90": 31,
            "p95": 26,
            "p99": 19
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
          "cacheHitRate": 0.880496194619834,
          "streamCancellation": false,
          "throughput": {
            "p50": 198,
            "p75": 135,
            "p90": 80,
            "p95": 52,
            "p99": 23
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
          "cacheHitRate": 0.9034093987631333,
          "streamCancellation": false,
          "throughput": {
            "p50": 148,
            "p75": 107,
            "p90": 75,
            "p95": 62,
            "p99": 38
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
          "cacheHitRate": 0.9314066251008597,
          "streamCancellation": true,
          "throughput": {
            "p50": 160,
            "p75": 106,
            "p90": 69,
            "p95": 51,
            "p99": 29
          }
        },
        {
          "provider": "PrimeIntellect",
          "tag": "primeintellect",
          "tier": null,
          "rates": [
            0.1358,
            0.007,
            0.7
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "2b9b6bb4-dec5-474f-bfc9-7ade62a8f0a4",
          "cacheHitRate": 0.8639392698357188,
          "streamCancellation": false,
          "throughput": {
            "p50": 262,
            "p75": 194,
            "p90": 146,
            "p95": 119,
            "p99": 68.91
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
          "cacheHitRate": 0.8977777435098199,
          "streamCancellation": false,
          "throughput": {
            "p50": 186,
            "p75": 135,
            "p90": 99,
            "p95": 82,
            "p99": 54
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
          "cacheHitRate": 0.9738335330893874,
          "streamCancellation": true,
          "throughput": {
            "p50": 146,
            "p75": 97,
            "p90": 59,
            "p95": 45,
            "p99": 20.92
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
          "cacheHitRate": 0.8599347138713533,
          "streamCancellation": true,
          "throughput": {
            "p50": 218,
            "p75": 148,
            "p90": 107,
            "p95": 87.55,
            "p99": 40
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
          "cacheHitRate": 0.42794903449939914,
          "streamCancellation": false,
          "throughput": {
            "p50": 104,
            "p75": 49.75,
            "p90": 38.1,
            "p95": 31.1,
            "p99": 27.04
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
          "cacheHitRate": 0.9456936985495525,
          "streamCancellation": false,
          "throughput": {
            "p50": 136,
            "p75": 102,
            "p90": 71,
            "p95": 56,
            "p99": 35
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
          "cacheHitRate": 0.944333952765684,
          "streamCancellation": false,
          "throughput": {
            "p50": 163,
            "p75": 119,
            "p90": 80,
            "p95": 62,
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
          "cacheHitRate": 0.9401722473297861,
          "streamCancellation": true,
          "throughput": {
            "p50": 152,
            "p75": 112,
            "p90": 76,
            "p95": 60,
            "p99": 36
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
          "cacheHitRate": 0.9294220648218181,
          "streamCancellation": true,
          "throughput": {
            "p50": 106,
            "p75": 75,
            "p90": 51,
            "p95": 38,
            "p99": 22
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
          "cacheHitRate": 0.9289168264888019,
          "streamCancellation": true,
          "throughput": {
            "p50": 200,
            "p75": 155,
            "p90": 115,
            "p95": 91,
            "p99": 56.91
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
          "cacheHitRate": 0.9387607979709982,
          "streamCancellation": true,
          "throughput": {
            "p50": 224,
            "p75": 164,
            "p90": 113,
            "p95": 89,
            "p99": 45.91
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
          "cacheHitRate": 0.48586771342891016,
          "streamCancellation": false,
          "throughput": {
            "p50": 182,
            "p75": 128,
            "p90": 88,
            "p95": 68,
            "p99": 36.95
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
          "cacheHitRate": 0.9643419404127239,
          "streamCancellation": true,
          "throughput": {
            "p50": 141,
            "p75": 108,
            "p90": 81,
            "p95": 62,
            "p99": 44.9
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
          "cacheHitRate": 0.5254676375630097,
          "streamCancellation": true,
          "throughput": {
            "p50": 79,
            "p75": 58,
            "p90": 46,
            "p95": 39,
            "p99": 29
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
          "cacheHitRate": 0.9268825433533469,
          "streamCancellation": true,
          "throughput": {
            "p50": 200,
            "p75": 160,
            "p90": 118,
            "p95": 91,
            "p99": 39.91
          }
        },
        {
          "provider": "Inworld",
          "tag": "inworld/us",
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
          "cacheHitRate": 0.13678451247169235,
          "streamCancellation": false,
          "throughput": {
            "p50": 130,
            "p75": 104,
            "p90": 84,
            "p95": 74,
            "p99": 56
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
          "cacheHitRate": 0.9559652273072734,
          "streamCancellation": false,
          "throughput": {
            "p50": 110,
            "p75": 81,
            "p90": 60,
            "p95": 49,
            "p99": 35.98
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
          "cacheHitRate": 0.7937775440347868,
          "streamCancellation": false,
          "throughput": {
            "p50": 72,
            "p75": 61,
            "p90": 50,
            "p95": 43,
            "p99": 31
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
          "cacheHitRate": 0.9448320877592075,
          "streamCancellation": false,
          "throughput": {
            "p50": 280,
            "p75": 192,
            "p90": 121,
            "p95": 88,
            "p99": 41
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
          "cacheHitRate": 0.09109010363392145,
          "streamCancellation": true,
          "throughput": {
            "p50": 63,
            "p75": 44,
            "p90": 33,
            "p95": 27,
            "p99": 17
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
          "cacheHitRate": 0.8010115446345825,
          "streamCancellation": false,
          "throughput": {
            "p50": 188,
            "p75": 150,
            "p90": 105.2,
            "p95": 73.6,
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
          "cacheHitRate": 0.9441418696770446,
          "streamCancellation": true,
          "throughput": {
            "p50": 198,
            "p75": 140,
            "p90": 95,
            "p95": 66,
            "p99": 23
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
          "cacheHitRate": 0.9595335373990909,
          "streamCancellation": true,
          "throughput": {
            "p50": 181,
            "p75": 119.5,
            "p90": 78.6,
            "p95": 63,
            "p99": 29.98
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
          "cacheHitRate": 0.9864332476684851,
          "streamCancellation": true,
          "throughput": {
            "p50": 232,
            "p75": 158,
            "p90": 100.1,
            "p95": 68,
            "p99": 24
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
          "cacheHitRate": 0.9574263674043987,
          "streamCancellation": true,
          "throughput": {
            "p50": 84,
            "p75": 56.75,
            "p90": 9.9,
            "p95": 3,
            "p99": 1
          }
        },
        {
          "provider": "BaseTen",
          "tag": "baseten/us",
          "tier": null,
          "rates": [
            0.39,
            0.0091,
            1.56
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "b04c551c-e098-4fb6-8403-f8032c02dc76",
          "cacheHitRate": 0.9203805937962796,
          "streamCancellation": true,
          "throughput": {
            "p50": 153.5,
            "p75": 111,
            "p90": 75,
            "p95": 59,
            "p99": 44.08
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
          "status": -2,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "b7371050-21e6-47a4-b538-ff56d9aa2eb6",
          "cacheHitRate": 0.9187974546337837,
          "streamCancellation": true,
          "throughput": {
            "p50": 168.5,
            "p75": 128.25,
            "p90": 88,
            "p95": 71.75,
            "p99": 61.75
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
          "cacheHitRate": 0.8137850352680589,
          "streamCancellation": true,
          "throughput": {
            "p50": 143,
            "p75": 124,
            "p90": 107,
            "p95": 96,
            "p99": 70.06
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
          "cacheHitRate": 0.9467338804555647,
          "streamCancellation": true,
          "throughput": {
            "p50": 350,
            "p75": 239,
            "p90": 168,
            "p95": 132,
            "p99": 71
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
          "cacheHitRate": 0.921443418539875,
          "streamCancellation": true,
          "throughput": {
            "p50": 296,
            "p75": 207,
            "p90": 151,
            "p95": 117,
            "p99": 68.24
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
          "cacheHitRate": 0.9187264381849607,
          "streamCancellation": true,
          "throughput": {
            "p50": 430,
            "p75": 327,
            "p90": 219,
            "p95": 168,
            "p99": 91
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
          "cacheHitRate": 0.7814040500093684,
          "streamCancellation": true,
          "throughput": {
            "p50": 234,
            "p75": 186,
            "p90": 137,
            "p95": 54,
            "p99": 21.9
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
          "cacheHitRate": 0.9238730740504392,
          "streamCancellation": true,
          "throughput": {
            "p50": 533,
            "p75": 298,
            "p90": 159,
            "p95": 121,
            "p99": 72.1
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
          "cacheHitRate": 0.9497626534002592,
          "streamCancellation": true,
          "throughput": {
            "p50": 443,
            "p75": 229.5,
            "p90": 132.6,
            "p95": 112.6,
            "p99": 94.22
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
          "cacheHitRate": 0.884888055440917,
          "streamCancellation": true,
          "throughput": {
            "p50": 174,
            "p75": 123,
            "p90": 84,
            "p95": 67.55,
            "p99": 45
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
          "cacheHitRate": 0.6660503208361126,
          "streamCancellation": true,
          "throughput": {
            "p50": 156,
            "p75": 104,
            "p90": 75,
            "p95": 61,
            "p99": 39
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
          "cacheHitRate": 0.8606352174814721,
          "streamCancellation": true,
          "throughput": {
            "p50": 121,
            "p75": 110,
            "p90": 99,
            "p95": 89,
            "p99": 68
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
          "cacheHitRate": 0.9257790154743415,
          "streamCancellation": true,
          "throughput": {
            "p50": 168,
            "p75": 133,
            "p90": 104,
            "p95": 89,
            "p99": 62.91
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
          "cacheHitRate": 0.8116839908132332,
          "streamCancellation": true,
          "throughput": {
            "p50": 173,
            "p75": 148,
            "p90": 115,
            "p95": 83,
            "p99": 47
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
          "cacheHitRate": 0.9055359768097664,
          "streamCancellation": false,
          "throughput": {
            "p50": 161,
            "p75": 120,
            "p90": 85,
            "p95": 69,
            "p99": 43.91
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
          "cacheHitRate": 0.8411877297141575,
          "streamCancellation": true,
          "throughput": {
            "p50": 143,
            "p75": 112,
            "p90": 86,
            "p95": 69,
            "p99": 44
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
          "cacheHitRate": 0.9069972025600103,
          "streamCancellation": true,
          "throughput": {
            "p50": 268,
            "p75": 173,
            "p90": 123,
            "p95": 99,
            "p99": 56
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
          "cacheHitRate": 0.8383383254774316,
          "streamCancellation": true,
          "throughput": {
            "p50": 147,
            "p75": 109,
            "p90": 84,
            "p95": 73,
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
          "cacheHitRate": 0.8241561232082629,
          "streamCancellation": true,
          "throughput": {
            "p50": 168,
            "p75": 110,
            "p90": 74,
            "p95": 61,
            "p99": 41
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
          "cacheHitRate": 0.9047080305125178,
          "streamCancellation": true,
          "throughput": {
            "p50": 94,
            "p75": 73,
            "p90": 57,
            "p95": 50,
            "p99": 39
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
          "cacheHitRate": 0.9342229878481734,
          "streamCancellation": false,
          "throughput": {
            "p50": 117,
            "p75": 88,
            "p90": 66,
            "p95": 54,
            "p99": 32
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
          "cacheHitRate": 0.6493917148519555,
          "streamCancellation": true,
          "throughput": {
            "p50": 123,
            "p75": 89,
            "p90": 66,
            "p95": 52.5,
            "p99": 35.6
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
          "cacheHitRate": 0.9333740404917381,
          "streamCancellation": true,
          "throughput": {
            "p50": 171,
            "p75": 128,
            "p90": 100,
            "p95": 83,
            "p99": 46.91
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
          "cacheHitRate": 0.945916566560787,
          "streamCancellation": true,
          "throughput": {
            "p50": 86,
            "p75": 69,
            "p90": 58,
            "p95": 49,
            "p99": 32.13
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
          "cacheHitRate": 0.8633670373831455,
          "streamCancellation": true,
          "throughput": {
            "p50": 163,
            "p75": 121,
            "p90": 101,
            "p95": 87.25,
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
          "cacheHitRate": 0.9222095624517483,
          "streamCancellation": true,
          "throughput": {
            "p50": 183,
            "p75": 138,
            "p90": 100,
            "p95": 83.55,
            "p99": 55.91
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
          "cacheHitRate": 0.8514406217899587,
          "streamCancellation": true,
          "throughput": {
            "p50": 236,
            "p75": 200,
            "p90": 161.8,
            "p95": 128.4,
            "p99": 62.48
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
          "cacheHitRate": 0.8540806723081881,
          "streamCancellation": false,
          "throughput": {
            "p50": 89,
            "p75": 67.75,
            "p90": 46.7,
            "p95": 38.35,
            "p99": 26.27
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
          "cacheHitRate": 0.7783996973767977,
          "streamCancellation": true,
          "throughput": {
            "p50": 213,
            "p75": 179,
            "p90": 127,
            "p95": 89.9,
            "p99": 45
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
          "cacheHitRate": 0.7484666547206492,
          "streamCancellation": true,
          "throughput": {
            "p50": 304,
            "p75": 227,
            "p90": 171,
            "p95": 134.55,
            "p99": 73.91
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
          "cacheHitRate": 0.6931371506514051,
          "streamCancellation": false,
          "throughput": {
            "p50": 124.5,
            "p75": 53.5,
            "p90": 44,
            "p95": 36.25,
            "p99": 22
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
          "cacheHitRate": 0.7485346346890124,
          "streamCancellation": true,
          "throughput": {
            "p50": 213,
            "p75": 159.5,
            "p90": 107,
            "p95": 60,
            "p99": 34.6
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
          "cacheHitRate": 0.9221478274478013,
          "streamCancellation": true,
          "throughput": {
            "p50": 220,
            "p75": 163,
            "p90": 114,
            "p95": 88,
            "p99": 48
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
          "cacheHitRate": 0.773598801676022,
          "streamCancellation": true,
          "throughput": {
            "p50": 199,
            "p75": 142,
            "p90": 91.5,
            "p95": 59,
            "p99": 34.9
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
          "cacheHitRate": 0.7114605704389971,
          "streamCancellation": true,
          "throughput": {
            "p50": 104,
            "p75": 79,
            "p90": 69,
            "p95": 64,
            "p99": 51.94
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
          "cacheHitRate": 0.886454532833468,
          "streamCancellation": true,
          "throughput": {
            "p50": 328,
            "p75": 248,
            "p90": 189,
            "p95": 154,
            "p99": 88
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
          "cacheHitRate": 0.9139375559223109,
          "streamCancellation": true,
          "throughput": {
            "p50": 164,
            "p75": 140.5,
            "p90": 105.3,
            "p95": 86.8,
            "p99": 80.59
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
          "cacheHitRate": 0.4552095248658172,
          "streamCancellation": true,
          "throughput": {
            "p50": 146,
            "p75": 107,
            "p90": 81,
            "p95": 67.55,
            "p99": 41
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
          "cacheHitRate": 0.8829358544632734,
          "streamCancellation": true,
          "throughput": {
            "p50": 213.5,
            "p75": 150,
            "p90": 113.9,
            "p95": 95,
            "p99": 75.19
          }
        }
      ]
    },
    {
      "id": "z-ai/glm-5.3-flash",
      "name": "GLM 5.3 Flash",
      "rank": 4,
      "volume": "8.42T",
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
          "cacheHitRate": 0.8241436817942022,
          "streamCancellation": true,
          "throughput": {
            "p50": 55,
            "p75": 45,
            "p90": 37,
            "p95": 32,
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
          "cacheHitRate": 0.6920336748887038,
          "streamCancellation": true,
          "throughput": {
            "p50": 79,
            "p75": 53,
            "p90": 40,
            "p95": 32,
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
          "cacheHitRate": 0.6212040797182086,
          "streamCancellation": false,
          "throughput": {
            "p50": 54,
            "p75": 36,
            "p90": 26,
            "p95": 20.55,
            "p99": 10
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
          "cacheHitRate": 0.7597583739657701,
          "streamCancellation": true,
          "throughput": {
            "p50": 80,
            "p75": 58,
            "p90": 40,
            "p95": 31,
            "p99": 17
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
          "cacheHitRate": 0.7494286124782646,
          "streamCancellation": true,
          "throughput": {
            "p50": 83,
            "p75": 54,
            "p90": 36,
            "p95": 27,
            "p99": 18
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
          "cacheHitRate": 0.9046923839351548,
          "streamCancellation": false,
          "throughput": {
            "p50": 120,
            "p75": 92,
            "p90": 62,
            "p95": 47,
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
          "cacheHitRate": 0.5872869675529452,
          "streamCancellation": true,
          "throughput": {
            "p50": 217,
            "p75": 172,
            "p90": 116,
            "p95": 93.4,
            "p99": 45.48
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
          "cacheHitRate": 0.8085487943699902,
          "streamCancellation": true,
          "throughput": {
            "p50": 82,
            "p75": 62,
            "p90": 42,
            "p95": 32,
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
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "9ac61de3-7520-4676-85fd-5d07fec79e4f",
          "cacheHitRate": 0.20166177220288767,
          "streamCancellation": true,
          "throughput": {
            "p50": 78,
            "p75": 70,
            "p90": 60,
            "p95": 58,
            "p99": 50.71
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
          "cacheHitRate": 0.5612570688248305,
          "streamCancellation": false,
          "throughput": {
            "p50": 88,
            "p75": 69,
            "p90": 47,
            "p95": 34,
            "p99": 17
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
          "cacheHitRate": 0.9443439252068287,
          "streamCancellation": true,
          "throughput": {
            "p50": 46,
            "p75": 31,
            "p90": 20,
            "p95": 15,
            "p99": 11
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
          "cacheHitRate": 0.7221175381527819,
          "streamCancellation": true,
          "throughput": {
            "p50": 69,
            "p75": 54,
            "p90": 39,
            "p95": 33,
            "p99": 23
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
          "cacheHitRate": 0.8787878400047173,
          "streamCancellation": true,
          "throughput": {
            "p50": 110,
            "p75": 84,
            "p90": 62,
            "p95": 48.55,
            "p99": 28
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
          "status": -2,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "384e78f1-dfc0-48ad-ae3d-f29d7105bb56",
          "cacheHitRate": 0.8233110864790246,
          "streamCancellation": false,
          "throughput": {
            "p50": 107,
            "p75": 65,
            "p90": 32,
            "p95": 18,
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
          "cacheHitRate": 0.5985071010811029,
          "streamCancellation": false,
          "throughput": {
            "p50": 24,
            "p75": 3.5,
            "p90": 3,
            "p95": 3,
            "p99": 2.9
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
          "cacheHitRate": 0.9009739403537268,
          "streamCancellation": true,
          "throughput": {
            "p50": 62,
            "p75": 24,
            "p90": 20,
            "p95": 18,
            "p99": 14.81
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
          "cacheHitRate": 0.9228129360905168,
          "streamCancellation": true,
          "throughput": {
            "p50": 157,
            "p75": 110,
            "p90": 75,
            "p95": 58.55,
            "p99": 33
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
          "cacheHitRate": 0.7939088910977231,
          "streamCancellation": true,
          "throughput": {
            "p50": 149,
            "p75": 108,
            "p90": 78,
            "p95": 61,
            "p99": 35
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
          "cacheHitRate": 0.9171117527653802,
          "streamCancellation": true,
          "throughput": {
            "p50": 224,
            "p75": 149,
            "p90": 101,
            "p95": 83,
            "p99": 36.09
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
          "cacheHitRate": 0.8485829992664862,
          "streamCancellation": false,
          "throughput": {
            "p50": 184,
            "p75": 117,
            "p90": 80,
            "p95": 69,
            "p99": 43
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
          "cacheHitRate": 0.8379200444123308,
          "streamCancellation": false,
          "throughput": {
            "p50": 97,
            "p75": 68,
            "p90": 49,
            "p95": 40,
            "p99": 25.3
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
          "cacheHitRate": 0.861411128503528,
          "streamCancellation": true,
          "throughput": {
            "p50": 113,
            "p75": 90,
            "p90": 66,
            "p95": 52.25,
            "p99": 28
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
          "cacheHitRate": 0.8783641246774925,
          "streamCancellation": true,
          "throughput": {
            "p50": 88,
            "p75": 65,
            "p90": 51,
            "p95": 43,
            "p99": 30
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
          "cacheHitRate": 0.8105455768496002,
          "streamCancellation": true,
          "throughput": {
            "p50": 89,
            "p75": 67,
            "p90": 52,
            "p95": 44,
            "p99": 32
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
          "cacheHitRate": 0.639672159965471,
          "streamCancellation": true,
          "throughput": {
            "p50": 41,
            "p75": 28,
            "p90": 19.4,
            "p95": 15.2,
            "p99": 11.08
          }
        },
        {
          "provider": "Inworld",
          "tag": "inworld/us",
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
          "cacheHitRate": 0.892248494009297,
          "streamCancellation": false,
          "throughput": {
            "p50": 114,
            "p75": 83,
            "p90": 57,
            "p95": 42,
            "p99": 23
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
          "cacheHitRate": 0.8898163665424453,
          "streamCancellation": true,
          "throughput": {
            "p50": 245,
            "p75": 163.5,
            "p90": 103.4,
            "p95": 63,
            "p99": 39.04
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
          "cacheHitRate": 0.418362005008131,
          "streamCancellation": true,
          "throughput": {
            "p50": 33,
            "p75": 29,
            "p90": 22.4,
            "p95": 20.1,
            "p99": 15.82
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
          "cacheHitRate": 0.7708862520714947,
          "streamCancellation": false,
          "throughput": {
            "p50": 145,
            "p75": 60.25,
            "p90": 40,
            "p95": 33,
            "p99": 26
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
          "cacheHitRate": 0.3231086773150367,
          "streamCancellation": false,
          "throughput": {
            "p50": 185.5,
            "p75": 147,
            "p90": 89,
            "p95": 67,
            "p99": 47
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
          "cacheHitRate": 0.925644962387814,
          "streamCancellation": true,
          "throughput": {
            "p50": 104,
            "p75": 79,
            "p90": 60,
            "p95": 49,
            "p99": 31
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
          "cacheHitRate": 0.7598995531577442,
          "streamCancellation": true,
          "throughput": {
            "p50": 88,
            "p75": 70,
            "p90": 50,
            "p95": 42,
            "p99": 25.5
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
          "cacheHitRate": 0.7566996912555611,
          "streamCancellation": true,
          "throughput": {
            "p50": 142,
            "p75": 107,
            "p90": 77,
            "p95": 60,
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
          "cacheHitRate": 0.8693123102703104,
          "streamCancellation": true,
          "throughput": {
            "p50": 163,
            "p75": 131,
            "p90": 97,
            "p95": 73,
            "p99": 34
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
          "cacheHitRate": 0.7217246370914847,
          "streamCancellation": true,
          "throughput": {
            "p50": 80,
            "p75": 62,
            "p90": 46,
            "p95": 33,
            "p99": 13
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
          "cacheHitRate": 0.913345117405878,
          "streamCancellation": true,
          "throughput": {
            "p50": 101,
            "p75": 75,
            "p90": 55,
            "p95": 44,
            "p99": 26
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
          "cacheHitRate": 0.49782375497370607,
          "streamCancellation": true,
          "throughput": {
            "p50": 42,
            "p75": 36,
            "p90": 29,
            "p95": 24,
            "p99": 15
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
          "cacheHitRate": 0.8069150287831924,
          "streamCancellation": false,
          "throughput": {
            "p50": 81.5,
            "p75": 47,
            "p90": 24.1,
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
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "4557c192-2c06-426e-ba9f-acfcee110c42",
          "cacheHitRate": 0.9353512080222357,
          "streamCancellation": true,
          "throughput": {
            "p50": 38,
            "p75": 30,
            "p90": 17,
            "p95": 13,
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
          "cacheHitRate": 0.7034356009410525,
          "streamCancellation": true,
          "throughput": {
            "p50": 36,
            "p75": 29,
            "p90": 25,
            "p95": 22,
            "p99": 14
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
          "cacheHitRate": 0.8558470623587168,
          "streamCancellation": true,
          "throughput": {
            "p50": 178,
            "p75": 110,
            "p90": 66,
            "p95": 44.85,
            "p99": 22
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
          "cacheHitRate": 0.681113826358905,
          "streamCancellation": true,
          "throughput": {
            "p50": 197,
            "p75": 129,
            "p90": 96,
            "p95": 78,
            "p99": 53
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
          "cacheHitRate": 0.8870412623184629,
          "streamCancellation": true,
          "throughput": {
            "p50": 131,
            "p75": 83,
            "p90": 60,
            "p95": 51,
            "p99": 33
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
          "cacheHitRate": 0.9039489361607735,
          "streamCancellation": true,
          "throughput": {
            "p50": 135,
            "p75": 102,
            "p90": 80,
            "p95": 67,
            "p99": 33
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
          "cacheHitRate": 0.8307816896951211,
          "streamCancellation": true,
          "throughput": {
            "p50": 130,
            "p75": 67,
            "p90": 45.1,
            "p95": 36.05,
            "p99": 28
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
          "cacheHitRate": 0.7651665026635923,
          "streamCancellation": true,
          "throughput": {
            "p50": 262,
            "p75": 180,
            "p90": 126,
            "p95": 100,
            "p99": 59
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
          "cacheHitRate": 0.75358381877044,
          "streamCancellation": true,
          "throughput": {
            "p50": 241,
            "p75": 170,
            "p90": 127,
            "p95": 104,
            "p99": 69
          }
        }
      ]
    },
    {
      "id": "tencent/hy4-flash",
      "name": "Hy4 flash",
      "rank": 5,
      "volume": "6.27T",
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
          "cacheHitRate": 0.8787601348798603,
          "streamCancellation": true,
          "throughput": {
            "p50": 109,
            "p75": 84,
            "p90": 59,
            "p95": 48,
            "p99": 29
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
          "cacheHitRate": 0.8737846998018827,
          "streamCancellation": false,
          "throughput": {
            "p50": 66,
            "p75": 45,
            "p90": 31,
            "p95": 24,
            "p99": 12.44
          }
        },
        {
          "provider": "Featherless",
          "tag": "featherless/fp8",
          "tier": null,
          "rates": [
            0.0585,
            0.003075,
            0.21525
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "eabea08a-4a7f-4627-b987-7b45d5a46904",
          "cacheHitRate": 0.3103420126702622,
          "streamCancellation": true,
          "throughput": {
            "p50": 99,
            "p75": 64.75,
            "p90": 49,
            "p95": 41,
            "p99": 33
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
          "cacheHitRate": 0.6162134354095616,
          "streamCancellation": true,
          "throughput": {
            "p50": 45,
            "p75": 26,
            "p90": 14,
            "p95": 10,
            "p99": 7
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
          "cacheHitRate": 0.7161133125695134,
          "streamCancellation": true,
          "throughput": {
            "p50": 90,
            "p75": 71,
            "p90": 58,
            "p95": 51,
            "p99": 37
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
          "cacheHitRate": 0.8952292167885251,
          "streamCancellation": false,
          "throughput": {
            "p50": 77,
            "p75": 41,
            "p90": 25,
            "p95": 20,
            "p99": 12
          }
        }
      ]
    },
    {
      "id": "moonshotai/kimi-k3.1-pro",
      "name": "Kimi K3.1 Pro",
      "rank": 6,
      "volume": "4.8T",
      "endpoints": [
        {
          "provider": "Wafer",
          "tag": "wafer/us",
          "tier": null,
          "rates": [
            0.2298,
            0.17205,
            8.991
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "9dc2f681-3df0-4f3c-b8f4-5fb564629c5b",
          "cacheHitRate": 0.9385040566455901,
          "streamCancellation": true,
          "throughput": {
            "p50": 107,
            "p75": 68,
            "p90": 46,
            "p95": 35,
            "p99": 16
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
          "cacheHitRate": 0.9511792309109867,
          "streamCancellation": false,
          "throughput": {
            "p50": 52,
            "p75": 39,
            "p90": 29,
            "p95": 25,
            "p99": 16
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
          "cacheHitRate": 0.9327725684513963,
          "streamCancellation": true,
          "throughput": {
            "p50": 87,
            "p75": 63,
            "p90": 44,
            "p95": 35,
            "p99": 20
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
          "cacheHitRate": 0.8952838665841534,
          "streamCancellation": true,
          "throughput": {
            "p50": 56,
            "p75": 42,
            "p90": 30,
            "p95": 25,
            "p99": 13.91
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
          "cacheHitRate": 0.9285729107521252,
          "streamCancellation": true,
          "throughput": {
            "p50": 67,
            "p75": 52.25,
            "p90": 41.5,
            "p95": 36.25,
            "p99": 30.5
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
          "cacheHitRate": 0.8884525362110136,
          "streamCancellation": true,
          "throughput": {
            "p50": 57,
            "p75": 29,
            "p90": 17,
            "p95": 14,
            "p99": 12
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
          "cacheHitRate": 0.86672809543231,
          "streamCancellation": true,
          "throughput": {
            "p50": 107,
            "p75": 77,
            "p90": 49,
            "p95": 35,
            "p99": 19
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
          "cacheHitRate": 0.8392756597391351,
          "streamCancellation": true,
          "throughput": {
            "p50": 86,
            "p75": 69,
            "p90": 53,
            "p95": 43,
            "p99": 26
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
          "cacheHitRate": 0.9550057589384378,
          "streamCancellation": true,
          "throughput": {
            "p50": 79,
            "p75": 61.5,
            "p90": 44,
            "p95": 35,
            "p99": 19.26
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
          "cacheHitRate": 0.8736775484923883,
          "streamCancellation": false,
          "throughput": {
            "p50": 81,
            "p75": 54,
            "p90": 36,
            "p95": 28,
            "p99": 19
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
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "53d7a711-e02f-4492-87b6-5bc5636d90b3",
          "cacheHitRate": 0.9038711051189703,
          "streamCancellation": true,
          "throughput": {
            "p50": 93.5,
            "p75": 64,
            "p90": 43.1,
            "p95": 37,
            "p99": 29.41
          }
        },
        {
          "provider": "Io Net",
          "tag": "io-net/fp4",
          "tier": null,
          "rates": [
            1.6,
            0.165,
            7
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "712e92eb-deda-4b89-9124-128af11f1f9b",
          "cacheHitRate": 0.9206055309032438,
          "streamCancellation": true,
          "throughput": {
            "p50": 75.5,
            "p75": 55,
            "p90": 36,
            "p95": 27,
            "p99": 13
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
          "cacheHitRate": 0.8312419524050739,
          "streamCancellation": false,
          "throughput": {
            "p50": 132,
            "p75": 96,
            "p90": 66,
            "p95": 51,
            "p99": 28.06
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
          "cacheHitRate": 0.8881313479979887,
          "streamCancellation": false,
          "throughput": {
            "p50": 128,
            "p75": 97,
            "p90": 59,
            "p95": 36,
            "p99": 17
          }
        },
        {
          "provider": "Morph",
          "tag": "morph/fp8",
          "tier": null,
          "rates": [
            1.675,
            0.207,
            10.816
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "55900d51-3ed1-4f16-b2d6-c0a74c98d37b",
          "cacheHitRate": 0.851321648956421,
          "streamCancellation": true,
          "throughput": {
            "p50": 70,
            "p75": 56,
            "p90": 46,
            "p95": 41,
            "p99": 34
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
          "cacheHitRate": 0.4176285047137941,
          "streamCancellation": true,
          "throughput": {
            "p50": 67,
            "p75": 47,
            "p90": 32,
            "p95": 25,
            "p99": 15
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
          "status": -5,
          "quantization": "bf16",
          "privacy": "private",
          "endpointId": "4198da12-ea7b-4d51-a112-07b13729507c",
          "cacheHitRate": 0.8095983895436983,
          "streamCancellation": true,
          "throughput": {
            "p50": 91,
            "p75": 76.75,
            "p90": 63,
            "p95": 52,
            "p99": 40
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
          "cacheHitRate": 0.813663055667298,
          "streamCancellation": true,
          "throughput": {
            "p50": 166,
            "p75": 106,
            "p90": 61,
            "p95": 47,
            "p99": 21
          }
        },
        {
          "provider": "Wafer",
          "tag": "wafer/mxfp4",
          "tier": null,
          "rates": [
            1.998,
            0.1998,
            9.99
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "ef01e5c5-7f65-433b-9df6-9add8b075889",
          "cacheHitRate": 0.8991487635539889,
          "streamCancellation": true,
          "throughput": {
            "p50": 107,
            "p75": 74,
            "p90": 49,
            "p95": 40,
            "p99": 28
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
          "cacheHitRate": 0.9554631463748445,
          "streamCancellation": true,
          "throughput": {
            "p50": 111,
            "p75": 82,
            "p90": 61,
            "p95": 49,
            "p99": 24.9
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
          "cacheHitRate": 0.8967113883525031,
          "streamCancellation": true,
          "throughput": {
            "p50": 103,
            "p75": 69,
            "p90": 43.1,
            "p95": 33.55,
            "p99": 12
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
          "cacheHitRate": 0.8781068328049606,
          "streamCancellation": true,
          "throughput": {
            "p50": 88.5,
            "p75": 75.75,
            "p90": 65.3,
            "p95": 56.55,
            "p99": 53.91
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
          "cacheHitRate": 0.10032230103404915,
          "streamCancellation": true,
          "throughput": {
            "p50": 47,
            "p75": 29,
            "p90": 20,
            "p95": 13,
            "p99": 7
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
          "cacheHitRate": 0.8937665844403716,
          "streamCancellation": false,
          "throughput": {
            "p50": 136,
            "p75": 105,
            "p90": 79,
            "p95": 68.1,
            "p99": 43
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
          "cacheHitRate": 0.7771466044247819,
          "streamCancellation": false,
          "throughput": {
            "p50": 150,
            "p75": 111,
            "p90": 81,
            "p95": 57,
            "p99": 29.84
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
          "cacheHitRate": 0.8497238974326785,
          "streamCancellation": true,
          "throughput": {
            "p50": 127,
            "p75": 84,
            "p90": 43,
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
          "cacheHitRate": 0.7714478796462391,
          "streamCancellation": false,
          "throughput": {
            "p50": 171,
            "p75": 131,
            "p90": 94,
            "p95": 74,
            "p99": 44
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
          "cacheHitRate": 0.8818242153134626,
          "streamCancellation": false,
          "throughput": {
            "p50": 40,
            "p75": 31,
            "p90": 22,
            "p95": 18,
            "p99": 9.57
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
          "cacheHitRate": 0.9346990652378812,
          "streamCancellation": true,
          "throughput": {
            "p50": 69,
            "p75": 55,
            "p90": 40,
            "p95": 30,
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
          "cacheHitRate": 0.7218407186597217,
          "streamCancellation": false,
          "throughput": {
            "p50": 184,
            "p75": 128.25,
            "p90": 88,
            "p95": 65.65,
            "p99": 38.13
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
          "cacheHitRate": 0.8953449210727149,
          "streamCancellation": true,
          "throughput": {
            "p50": 120,
            "p75": 82,
            "p90": 54,
            "p95": 39,
            "p99": 20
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
          "cacheHitRate": 0.9427993196075076,
          "streamCancellation": true,
          "throughput": {
            "p50": 98,
            "p75": 58,
            "p90": 20,
            "p95": 16,
            "p99": 12.93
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
          "cacheHitRate": 0.8084140956734862,
          "streamCancellation": true,
          "throughput": {
            "p50": 81,
            "p75": 74,
            "p90": 64,
            "p95": 56,
            "p99": 34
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
          "cacheHitRate": 0.26967406289317225,
          "streamCancellation": true,
          "throughput": {
            "p50": 47,
            "p75": 36,
            "p90": 24,
            "p95": 18,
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
          "cacheHitRate": 0.956650628004202,
          "streamCancellation": true,
          "throughput": {
            "p50": 30,
            "p75": 25,
            "p90": 21,
            "p95": 19,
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
          "cacheHitRate": 0.3957538433811258,
          "streamCancellation": true,
          "throughput": {
            "p50": 132.5,
            "p75": 77.25,
            "p90": 48.9,
            "p95": 40.9,
            "p99": 14.81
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
          "cacheHitRate": 0.9525168418253204,
          "streamCancellation": false,
          "throughput": {
            "p50": 39,
            "p75": 31,
            "p90": 23,
            "p95": 17,
            "p99": 7
          }
        },
        {
          "provider": "Particle AI",
          "tag": "particle-ai/mxfp4",
          "tier": null,
          "rates": [
            2.411,
            0.24,
            12.054
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "e22f144a-bc42-4bd9-a90d-98048c552b2b",
          "cacheHitRate": 0.7478681748461404,
          "streamCancellation": true,
          "throughput": {
            "p50": 152,
            "p75": 125,
            "p90": 92,
            "p95": 73,
            "p99": 39.77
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
          "cacheHitRate": 0.7759111666666227,
          "streamCancellation": true,
          "throughput": {
            "p50": 117,
            "p75": 94.75,
            "p90": 66.3,
            "p95": 52.15,
            "p99": 27.64
          }
        },
        {
          "provider": "Particle AI",
          "tag": "particle-ai/mxfp4/fast",
          "tier": "priority",
          "rates": [
            3.59,
            0.239,
            16.946
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "aac3e2a5-7624-4690-8406-fa243f2a774c",
          "cacheHitRate": 0.9319492308078773,
          "streamCancellation": true,
          "throughput": {
            "p50": 153,
            "p75": 122,
            "p90": 97,
            "p95": 77.85,
            "p99": 37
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
          "cacheHitRate": 0.8044719437871704,
          "streamCancellation": false,
          "throughput": {
            "p50": 132,
            "p75": 102.75,
            "p90": 68.3,
            "p95": 47.3,
            "p99": 25.92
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
          "cacheHitRate": 0.9769827863613532,
          "streamCancellation": true,
          "throughput": {
            "p50": 45,
            "p75": 32.75,
            "p90": 26,
            "p95": 19.95,
            "p99": 16.19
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
          "cacheHitRate": 0.98964129097487,
          "streamCancellation": false,
          "throughput": {
            "p50": 105,
            "p75": 72,
            "p90": 50,
            "p95": 41,
            "p99": 30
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
          "cacheHitRate": 0.905738222676105,
          "streamCancellation": false,
          "throughput": {
            "p50": 71,
            "p75": 50,
            "p90": 33,
            "p95": 25,
            "p99": 12.87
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
          "cacheHitRate": 0.8306594760029896,
          "streamCancellation": true,
          "throughput": {
            "p50": 227,
            "p75": 200,
            "p90": 134.7,
            "p95": 66.85,
            "p99": 49
          }
        }
      ]
    },
    {
      "id": "nvidia/nemotron-3.5-super-vl:free",
      "name": "Nemotron 3.5 Super VL (free)",
      "rank": 7,
      "volume": "4.02T",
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
          "cacheHitRate": 0.8726862773157936,
          "streamCancellation": true,
          "throughput": {
            "p50": 65,
            "p75": 49,
            "p90": 33,
            "p95": 25,
            "p99": 10
          }
        }
      ]
    },
    {
      "id": "z-ai/glm-5.4",
      "name": "GLM 5.4",
      "rank": 8,
      "volume": "3.58T",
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
          "cacheHitRate": 0.9167752465908171,
          "streamCancellation": false,
          "throughput": {
            "p50": 187,
            "p75": 130,
            "p90": 87,
            "p95": 70,
            "p99": 44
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
          "cacheHitRate": 0.9579799313174526,
          "streamCancellation": false,
          "throughput": {
            "p50": 70,
            "p75": 55,
            "p90": 39.5,
            "p95": 29,
            "p99": 12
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
          "cacheHitRate": 0.7548387323937084,
          "streamCancellation": false,
          "throughput": {
            "p50": 90,
            "p75": 76,
            "p90": 56,
            "p95": 41,
            "p99": 27.76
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
          "cacheHitRate": 0.9334250439400573,
          "streamCancellation": false,
          "throughput": {
            "p50": 58,
            "p75": 42,
            "p90": 29,
            "p95": 23,
            "p99": 14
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
          "cacheHitRate": 0.9529279422187733,
          "streamCancellation": true,
          "throughput": {
            "p50": 228,
            "p75": 182,
            "p90": 137,
            "p95": 108,
            "p99": 61.91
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
          "cacheHitRate": 0.9575619398134848,
          "streamCancellation": true,
          "throughput": {
            "p50": 133,
            "p75": 100,
            "p90": 71,
            "p95": 58,
            "p99": 40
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
          "cacheHitRate": 0.9472322811498792,
          "streamCancellation": true,
          "throughput": {
            "p50": 25,
            "p75": 19,
            "p90": 10.9,
            "p95": 9,
            "p99": 7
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
          "cacheHitRate": 0.8976795315456152,
          "streamCancellation": true,
          "throughput": {
            "p50": 80,
            "p75": 45,
            "p90": 24,
            "p95": 15,
            "p99": 9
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
          "cacheHitRate": 0.9220530437409103,
          "streamCancellation": true,
          "throughput": {
            "p50": 72,
            "p75": 56,
            "p90": 39,
            "p95": 28,
            "p99": 16.34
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
          "cacheHitRate": 0.9479760832722824,
          "streamCancellation": false,
          "throughput": {
            "p50": 72,
            "p75": 58,
            "p90": 43,
            "p95": 37.55,
            "p99": 23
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
          "cacheHitRate": 0.9791355688250207,
          "streamCancellation": false,
          "throughput": {
            "p50": 32,
            "p75": 17,
            "p90": 12,
            "p95": 10,
            "p99": 8.56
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
          "cacheHitRate": 0.9646484341250172,
          "streamCancellation": false,
          "throughput": {
            "p50": 183,
            "p75": 132,
            "p90": 92,
            "p95": 77,
            "p99": 59
          }
        }
      ]
    },
    {
      "id": "minimax/minimax-m3.1-flash",
      "name": "MiniMax M3.1 Flash",
      "rank": 9,
      "volume": "3.1T",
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
          "cacheHitRate": 0.9228281308330155,
          "streamCancellation": true,
          "throughput": {
            "p50": 128,
            "p75": 97,
            "p90": 69,
            "p95": 53,
            "p99": 27.27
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
          "cacheHitRate": 0.9494676614316434,
          "streamCancellation": true,
          "throughput": {
            "p50": 271,
            "p75": 162.25,
            "p90": 91,
            "p95": 60,
            "p99": 26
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
          "cacheHitRate": 0.9589595726097794,
          "streamCancellation": false,
          "throughput": {
            "p50": 145,
            "p75": 112,
            "p90": 77.9,
            "p95": 64,
            "p99": 40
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
          "cacheHitRate": 0.7776343249961435,
          "streamCancellation": true,
          "throughput": {
            "p50": 92,
            "p75": 75,
            "p90": 50,
            "p95": 31,
            "p99": 15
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
          "cacheHitRate": 0.43191536793466145,
          "streamCancellation": true,
          "throughput": {
            "p50": 79,
            "p75": 60,
            "p90": 37,
            "p95": 24.6,
            "p99": 10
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
          "cacheHitRate": 0.9388866862848487,
          "streamCancellation": true,
          "throughput": {
            "p50": 127,
            "p75": 88,
            "p90": 62,
            "p95": 49.1,
            "p99": 28.42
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
          "cacheHitRate": 0,
          "streamCancellation": false,
          "throughput": {
            "p50": 104,
            "p75": 58,
            "p90": 32,
            "p95": 23,
            "p99": 10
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
          "cacheHitRate": 0.9319525401212521,
          "streamCancellation": true,
          "throughput": {
            "p50": 143,
            "p75": 112,
            "p90": 89,
            "p95": 77,
            "p99": 56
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
          "cacheHitRate": 0.20516219721947623,
          "streamCancellation": true,
          "throughput": {
            "p50": 78.5,
            "p75": 62.5,
            "p90": 43.5,
            "p95": 24.15,
            "p99": 19.05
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
          "cacheHitRate": 0.9670846040860447,
          "streamCancellation": true,
          "throughput": {
            "p50": 135,
            "p75": 87.5,
            "p90": 42,
            "p95": 26,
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
          "cacheHitRate": 0.9253996204209968,
          "streamCancellation": false,
          "throughput": {
            "p50": 75,
            "p75": 54,
            "p90": 37,
            "p95": 28,
            "p99": 16.91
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
      "rank": 10,
      "volume": "2.42T",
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
          "cacheHitRate": 0.7951744385150342,
          "streamCancellation": true,
          "throughput": {
            "p50": 126,
            "p75": 79,
            "p90": 50,
            "p95": 39,
            "p99": 16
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
          "cacheHitRate": 0.7461351213297297,
          "streamCancellation": true,
          "throughput": {
            "p50": 55,
            "p75": 49,
            "p90": 42,
            "p95": 38,
            "p99": 30
          }
        },
        {
          "provider": "Wafer",
          "tag": "wafer/us",
          "tier": null,
          "rates": [
            0.0774,
            0.0765,
            1.554
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "a809e106-5f12-4333-ab6b-64d1e4f1d76a",
          "cacheHitRate": 0.6921069280357699,
          "streamCancellation": true,
          "throughput": {
            "p50": 113,
            "p75": 88,
            "p90": 55,
            "p95": 37,
            "p99": 15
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
          "cacheHitRate": 0.5713874217009165,
          "streamCancellation": true,
          "throughput": {
            "p50": 137,
            "p75": 89,
            "p90": 68.5,
            "p95": 47,
            "p99": 31.65
          }
        },
        {
          "provider": "Wafer",
          "tag": "wafer/fp4",
          "tier": null,
          "rates": [
            0.1987,
            0.1976,
            1.554
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "fdba52ce-2d94-467b-91c6-a331910f8c27",
          "cacheHitRate": 0.7243258494086188,
          "streamCancellation": true,
          "throughput": {
            "p50": 114,
            "p75": 92,
            "p90": 69,
            "p95": 48,
            "p99": 18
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
          "cacheHitRate": 0.8101158715345769,
          "streamCancellation": true,
          "throughput": {
            "p50": 67,
            "p75": 43,
            "p90": 28,
            "p95": 22,
            "p99": 9.66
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
          "cacheHitRate": 0.7250121509197122,
          "streamCancellation": true,
          "throughput": {
            "p50": 62,
            "p75": 43,
            "p90": 30,
            "p95": 23.55,
            "p99": 14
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
          "cacheHitRate": 0.5747240642736177,
          "streamCancellation": true,
          "throughput": {
            "p50": 120,
            "p75": 93.75,
            "p90": 66,
            "p95": 55.3,
            "p99": 16.26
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
          "cacheHitRate": 0.6936168837928942,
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
          "cacheHitRate": 0.9434859971127383,
          "streamCancellation": true,
          "throughput": {
            "p50": 85,
            "p75": 53,
            "p90": 35,
            "p95": 27,
            "p99": 14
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
          "cacheHitRate": 0.8156877160169977,
          "streamCancellation": false,
          "throughput": {
            "p50": 71,
            "p75": 50,
            "p90": 38.6,
            "p95": 28.6,
            "p99": 20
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
          "cacheHitRate": 0.9146365350173288,
          "streamCancellation": false,
          "throughput": {
            "p50": 67,
            "p75": 56,
            "p90": 49,
            "p95": 45,
            "p99": 29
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
          "cacheHitRate": 0.8661628481465464,
          "streamCancellation": true,
          "throughput": {
            "p50": 119,
            "p75": 96,
            "p90": 66,
            "p95": 47,
            "p99": 26
          }
        },
        {
          "provider": "Doubleword",
          "tag": "doubleword/nvfp4/eu",
          "tier": null,
          "rates": [
            0.54,
            0.081,
            2.1
          ],
          "status": 0,
          "quantization": "nvfp4",
          "privacy": "private",
          "endpointId": "c7b3d21f-8b3b-41a0-b6a4-8e39d2fe0ea2",
          "cacheHitRate": 0.7844817958494112,
          "streamCancellation": false,
          "throughput": {
            "p50": 88,
            "p75": 76,
            "p90": 66,
            "p95": 59,
            "p99": 43
          }
        },
        {
          "provider": "Doubleword",
          "tag": "doubleword/nvfp4",
          "tier": null,
          "rates": [
            0.54,
            0.081,
            2.1
          ],
          "status": 0,
          "quantization": "nvfp4",
          "privacy": "private",
          "endpointId": "8e3f9342-ac3d-4b19-91d5-054c580ee622",
          "cacheHitRate": 0.7485687975122145,
          "streamCancellation": false,
          "throughput": {
            "p50": 84,
            "p75": 73.25,
            "p90": 64,
            "p95": 56,
            "p99": 34.89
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
          "cacheHitRate": 0.8824879265249129,
          "streamCancellation": false,
          "throughput": {
            "p50": 141,
            "p75": 109.75,
            "p90": 83,
            "p95": 67,
            "p99": 39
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
          "cacheHitRate": 0.8031679971108767,
          "streamCancellation": true,
          "throughput": {
            "p50": 73,
            "p75": 59,
            "p90": 47,
            "p95": 37.3,
            "p99": 16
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
          "cacheHitRate": 0.9015683913594089,
          "streamCancellation": true,
          "throughput": {
            "p50": 100,
            "p75": 74,
            "p90": 53,
            "p95": 43,
            "p99": 30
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
          "cacheHitRate": 0.907599900305558,
          "streamCancellation": false,
          "throughput": {
            "p50": 117,
            "p75": 76,
            "p90": 38.8,
            "p95": 21,
            "p99": 9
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
          "cacheHitRate": 0.8562477849685143,
          "streamCancellation": false,
          "throughput": {
            "p50": 118,
            "p75": 90,
            "p90": 79,
            "p95": 74,
            "p99": 64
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
          "cacheHitRate": 0.6379271527363177,
          "streamCancellation": false,
          "throughput": {
            "p50": 59,
            "p75": 53,
            "p90": 44,
            "p95": 35,
            "p99": 24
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
          "cacheHitRate": 0.8810040109553884,
          "streamCancellation": true,
          "throughput": {
            "p50": 95,
            "p75": 66,
            "p90": 32,
            "p95": 22,
            "p99": 10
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
          "streamCancellation": true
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
          "cacheHitRate": 0.8249570302222738,
          "streamCancellation": true,
          "throughput": {
            "p50": 119,
            "p75": 103,
            "p90": 92,
            "p95": 85,
            "p99": 68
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
          "cacheHitRate": 0.8687394799019718,
          "streamCancellation": true,
          "throughput": {
            "p50": 50,
            "p75": 41,
            "p90": 35,
            "p95": 30,
            "p99": 23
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
          "cacheHitRate": 0.9023302616807066,
          "streamCancellation": true,
          "throughput": {
            "p50": 92,
            "p75": 77,
            "p90": 63,
            "p95": 49,
            "p99": 29.32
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
          "cacheHitRate": 0.8298054922287926,
          "streamCancellation": true,
          "throughput": {
            "p50": 110,
            "p75": 92,
            "p90": 76,
            "p95": 61,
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
          "cacheHitRate": 0.8679578976265218,
          "streamCancellation": true,
          "throughput": {
            "p50": 108,
            "p75": 89,
            "p90": 75,
            "p95": 59,
            "p99": 33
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
          "cacheHitRate": 0.9035537158386738,
          "streamCancellation": true,
          "throughput": {
            "p50": 56,
            "p75": 46,
            "p90": 36,
            "p95": 33.65,
            "p99": 27.12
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
          "cacheHitRate": 0.07678429778378154,
          "streamCancellation": false,
          "throughput": {
            "p50": 90.5,
            "p75": 75,
            "p90": 64.3,
            "p95": 52.5,
            "p99": 24.46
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
          "cacheHitRate": 0.7150688990208611,
          "streamCancellation": false,
          "throughput": {
            "p50": 58,
            "p75": 40,
            "p90": 29,
            "p95": 24,
            "p99": 11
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
          "cacheHitRate": 0.5703711453864881,
          "streamCancellation": true,
          "throughput": {
            "p50": 46,
            "p75": 31,
            "p90": 25,
            "p95": 22,
            "p99": 17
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
          "cacheHitRate": 0.9108406312290831,
          "streamCancellation": true,
          "throughput": {
            "p50": 147,
            "p75": 106.5,
            "p90": 73,
            "p95": 55,
            "p99": 37.1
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
          "cacheHitRate": 0.626221301404033,
          "streamCancellation": true,
          "throughput": {
            "p50": 112,
            "p75": 95,
            "p90": 74,
            "p95": 56,
            "p99": 29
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
          "cacheHitRate": 0.3663863054940056,
          "streamCancellation": false,
          "throughput": {
            "p50": 56,
            "p75": 44,
            "p90": 35.9,
            "p95": 30.45,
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
          "cacheHitRate": 0.8718244348393898,
          "streamCancellation": false,
          "throughput": {
            "p50": 105,
            "p75": 85,
            "p90": 60.5,
            "p95": 42.5,
            "p99": 20.7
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
          "cacheHitRate": 0.49643633757845157,
          "streamCancellation": false,
          "throughput": {
            "p50": 115.5,
            "p75": 102,
            "p90": 85,
            "p95": 79,
            "p99": 67.85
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
          "cacheHitRate": 0.6900628694363509,
          "streamCancellation": true,
          "throughput": {
            "p50": 126,
            "p75": 105,
            "p90": 89.4,
            "p95": 83.4,
            "p99": 44.36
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
          "cacheHitRate": 0.8747849552418024,
          "streamCancellation": true,
          "throughput": {
            "p50": 117,
            "p75": 95,
            "p90": 80,
            "p95": 70.15,
            "p99": 34.33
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
          "cacheHitRate": 0.9688082343644542,
          "streamCancellation": true,
          "throughput": {
            "p50": 104,
            "p75": 72,
            "p90": 46,
            "p95": 31,
            "p99": 15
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
          "cacheHitRate": 0.8588946609866499,
          "streamCancellation": true,
          "throughput": {
            "p50": 88,
            "p75": 73,
            "p90": 54,
            "p95": 44,
            "p99": 28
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
          "cacheHitRate": 0.8949600953096891,
          "streamCancellation": false,
          "throughput": {
            "p50": 69,
            "p75": 41,
            "p90": 23.4,
            "p95": 17.2,
            "p99": 10.56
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
          "cacheHitRate": 0.9674170239302295,
          "streamCancellation": true,
          "throughput": {
            "p50": 97,
            "p75": 48,
            "p90": 31,
            "p95": 24,
            "p99": 16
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
          "cacheHitRate": 0.9940832118339107,
          "streamCancellation": false,
          "throughput": {
            "p50": 64,
            "p75": 31,
            "p90": 18,
            "p95": 14,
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
          "cacheHitRate": 0.8416373552518166,
          "streamCancellation": false,
          "throughput": {
            "p50": 76,
            "p75": 45,
            "p90": 32,
            "p95": 28,
            "p99": 19
          }
        },
        {
          "provider": "Morph",
          "tag": "morph/fp8",
          "tier": null,
          "rates": [
            1.8,
            0.18,
            5.8
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "dd64dfe2-61e9-437b-bc86-c0755f48d630",
          "cacheHitRate": 0.819652905000426,
          "streamCancellation": true,
          "throughput": {
            "p50": 91,
            "p75": 62,
            "p90": 36,
            "p95": 24,
            "p99": 7
          }
        },
        {
          "provider": "BaseTen",
          "tag": "baseten/fp4/us",
          "tier": null,
          "rates": [
            1.82,
            0.182,
            5.72
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "5e1c1e2e-7a35-4a5a-b406-0a68a100a4b8",
          "cacheHitRate": 0.955218266393295,
          "streamCancellation": true,
          "throughput": {
            "p50": 131,
            "p75": 88,
            "p90": 59,
            "p95": 46,
            "p99": 29
          }
        },
        {
          "provider": "BaseTen",
          "tag": "baseten/fp4",
          "tier": null,
          "rates": [
            1.82,
            0.182,
            5.72
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "98b6133d-ac3d-4d5c-856f-593d9d5fbaa0",
          "cacheHitRate": 0.9258418861219402,
          "streamCancellation": true,
          "throughput": {
            "p50": 97,
            "p75": 66,
            "p90": 51,
            "p95": 45,
            "p99": 29.46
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
          "cacheHitRate": 0.6408694900751019,
          "streamCancellation": false,
          "throughput": {
            "p50": 129,
            "p75": 92,
            "p90": 66.6,
            "p95": 53,
            "p99": 28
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
          "cacheHitRate": 0.015726184199075472,
          "streamCancellation": false,
          "throughput": {
            "p50": 119,
            "p75": 94,
            "p90": 71,
            "p95": 55,
            "p99": 29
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
          "cacheHitRate": 0.8239251659542368,
          "streamCancellation": true,
          "throughput": {
            "p50": 109,
            "p75": 90.5,
            "p90": 68,
            "p95": 55.3,
            "p99": 39.48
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
          "cacheHitRate": 0.9762376870154121,
          "streamCancellation": true,
          "throughput": {
            "p50": 141,
            "p75": 84.25,
            "p90": 60,
            "p95": 46,
            "p99": 25.18
          }
        },
        {
          "provider": "BaseTen",
          "tag": "baseten/us/fast",
          "tier": "priority",
          "rates": [
            2.73,
            0.273,
            8.58
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "a8f798b5-02d2-4271-81cf-d44b073aeab0",
          "cacheHitRate": 0.7212647016629621,
          "streamCancellation": true,
          "throughput": {
            "p50": 269.5,
            "p75": 182,
            "p90": 116.2,
            "p95": 56.75,
            "p99": 16.54
          }
        },
        {
          "provider": "BaseTen",
          "tag": "baseten/fast",
          "tier": "priority",
          "rates": [
            2.73,
            0.273,
            8.58
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "1d1b0387-30bf-4b5a-a438-c232ebfc6b2c",
          "cacheHitRate": 0.8324244058834527,
          "streamCancellation": true,
          "throughput": {
            "p50": 294,
            "p75": 199,
            "p90": 112.5,
            "p95": 87.3,
            "p99": 29
          }
        }
      ]
    },
    {
      "id": "qwen/qwen4-35b-a3b",
      "name": "Qwen4 35B A3B",
      "rank": 12,
      "volume": "2.22T",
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
            "p50": 142,
            "p75": 100,
            "p90": 67,
            "p95": 53,
            "p99": 33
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
          "cacheHitRate": 0.26477669854956615,
          "streamCancellation": false,
          "throughput": {
            "p50": 83,
            "p75": 58,
            "p90": 41,
            "p95": 33,
            "p99": 17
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
          "cacheHitRate": 0.8395820892377986,
          "streamCancellation": false,
          "throughput": {
            "p50": 124,
            "p75": 88,
            "p90": 69,
            "p95": 60,
            "p99": 45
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
          "cacheHitRate": 0.7911231475957559,
          "streamCancellation": true,
          "throughput": {
            "p50": 87,
            "p75": 43,
            "p90": 29.2,
            "p95": 22,
            "p99": 12.52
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
          "cacheHitRate": 0.7300374883951439,
          "streamCancellation": false,
          "throughput": {
            "p50": 134,
            "p75": 84,
            "p90": 52,
            "p95": 39,
            "p99": 21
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
          "cacheHitRate": 0.6768541443207728,
          "streamCancellation": true,
          "throughput": {
            "p50": 102,
            "p75": 78,
            "p90": 55.6,
            "p95": 43,
            "p99": 24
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
          "cacheHitRate": 0.8255661692583761,
          "streamCancellation": true,
          "throughput": {
            "p50": 88,
            "p75": 67,
            "p90": 50,
            "p95": 41.55,
            "p99": 26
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
          "cacheHitRate": 0.761071954848482,
          "streamCancellation": false,
          "throughput": {
            "p50": 163,
            "p75": 105,
            "p90": 59,
            "p95": 37,
            "p99": 17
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
          "cacheHitRate": 0.02887562881270338,
          "streamCancellation": true,
          "throughput": {
            "p50": 141,
            "p75": 85,
            "p90": 46,
            "p95": 36,
            "p99": 22.04
          }
        },
        {
          "provider": "Inworld",
          "tag": "inworld/us",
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
          "cacheHitRate": 0.8217390703126239,
          "streamCancellation": false,
          "throughput": {
            "p50": 217,
            "p75": 152,
            "p90": 100,
            "p95": 76,
            "p99": 41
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
          "cacheHitRate": 0.7366838686970125,
          "streamCancellation": true,
          "throughput": {
            "p50": 151,
            "p75": 104,
            "p90": 68,
            "p95": 50,
            "p99": 24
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
          "cacheHitRate": 0.821769323409441,
          "streamCancellation": true,
          "throughput": {
            "p50": 139,
            "p75": 106,
            "p90": 79,
            "p95": 63,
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
          "cacheHitRate": 0.8423397726325403,
          "streamCancellation": false,
          "throughput": {
            "p50": 240,
            "p75": 171,
            "p90": 124,
            "p95": 96.55,
            "p99": 60.91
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
          "cacheHitRate": 0.9374361322673761,
          "streamCancellation": true,
          "throughput": {
            "p50": 86,
            "p75": 52,
            "p90": 30,
            "p95": 21,
            "p99": 13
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
          "cacheHitRate": 0.11351130827943957,
          "streamCancellation": true,
          "throughput": {
            "p50": 89,
            "p75": 69,
            "p90": 52,
            "p95": 39,
            "p99": 21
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
          "cacheHitRate": 0.9094895414234013,
          "streamCancellation": false,
          "throughput": {
            "p50": 86,
            "p75": 69,
            "p90": 50,
            "p95": 41,
            "p99": 27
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
          "cacheHitRate": 0.7698880588108934,
          "streamCancellation": false,
          "throughput": {
            "p50": 205,
            "p75": 128,
            "p90": 91,
            "p95": 70.4,
            "p99": 51.48
          }
        }
      ]
    },
    {
      "id": "deepseek/deepseek-v4-flash",
      "name": "DeepSeek V4 Flash 0423",
      "rank": 13,
      "volume": "1.9T",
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
          "cacheHitRate": 0.7076693901380662,
          "streamCancellation": true,
          "throughput": {
            "p50": 86,
            "p75": 63,
            "p90": 43,
            "p95": 31,
            "p99": 11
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
          "cacheHitRate": 0.6912723981086354,
          "streamCancellation": true,
          "throughput": {
            "p50": 91,
            "p75": 76,
            "p90": 61,
            "p95": 52,
            "p99": 38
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
          "cacheHitRate": 0.7071244237538585,
          "streamCancellation": true,
          "throughput": {
            "p50": 106,
            "p75": 68,
            "p90": 47,
            "p95": 39,
            "p99": 26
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
          "cacheHitRate": 0.7319491780975335,
          "streamCancellation": true,
          "throughput": {
            "p50": 133,
            "p75": 103,
            "p90": 80,
            "p95": 67,
            "p99": 45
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
          "cacheHitRate": 0.4103881824399241,
          "streamCancellation": false,
          "throughput": {
            "p50": 37,
            "p75": 34,
            "p90": 29,
            "p95": 23.2,
            "p99": 17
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
          "cacheHitRate": 0.6706259903594743,
          "streamCancellation": true,
          "throughput": {
            "p50": 150,
            "p75": 107,
            "p90": 81,
            "p95": 68,
            "p99": 47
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
          "cacheHitRate": 0.2699206923236422,
          "streamCancellation": true,
          "throughput": {
            "p50": 122,
            "p75": 89,
            "p90": 64,
            "p95": 49,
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
          "cacheHitRate": 0.9226768585736103,
          "streamCancellation": true,
          "throughput": {
            "p50": 91,
            "p75": 66,
            "p90": 51,
            "p95": 40,
            "p99": 11
          }
        }
      ]
    },
    {
      "id": "deepseek/deepseek-v4-flash-0731",
      "name": "DeepSeek V4 Flash 0731",
      "rank": 14,
      "volume": "1.84T",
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
          "cacheHitRate": 0.6614894562108711,
          "streamCancellation": true,
          "throughput": {
            "p50": 85,
            "p75": 60,
            "p90": 44,
            "p95": 37,
            "p99": 21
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
          "cacheHitRate": 0.310833851068236,
          "streamCancellation": true,
          "throughput": {
            "p50": 158,
            "p75": 96,
            "p90": 54,
            "p95": 40,
            "p99": 12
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
          "cacheHitRate": 0.7097223629715604,
          "streamCancellation": true,
          "throughput": {
            "p50": 127,
            "p75": 98,
            "p90": 78,
            "p95": 67,
            "p99": 42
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
          "cacheHitRate": 0.69038520147643,
          "streamCancellation": true,
          "throughput": {
            "p50": 118,
            "p75": 83,
            "p90": 64,
            "p95": 57,
            "p99": 41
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
          "cacheHitRate": 0.7751332211422107,
          "streamCancellation": true,
          "throughput": {
            "p50": 158,
            "p75": 114,
            "p90": 81,
            "p95": 63,
            "p99": 26.91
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
          "cacheHitRate": 0.6706922397590682,
          "streamCancellation": false,
          "throughput": {
            "p50": 79,
            "p75": 62,
            "p90": 44,
            "p95": 34,
            "p99": 23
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
          "cacheHitRate": 0.5831743348051329,
          "streamCancellation": true,
          "throughput": {
            "p50": 76,
            "p75": 63,
            "p90": 53,
            "p95": 46,
            "p99": 32
          }
        },
        {
          "provider": "Inworld",
          "tag": "inworld/us",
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
          "cacheHitRate": 0.6457964267334788,
          "streamCancellation": false,
          "throughput": {
            "p50": 103,
            "p75": 80,
            "p90": 62,
            "p95": 53,
            "p99": 39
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
          "cacheHitRate": 0.8484097913512684,
          "streamCancellation": true,
          "throughput": {
            "p50": 122,
            "p75": 92,
            "p90": 65,
            "p95": 50,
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
          "cacheHitRate": 0.3715209537356292,
          "streamCancellation": true,
          "throughput": {
            "p50": 73,
            "p75": 52,
            "p90": 39,
            "p95": 32,
            "p99": 20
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
          "cacheHitRate": 0.5684310336766873,
          "streamCancellation": true,
          "throughput": {
            "p50": 134,
            "p75": 60,
            "p90": 35,
            "p95": 23,
            "p99": 10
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
          "cacheHitRate": 0.6153786437823449,
          "streamCancellation": true,
          "throughput": {
            "p50": 85,
            "p75": 47.25,
            "p90": 27,
            "p95": 15,
            "p99": 8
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
          "cacheHitRate": 0.8711634513959721,
          "streamCancellation": true,
          "throughput": {
            "p50": 89,
            "p75": 65,
            "p90": 44,
            "p95": 35,
            "p99": 20.46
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
          "cacheHitRate": 0.6158233344031009,
          "streamCancellation": true,
          "throughput": {
            "p50": 150,
            "p75": 114,
            "p90": 86,
            "p95": 71,
            "p99": 44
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
          "cacheHitRate": 0.5350230427465256,
          "streamCancellation": true,
          "throughput": {
            "p50": 151,
            "p75": 115,
            "p90": 81,
            "p95": 59.8,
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
          "endpointId": "7ea04f8c-6dd4-48b6-826a-6c36b3c5e631",
          "cacheHitRate": 0.5503397218818167,
          "streamCancellation": true,
          "throughput": {
            "p50": 66,
            "p75": 51,
            "p90": 42,
            "p95": 35,
            "p99": 23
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
          "cacheHitRate": 0.6332772916891521,
          "streamCancellation": true,
          "throughput": {
            "p50": 85,
            "p75": 68,
            "p90": 57,
            "p95": 46,
            "p99": 23.37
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
          "cacheHitRate": 0.9038351224318388,
          "streamCancellation": false,
          "throughput": {
            "p50": 20,
            "p75": 18,
            "p90": 16,
            "p95": 14,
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
          "cacheHitRate": 0.8829143888540938,
          "streamCancellation": false,
          "throughput": {
            "p50": 123.5,
            "p75": 92.25,
            "p90": 72.4,
            "p95": 48.15,
            "p99": 36.23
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
          "cacheHitRate": 0.8425016263676681,
          "streamCancellation": false,
          "throughput": {
            "p50": 121,
            "p75": 92,
            "p90": 60,
            "p95": 48,
            "p99": 31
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
      "id": "mistralai/mistral-5-flash",
      "name": "Mistral 5 Flash",
      "rank": 15,
      "volume": "1.38T",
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
          "cacheHitRate": 0.9054714099808806,
          "streamCancellation": false,
          "throughput": {
            "p50": 140,
            "p75": 105,
            "p90": 76,
            "p95": 57,
            "p99": 29.91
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
          "cacheHitRate": 0.9303324600549542,
          "streamCancellation": false,
          "throughput": {
            "p50": 135,
            "p75": 104,
            "p90": 79,
            "p95": 63,
            "p99": 28
          }
        }
      ]
    },
    {
      "id": "xiaomi/mimo-v2.6-flash",
      "name": "MiMo-V2.6-Flash",
      "rank": 16,
      "volume": "1.2T",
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
          "cacheHitRate": 0.8592762737355075,
          "streamCancellation": true,
          "throughput": {
            "p50": 67,
            "p75": 44,
            "p90": 27,
            "p95": 21,
            "p99": 14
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
          "cacheHitRate": 0.9281384652894906,
          "streamCancellation": false,
          "throughput": {
            "p50": 35,
            "p75": 26,
            "p90": 19,
            "p95": 17,
            "p99": 10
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
          "cacheHitRate": 0.7104115672100256,
          "streamCancellation": true,
          "throughput": {
            "p50": 102,
            "p75": 62.25,
            "p90": 41,
            "p95": 28.7,
            "p99": 15.94
          }
        }
      ]
    },
    {
      "id": "mistralai/mistral-5-nano",
      "name": "Mistral 5 Nano",
      "rank": 17,
      "volume": "1.09T",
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
          "cacheHitRate": 0.8758205627344181,
          "streamCancellation": false,
          "throughput": {
            "p50": 255,
            "p75": 193.75,
            "p90": 135,
            "p95": 98,
            "p99": 56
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
          "cacheHitRate": 0.9593181588111277,
          "streamCancellation": false,
          "throughput": {
            "p50": 218,
            "p75": 173,
            "p90": 127,
            "p95": 101,
            "p99": 59
          }
        }
      ]
    },
    {
      "id": "thinkingmachines/inkling-2-small",
      "name": "Inkling 2 Small",
      "rank": 18,
      "volume": "952B",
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
          "cacheHitRate": 0.5658948616557519,
          "streamCancellation": false,
          "throughput": {
            "p50": 293,
            "p75": 197,
            "p90": 148,
            "p95": 123.55,
            "p99": 83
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
          "cacheHitRate": 0.9555340013600054,
          "streamCancellation": false,
          "throughput": {
            "p50": 282,
            "p75": 167,
            "p90": 103,
            "p95": 78,
            "p99": 43.76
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
          "cacheHitRate": 0.6645013956512723,
          "streamCancellation": true,
          "throughput": {
            "p50": 590,
            "p75": 366,
            "p90": 235.2,
            "p95": 180,
            "p99": 113.26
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
          "cacheHitRate": 0.947953186403324,
          "streamCancellation": true,
          "throughput": {
            "p50": 328,
            "p75": 209,
            "p90": 127,
            "p95": 77.9,
            "p99": 30.86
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
          "cacheHitRate": 0.6426188882201892,
          "streamCancellation": true,
          "throughput": {
            "p50": 252,
            "p75": 225,
            "p90": 205,
            "p95": 198,
            "p99": 157.8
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
          "cacheHitRate": 0.5708795006130866,
          "streamCancellation": true,
          "throughput": {
            "p50": 100,
            "p75": 88,
            "p90": 76,
            "p95": 66,
            "p99": 50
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
          "cacheHitRate": 0.9492031377503644,
          "streamCancellation": false,
          "throughput": {
            "p50": 295.5,
            "p75": 200,
            "p90": 122,
            "p95": 84,
            "p99": 47.4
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
          "status": -5,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "bbdb95c2-f953-450c-b1f3-318e8d2f27ac",
          "cacheHitRate": 0.8457809065233325,
          "streamCancellation": true,
          "throughput": {
            "p50": 98,
            "p75": 73,
            "p90": 52,
            "p95": 45,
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
          "cacheHitRate": 0.9575271264767463,
          "streamCancellation": true,
          "throughput": {
            "p50": 106,
            "p75": 88,
            "p90": 73,
            "p95": 64,
            "p99": 26.91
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
          "cacheHitRate": 0.7604311828134034,
          "streamCancellation": false,
          "throughput": {
            "p50": 192,
            "p75": 152.5,
            "p90": 121.8,
            "p95": 100.8,
            "p99": 44.32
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
          "cacheHitRate": 0.9387790990551038,
          "streamCancellation": true,
          "throughput": {
            "p50": 309,
            "p75": 222,
            "p90": 154,
            "p95": 123,
            "p99": 83.45
          }
        },
        {
          "provider": "Cloudflare",
          "tag": "cloudflare",
          "tier": null,
          "rates": [
            0.3,
            0.0001,
            1
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "08ab65a7-9311-4af8-91c9-572b78619d03",
          "cacheHitRate": 0.7310035902253741,
          "streamCancellation": true,
          "throughput": {
            "p50": 187,
            "p75": 137.25,
            "p90": 104,
            "p95": 83,
            "p99": 61
          }
        }
      ]
    },
    {
      "id": "xiaomi/mimo-v2.6-pro",
      "name": "MiMo-V2.6-Pro",
      "rank": 19,
      "volume": "842B",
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
          "cacheHitRate": 0.7416732843752034,
          "streamCancellation": true,
          "throughput": {
            "p50": 41,
            "p75": 28,
            "p90": 17,
            "p95": 12,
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
          "cacheHitRate": 0.9041648582557368,
          "streamCancellation": false,
          "throughput": {
            "p50": 43,
            "p75": 31,
            "p90": 24,
            "p95": 20,
            "p99": 14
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
          "cacheHitRate": 0.9219566620428855,
          "streamCancellation": false,
          "throughput": {
            "p50": 78,
            "p75": 56,
            "p90": 42,
            "p95": 33,
            "p99": 18
          }
        }
      ]
    },
    {
      "id": "amazon/ergo-1.0",
      "name": "Amazon Ergo",
      "rank": 20,
      "volume": "733B",
      "endpoints": [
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
          "cacheHitRate": 0.4853951300118062,
          "streamCancellation": true,
          "throughput": {
            "p50": 106,
            "p75": 82,
            "p90": 53,
            "p95": 37,
            "p99": 18
          }
        },
        {
          "provider": "Doubleword",
          "tag": "doubleword/mxfp4/eu",
          "tier": null,
          "rates": [
            0.9,
            0.0297,
            2.7
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "b7a113d8-188a-4809-978f-87c4a14c2003",
          "cacheHitRate": 0.9694968920922018,
          "streamCancellation": false,
          "throughput": {
            "p50": 163,
            "p75": 129,
            "p90": 90.6,
            "p95": 67,
            "p99": 46.72
          }
        },
        {
          "provider": "Doubleword",
          "tag": "doubleword/mxfp4",
          "tier": null,
          "rates": [
            0.9,
            0.0297,
            2.7
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "f5314755-f67d-447c-ade6-9f36e767f6e5",
          "cacheHitRate": 0.9394615530011553,
          "streamCancellation": false,
          "throughput": {
            "p50": 169,
            "p75": 121,
            "p90": 97.4,
            "p95": 88.4,
            "p99": 55.03
          }
        },
        {
          "provider": "Morph",
          "tag": "morph/fp4",
          "tier": null,
          "rates": [
            0.9,
            0.03,
            2.7
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "a343a86e-5ced-492c-a828-327c9361b964",
          "cacheHitRate": 0.9569121222307568,
          "streamCancellation": true,
          "throughput": {
            "p50": 260,
            "p75": 194,
            "p90": 140,
            "p95": 117.65,
            "p99": 75.46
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
          "cacheHitRate": 0.9546145112844108,
          "streamCancellation": true,
          "throughput": {
            "p50": 220,
            "p75": 178,
            "p90": 135.4,
            "p95": 111,
            "p99": 56.08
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
          "cacheHitRate": 0.49756375463986274,
          "streamCancellation": true,
          "throughput": {
            "p50": 230,
            "p75": 192,
            "p90": 155.8,
            "p95": 135.1,
            "p99": 124.14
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
          "cacheHitRate": 0.9277430261475772,
          "streamCancellation": false,
          "throughput": {
            "p50": 211,
            "p75": 161.5,
            "p90": 119.6,
            "p95": 99.3,
            "p99": 46.18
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
          "cacheHitRate": 0.953094545720252,
          "streamCancellation": true,
          "throughput": {
            "p50": 190.5,
            "p75": 152,
            "p90": 127,
            "p95": 115.65,
            "p99": 90.93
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
          "cacheHitRate": 0.8728040484331653,
          "streamCancellation": true,
          "throughput": {
            "p50": 166.5,
            "p75": 128,
            "p90": 90.3,
            "p95": 85,
            "p99": 75.84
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
          "cacheHitRate": 0.946691239228188,
          "streamCancellation": true,
          "throughput": {
            "p50": 202,
            "p75": 139,
            "p90": 90,
            "p95": 71,
            "p99": 31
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
          "cacheHitRate": 0.9839466275207316,
          "streamCancellation": false,
          "throughput": {
            "p50": 139,
            "p75": 69,
            "p90": 37,
            "p95": 25,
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
          "cacheHitRate": 0.6549975039145496,
          "streamCancellation": false,
          "throughput": {
            "p50": 168,
            "p75": 88,
            "p90": 46.6,
            "p95": 39.4,
            "p99": 26.32
          }
        }
      ]
    },
    {
      "id": "google/gemma-4-31b-it",
      "name": "Gemma 4 31B",
      "rank": 21,
      "volume": "671B",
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
          "streamCancellation": true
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
          "cacheHitRate": 0.41518465619466294,
          "streamCancellation": false,
          "throughput": {
            "p50": 158,
            "p75": 110,
            "p90": 67,
            "p95": 43,
            "p99": 15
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
          "cacheHitRate": 0.41898247554854917,
          "streamCancellation": true,
          "throughput": {
            "p50": 88,
            "p75": 70,
            "p90": 58,
            "p95": 49,
            "p99": 29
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
          "cacheHitRate": 0.3516490363220326,
          "streamCancellation": true,
          "throughput": {
            "p50": 48,
            "p75": 30,
            "p90": 20,
            "p95": 16,
            "p99": 10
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
          "cacheHitRate": 0.36564529947363617,
          "streamCancellation": true,
          "throughput": {
            "p50": 54,
            "p75": 35,
            "p90": 29,
            "p95": 23,
            "p99": 15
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
          "cacheHitRate": 0.4438938282729036,
          "streamCancellation": false,
          "throughput": {
            "p50": 99,
            "p75": 69,
            "p90": 47,
            "p95": 36,
            "p99": 20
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
          "cacheHitRate": 0.4842312080831255,
          "streamCancellation": true,
          "throughput": {
            "p50": 117,
            "p75": 87,
            "p90": 63,
            "p95": 51.55,
            "p99": 32
          }
        },
        {
          "provider": "Inworld",
          "tag": "inworld/us",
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
          "cacheHitRate": 0.6734976989509344,
          "streamCancellation": false,
          "throughput": {
            "p50": 252,
            "p75": 221,
            "p90": 164,
            "p95": 125,
            "p99": 69.28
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
          "cacheHitRate": 0.4272472165304985,
          "streamCancellation": true,
          "throughput": {
            "p50": 70,
            "p75": 54,
            "p90": 40,
            "p95": 34,
            "p99": 22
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
          "cacheHitRate": 0.04342101149379408,
          "streamCancellation": false,
          "throughput": {
            "p50": 101,
            "p75": 73,
            "p90": 51,
            "p95": 39,
            "p99": 21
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
          "cacheHitRate": 0.45200102885382143,
          "streamCancellation": true,
          "throughput": {
            "p50": 109,
            "p75": 73,
            "p90": 62,
            "p95": 55,
            "p99": 33.95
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
          "cacheHitRate": 0.11190186024498314,
          "streamCancellation": true,
          "throughput": {
            "p50": 103,
            "p75": 80,
            "p90": 63,
            "p95": 52,
            "p99": 32.91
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
          "cacheHitRate": 0.3239545242484845,
          "streamCancellation": true,
          "throughput": {
            "p50": 59,
            "p75": 44,
            "p90": 30,
            "p95": 21,
            "p99": 12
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
            "p50": 56,
            "p75": 40,
            "p90": 25,
            "p95": 18,
            "p99": 9
          }
        },
        {
          "provider": "PrimeIntellect",
          "tag": "primeintellect/fp8",
          "tier": null,
          "rates": [
            0.195,
            0.098,
            0.327
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "ea26af86-c836-47ea-a693-ec01e27aa096",
          "cacheHitRate": 0.2963161657166902,
          "streamCancellation": false,
          "throughput": {
            "p50": 103,
            "p75": 89,
            "p90": 71,
            "p95": 58,
            "p99": 35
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
          "cacheHitRate": 0.24521246394746418,
          "streamCancellation": true,
          "throughput": {
            "p50": 52,
            "p75": 46.5,
            "p90": 41,
            "p95": 38.9,
            "p99": 31.48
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
            "p50": 61,
            "p75": 44,
            "p90": 33,
            "p95": 26,
            "p99": 17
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
          "cacheHitRate": 0.49239193777605084,
          "streamCancellation": false,
          "throughput": {
            "p50": 180,
            "p75": 134,
            "p90": 93,
            "p95": 64,
            "p99": 26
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
            "p50": 67,
            "p75": 44.75,
            "p90": 32,
            "p95": 26,
            "p99": 16.49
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
          "cacheHitRate": 0.5796521569182065,
          "streamCancellation": true,
          "throughput": {
            "p50": 190.5,
            "p75": 120.5,
            "p90": 62.3,
            "p95": 47.85,
            "p99": 25.16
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
            "p50": 77,
            "p75": 49,
            "p90": 23,
            "p95": 16,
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
          "cacheHitRate": 0.08813659778089618,
          "streamCancellation": false,
          "throughput": {
            "p50": 45,
            "p75": 39,
            "p90": 31,
            "p95": 25,
            "p99": 11
          }
        }
      ]
    },
    {
      "id": "deepseek/deepseek-v4-pro-0813",
      "name": "DeepSeek V4 Pro 0813",
      "rank": 22,
      "volume": "627B",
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
          "cacheHitRate": 0.6519090289667723,
          "streamCancellation": true,
          "throughput": {
            "p50": 72,
            "p75": 53,
            "p90": 36,
            "p95": 25,
            "p99": 12
          }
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
          "cacheHitRate": 0.7472695298886596,
          "streamCancellation": true,
          "throughput": {
            "p50": 77,
            "p75": 62,
            "p90": 45,
            "p95": 35,
            "p99": 20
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
          "cacheHitRate": 0.7453146771026378,
          "streamCancellation": true,
          "throughput": {
            "p50": 53,
            "p75": 37,
            "p90": 24,
            "p95": 17,
            "p99": 5
          }
        },
        {
          "provider": "Wafer",
          "tag": "wafer/us",
          "tier": null,
          "rates": [
            0.9,
            0.0873,
            3.87
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "ad29d296-177b-42da-8d62-dd507d9ec1be",
          "cacheHitRate": 0.778295167722693,
          "streamCancellation": true,
          "throughput": {
            "p50": 55,
            "p75": 39,
            "p90": 25,
            "p95": 17.05,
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
          "cacheHitRate": 0.668076786033304,
          "streamCancellation": true,
          "throughput": {
            "p50": 64,
            "p75": 53,
            "p90": 42,
            "p95": 35,
            "p99": 22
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
          "cacheHitRate": 0.8156943970654447,
          "streamCancellation": false,
          "throughput": {
            "p50": 46,
            "p75": 36.5,
            "p90": 28,
            "p95": 23,
            "p99": 15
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
          "cacheHitRate": 0.6588837781612508,
          "streamCancellation": true,
          "throughput": {
            "p50": 79,
            "p75": 58,
            "p90": 45,
            "p95": 38,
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
          "cacheHitRate": 0.8213518176957378,
          "streamCancellation": true,
          "throughput": {
            "p50": 65,
            "p75": 50,
            "p90": 39,
            "p95": 32.45,
            "p99": 20.09
          }
        },
        {
          "provider": "Inworld",
          "tag": "inworld/us",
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
          "cacheHitRate": 0.8769271447284673,
          "streamCancellation": false,
          "throughput": {
            "p50": 69,
            "p75": 49,
            "p90": 34,
            "p95": 24,
            "p99": 10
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
          "cacheHitRate": 0.24888196036071694,
          "streamCancellation": true,
          "throughput": {
            "p50": 61,
            "p75": 54,
            "p90": 47,
            "p95": 42,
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
          "cacheHitRate": 0.6894966422949972,
          "streamCancellation": false,
          "throughput": {
            "p50": 45.5,
            "p75": 35.75,
            "p90": 31,
            "p95": 29,
            "p99": 25.35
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
          "cacheHitRate": 0.6284684220521506,
          "streamCancellation": false,
          "throughput": {
            "p50": 51,
            "p75": 40,
            "p90": 29,
            "p95": 23,
            "p99": 9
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
          "cacheHitRate": 0.675948195395518,
          "streamCancellation": true,
          "throughput": {
            "p50": 42,
            "p75": 34,
            "p90": 25,
            "p95": 23,
            "p99": 19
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
          "cacheHitRate": 0.7240898490683738,
          "streamCancellation": true,
          "throughput": {
            "p50": 61,
            "p75": 57,
            "p90": 47.6,
            "p95": 41,
            "p99": 26.44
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
          "cacheHitRate": 0.7649580613991467,
          "streamCancellation": true,
          "throughput": {
            "p50": 77,
            "p75": 61,
            "p90": 49,
            "p95": 40,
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
          "cacheHitRate": 0.8272049341375242,
          "streamCancellation": false,
          "throughput": {
            "p50": 42,
            "p75": 35,
            "p90": 33,
            "p95": 31,
            "p99": 26.6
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
          "cacheHitRate": 0.7846188083083719,
          "streamCancellation": true,
          "throughput": {
            "p50": 58,
            "p75": 39,
            "p90": 28,
            "p95": 25,
            "p99": 22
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
          "cacheHitRate": 0.6887866331436492,
          "streamCancellation": false,
          "throughput": {
            "p50": 34,
            "p75": 27,
            "p90": 23.8,
            "p95": 22,
            "p99": 19.44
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
          "cacheHitRate": 0.43096241484460784,
          "streamCancellation": true,
          "throughput": {
            "p50": 65,
            "p75": 48,
            "p90": 36,
            "p95": 29,
            "p99": 19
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
          "cacheHitRate": 0.24250297715708563,
          "streamCancellation": true,
          "throughput": {
            "p50": 79,
            "p75": 64,
            "p90": 50,
            "p95": 41,
            "p99": 24
          }
        }
      ]
    },
    {
      "id": "tencent/hy4",
      "name": "Hy4",
      "rank": 23,
      "volume": "533B",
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
          "cacheHitRate": 0.9761412939602128,
          "streamCancellation": false,
          "throughput": {
            "p50": 35,
            "p75": 21,
            "p90": 14,
            "p95": 11,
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
          "cacheHitRate": 0.850126782728757,
          "streamCancellation": true,
          "throughput": {
            "p50": 47,
            "p75": 31,
            "p90": 12,
            "p95": 7,
            "p99": 2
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
          "cacheHitRate": 0.9726472558517838,
          "streamCancellation": true,
          "throughput": {
            "p50": 109,
            "p75": 80,
            "p90": 55,
            "p95": 44,
            "p99": 29
          }
        }
      ]
    },
    {
      "id": "nvidia/nemotron-3.5-lightning:free",
      "name": "Nemotron 3.5 Lightning (free)",
      "rank": 24,
      "volume": "532B",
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
          "cacheHitRate": 0.778682368060789,
          "streamCancellation": true,
          "throughput": {
            "p50": 94,
            "p75": 69,
            "p90": 46,
            "p95": 33,
            "p99": 14
          }
        }
      ]
    },
    {
      "id": "z-ai/glm-5.2",
      "name": "GLM 5.2",
      "rank": 25,
      "volume": "504B",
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
          "cacheHitRate": 0.7624440129099161,
          "streamCancellation": true,
          "throughput": {
            "p50": 121,
            "p75": 90,
            "p90": 60,
            "p95": 44,
            "p99": 22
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
          "cacheHitRate": 0.7745436794006635,
          "streamCancellation": true,
          "throughput": {
            "p50": 125,
            "p75": 98,
            "p90": 70,
            "p95": 57,
            "p99": 26.19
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
          "cacheHitRate": 0.7728401693059015,
          "streamCancellation": true,
          "throughput": {
            "p50": 67,
            "p75": 54,
            "p90": 40,
            "p95": 28,
            "p99": 11.77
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
          "cacheHitRate": 0.45486679046199924,
          "streamCancellation": true,
          "throughput": {
            "p50": 97,
            "p75": 76,
            "p90": 54,
            "p95": 42,
            "p99": 17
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
          "cacheHitRate": 0.8963812126360162,
          "streamCancellation": true,
          "throughput": {
            "p50": 39,
            "p75": 33,
            "p90": 21,
            "p95": 17,
            "p99": 9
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
          "cacheHitRate": 0.6125248205293522,
          "streamCancellation": true,
          "throughput": {
            "p50": 201,
            "p75": 156,
            "p90": 73,
            "p95": 64,
            "p99": 45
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
          "cacheHitRate": 0.5658226636601745,
          "streamCancellation": true,
          "throughput": {
            "p50": 81,
            "p75": 46,
            "p90": 27.4,
            "p95": 15,
            "p99": 5.94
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
          "cacheHitRate": 0.8371158336078544,
          "streamCancellation": false,
          "throughput": {
            "p50": 63,
            "p75": 57,
            "p90": 52,
            "p95": 49,
            "p99": 41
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
          "cacheHitRate": 0.6110713032022499,
          "streamCancellation": true,
          "throughput": {
            "p50": 87,
            "p75": 71,
            "p90": 52,
            "p95": 43,
            "p99": 29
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
          "cacheHitRate": 0.4873219096260786,
          "streamCancellation": true,
          "throughput": {
            "p50": 39,
            "p75": 33.75,
            "p90": 31,
            "p95": 30,
            "p99": 21.29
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
          "cacheHitRate": 0.5715104609163506,
          "streamCancellation": true,
          "throughput": {
            "p50": 94,
            "p75": 71,
            "p90": 51.3,
            "p95": 35.6,
            "p99": 23.72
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
          "cacheHitRate": 0.8757502612913811,
          "streamCancellation": false,
          "throughput": {
            "p50": 56,
            "p75": 44,
            "p90": 34,
            "p95": 28,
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
          "endpointId": "cf619326-0fce-4c6e-8143-510941e091b0",
          "cacheHitRate": 0.9160148526725022,
          "streamCancellation": false,
          "throughput": {
            "p50": 75,
            "p75": 56,
            "p90": 38.2,
            "p95": 35.2,
            "p99": 10.82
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
          "cacheHitRate": 0.6936216941839212,
          "streamCancellation": false,
          "throughput": {
            "p50": 134,
            "p75": 92.25,
            "p90": 49,
            "p95": 43,
            "p99": 31.3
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
          "cacheHitRate": 0.6947322699376192,
          "streamCancellation": true,
          "throughput": {
            "p50": 101,
            "p75": 74,
            "p90": 56,
            "p95": 46,
            "p99": 33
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
          "cacheHitRate": 0.755621188773951,
          "streamCancellation": true,
          "throughput": {
            "p50": 197,
            "p75": 102,
            "p90": 37,
            "p95": 21,
            "p99": 12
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
          "cacheHitRate": 0.8999685765161831,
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
          "cacheHitRate": 0.737057486918766,
          "streamCancellation": true,
          "throughput": {
            "p50": 110,
            "p75": 83,
            "p90": 64,
            "p95": 54,
            "p99": 38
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
          "cacheHitRate": 0.7057383977118933,
          "streamCancellation": true,
          "throughput": {
            "p50": 165,
            "p75": 80,
            "p90": 60.4,
            "p95": 48.2,
            "p99": 30.44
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
          "cacheHitRate": 0.8185224344593374,
          "streamCancellation": true,
          "throughput": {
            "p50": 105,
            "p75": 83,
            "p90": 65,
            "p95": 52,
            "p99": 29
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
          "cacheHitRate": 0.862323352328503,
          "streamCancellation": true,
          "throughput": {
            "p50": 57,
            "p75": 43,
            "p90": 33,
            "p95": 28,
            "p99": 15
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
          "cacheHitRate": 0.6287782267253264,
          "streamCancellation": true,
          "throughput": {
            "p50": 197,
            "p75": 158,
            "p90": 123,
            "p95": 107,
            "p99": 76.68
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
          "cacheHitRate": 0.7393554799965777,
          "streamCancellation": true,
          "throughput": {
            "p50": 175.5,
            "p75": 137,
            "p90": 108.7,
            "p95": 94.85,
            "p99": 74.57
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
          "cacheHitRate": 0.26854527690646374,
          "streamCancellation": false,
          "throughput": {
            "p50": 84,
            "p75": 48,
            "p90": 26,
            "p95": 21,
            "p99": 8
          }
        }
      ]
    },
    {
      "id": "thinkingmachines/inkling-2-mini",
      "name": "Inkling 2 Mini",
      "rank": 26,
      "volume": "476B",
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
          "cacheHitRate": 0.028113563855240872,
          "streamCancellation": false,
          "throughput": {
            "p50": 39,
            "p75": 28,
            "p90": 21,
            "p95": 17,
            "p99": 12.17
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
          "cacheHitRate": 0.7190572091481493,
          "streamCancellation": false,
          "throughput": {
            "p50": 77,
            "p75": 67,
            "p90": 59,
            "p95": 54,
            "p99": 46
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
          "cacheHitRate": 0.8529607868200058,
          "streamCancellation": true,
          "throughput": {
            "p50": 105,
            "p75": 65.25,
            "p90": 32,
            "p95": 20,
            "p99": 11.1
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
          "cacheHitRate": 0.5655577512771193,
          "streamCancellation": false,
          "throughput": {
            "p50": 171,
            "p75": 105,
            "p90": 56,
            "p95": 43,
            "p99": 27
          }
        },
        {
          "provider": "Inworld",
          "tag": "inworld/us",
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
          "cacheHitRate": 0.903645781633847,
          "streamCancellation": false,
          "throughput": {
            "p50": 314,
            "p75": 202,
            "p90": 123.3,
            "p95": 87,
            "p99": 42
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
          "cacheHitRate": 0.8164904903175014,
          "streamCancellation": false,
          "throughput": {
            "p50": 201.5,
            "p75": 127.25,
            "p90": 47.8,
            "p95": 17.45,
            "p99": 10.49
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
          "cacheHitRate": 0.8577869597964229,
          "streamCancellation": true,
          "throughput": {
            "p50": 363,
            "p75": 255,
            "p90": 161,
            "p95": 127.5,
            "p99": 67.9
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
          "cacheHitRate": 0.861570097696381,
          "streamCancellation": true,
          "throughput": {
            "p50": 81,
            "p75": 58,
            "p90": 45.2,
            "p95": 42,
            "p99": 35.02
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
          "cacheHitRate": 0.9949942289447014,
          "streamCancellation": false,
          "throughput": {
            "p50": 63,
            "p75": 58,
            "p90": 53,
            "p95": 49,
            "p99": 40.4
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
          "cacheHitRate": 0.7749582740960991,
          "streamCancellation": false,
          "throughput": {
            "p50": 208,
            "p75": 146,
            "p90": 94,
            "p95": 79,
            "p99": 30.2
          }
        }
      ]
    },
    {
      "id": "google/gemma-4-26b-a4b-it",
      "name": "Gemma 4 26B A4B",
      "rank": 27,
      "volume": "460B",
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
          "cacheHitRate": 0.0700166656388958,
          "streamCancellation": false,
          "throughput": {
            "p50": 58,
            "p75": 45,
            "p90": 35,
            "p95": 30,
            "p99": 19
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
          "cacheHitRate": 0.5704010910716588,
          "streamCancellation": true,
          "throughput": {
            "p50": 77,
            "p75": 57,
            "p90": 42,
            "p95": 35,
            "p99": 20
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
          "cacheHitRate": 0.2950872022987219,
          "streamCancellation": true,
          "throughput": {
            "p50": 80,
            "p75": 63,
            "p90": 49,
            "p95": 43,
            "p99": 29
          }
        },
        {
          "provider": "NextBit",
          "tag": "nextbit/fp4",
          "tier": null,
          "rates": [
            0.06375,
            0.031875,
            0.19125
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "e22ce918-7adb-4e4f-b2e2-c6c5b3066b69",
          "cacheHitRate": 0.38988324948015673,
          "streamCancellation": false,
          "throughput": {
            "p50": 127,
            "p75": 102,
            "p90": 80,
            "p95": 68,
            "p99": 48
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
          "cacheHitRate": 0.16351342531881916,
          "streamCancellation": true,
          "throughput": {
            "p50": 109,
            "p75": 87,
            "p90": 71,
            "p95": 63,
            "p99": 48
          }
        },
        {
          "provider": "Inworld",
          "tag": "inworld/us",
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
          "cacheHitRate": 0.4410900817562196,
          "streamCancellation": false,
          "throughput": {
            "p50": 207,
            "p75": 148,
            "p90": 103,
            "p95": 93.5,
            "p99": 71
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
            "p50": 65,
            "p75": 50,
            "p90": 39,
            "p95": 34,
            "p99": 26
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
          "cacheHitRate": 0.2609877786710532,
          "streamCancellation": true,
          "throughput": {
            "p50": 191,
            "p75": 142,
            "p90": 114,
            "p95": 101,
            "p99": 69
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
          "cacheHitRate": 0.42332956262202653,
          "streamCancellation": false,
          "throughput": {
            "p50": 197,
            "p75": 152,
            "p90": 121,
            "p95": 105,
            "p99": 66.91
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
          "cacheHitRate": 0.2655675102634753,
          "streamCancellation": true,
          "throughput": {
            "p50": 142,
            "p75": 115,
            "p90": 92,
            "p95": 78,
            "p99": 36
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
          "cacheHitRate": 0.03528581427972797,
          "streamCancellation": true,
          "throughput": {
            "p50": 48,
            "p75": 44,
            "p90": 40,
            "p95": 37,
            "p99": 31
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
          "cacheHitRate": 0.005015393473281608,
          "streamCancellation": false,
          "throughput": {
            "p50": 23,
            "p75": 13,
            "p90": 10,
            "p95": 9,
            "p99": 7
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
          "cacheHitRate": 0.05232971509070565,
          "streamCancellation": false,
          "throughput": {
            "p50": 118,
            "p75": 92.5,
            "p90": 69,
            "p95": 56.7,
            "p99": 39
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
          "cacheHitRate": 0.4773892498457325,
          "streamCancellation": true,
          "throughput": {
            "p50": 66,
            "p75": 54,
            "p90": 44,
            "p95": 38.8,
            "p99": 25.36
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
          "cacheHitRate": 0.2689286023703365,
          "streamCancellation": false,
          "throughput": {
            "p50": 91.5,
            "p75": 58,
            "p90": 41.7,
            "p95": 34.85,
            "p99": 26.77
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
          "status": -2,
          "quantization": "unknown",
          "privacy": "safety",
          "endpointId": "f286e714-9e04-4948-8001-3b478b51e1ec",
          "cacheHitRate": 0.3110146959672578,
          "streamCancellation": false,
          "throughput": {
            "p50": 17,
            "p75": 14,
            "p90": 10,
            "p95": 8,
            "p99": 4
          }
        }
      ]
    },
    {
      "id": "moonshotai/kimi-k3",
      "name": "Kimi K3",
      "rank": 28,
      "volume": "455B",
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
          "cacheHitRate": 0.8444833907473827,
          "streamCancellation": true,
          "throughput": {
            "p50": 90,
            "p75": 70,
            "p90": 55,
            "p95": 47,
            "p99": 23.23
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
          "cacheHitRate": 0.876877504167043,
          "streamCancellation": true,
          "throughput": {
            "p50": 115,
            "p75": 91,
            "p90": 67,
            "p95": 59,
            "p99": 42.7
          }
        },
        {
          "provider": "Wafer",
          "tag": "wafer/us",
          "tier": null,
          "rates": [
            0.30636,
            0.1443,
            10.656
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "7ebfbbfa-66db-4673-a42b-cbd241283671",
          "cacheHitRate": 0.8939043046826575,
          "streamCancellation": true,
          "throughput": {
            "p50": 115,
            "p75": 93,
            "p90": 65,
            "p95": 48,
            "p99": 25.79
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
          "cacheHitRate": 0.7494798537476687,
          "streamCancellation": true,
          "throughput": {
            "p50": 75,
            "p75": 60,
            "p90": 43.7,
            "p95": 35,
            "p99": 18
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
          "cacheHitRate": 0.8754811792963827,
          "streamCancellation": true,
          "throughput": {
            "p50": 97.5,
            "p75": 75,
            "p90": 50,
            "p95": 40.95,
            "p99": 28.58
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
          "cacheHitRate": 0.6875511681515739,
          "streamCancellation": false,
          "throughput": {
            "p50": 80,
            "p75": 58,
            "p90": 43,
            "p95": 33.55,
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
          "cacheHitRate": 0.8584411557045117,
          "streamCancellation": true,
          "throughput": {
            "p50": 87,
            "p75": 61,
            "p90": 40,
            "p95": 27,
            "p99": 6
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
          "cacheHitRate": 0.7948621727432387,
          "streamCancellation": true,
          "throughput": {
            "p50": 81,
            "p75": 55,
            "p90": 25,
            "p95": 16.3,
            "p99": 6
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
          "cacheHitRate": 0.8374866980632272,
          "streamCancellation": true,
          "throughput": {
            "p50": 85,
            "p75": 71,
            "p90": 56,
            "p95": 46,
            "p99": 20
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
          "cacheHitRate": 0.9989018501326772,
          "streamCancellation": true,
          "throughput": {
            "p50": 7,
            "p75": 7,
            "p90": 6,
            "p95": 5.8,
            "p99": 2.52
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
          "cacheHitRate": 0.8778823772263905,
          "streamCancellation": true,
          "throughput": {
            "p50": 124.5,
            "p75": 75,
            "p90": 49.5,
            "p95": 35.75,
            "p99": 11.65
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
          "cacheHitRate": 0.824114310589937,
          "streamCancellation": true,
          "throughput": {
            "p50": 81,
            "p75": 55,
            "p90": 33.7,
            "p95": 24,
            "p99": 14.94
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
          "cacheHitRate": 0.64956260373767,
          "streamCancellation": false,
          "throughput": {
            "p50": 76,
            "p75": 64,
            "p90": 52.6,
            "p95": 48,
            "p99": 38.96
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
          "cacheHitRate": 0.8784668563594035,
          "streamCancellation": true,
          "throughput": {
            "p50": 99,
            "p75": 81,
            "p90": 64.3,
            "p95": 52,
            "p99": 36.33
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
          "cacheHitRate": 0.9355610533387133,
          "streamCancellation": true,
          "throughput": {
            "p50": 44,
            "p75": 36,
            "p90": 29.8,
            "p95": 25.6,
            "p99": 19.8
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
          "cacheHitRate": 0.5243726191623724,
          "streamCancellation": true,
          "throughput": {
            "p50": 102,
            "p75": 84,
            "p90": 71,
            "p95": 62,
            "p99": 41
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
          "cacheHitRate": 0.011138102316812299,
          "streamCancellation": false,
          "throughput": {
            "p50": 155,
            "p75": 113,
            "p90": 72,
            "p95": 55,
            "p99": 30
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
          "cacheHitRate": 0.894726462607327,
          "streamCancellation": false,
          "throughput": {
            "p50": 105,
            "p75": 77,
            "p90": 54.6,
            "p95": 40,
            "p99": 18.66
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
          "cacheHitRate": 0.9016614811002375,
          "streamCancellation": false,
          "throughput": {
            "p50": 146,
            "p75": 88,
            "p90": 60.4,
            "p95": 50.4,
            "p99": 44.48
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
          "cacheHitRate": 0.8646007116822344,
          "streamCancellation": true,
          "throughput": {
            "p50": 117,
            "p75": 87,
            "p90": 57.3,
            "p95": 46,
            "p99": 24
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
          "cacheHitRate": 0.9034036995901272,
          "streamCancellation": true,
          "throughput": {
            "p50": 142,
            "p75": 102,
            "p90": 70.2,
            "p95": 56,
            "p99": 36.86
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
          "cacheHitRate": 0.6817185895766755,
          "streamCancellation": true,
          "throughput": {
            "p50": 96,
            "p75": 65,
            "p90": 46,
            "p95": 34.2,
            "p99": 26.88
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
          "cacheHitRate": 0.9537766048386218,
          "streamCancellation": true,
          "throughput": {
            "p50": 82,
            "p75": 70,
            "p90": 57.6,
            "p95": 49.6,
            "p99": 41.26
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
          "cacheHitRate": 0.7365071996397531,
          "streamCancellation": true,
          "throughput": {
            "p50": 92,
            "p75": 68,
            "p90": 45,
            "p95": 33,
            "p99": 18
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
          "cacheHitRate": 0.8570311388620188,
          "streamCancellation": true,
          "throughput": {
            "p50": 39,
            "p75": 29,
            "p90": 20,
            "p95": 16,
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
          "endpointId": "3b62c90d-95e4-410b-866c-3239a6e93dc1",
          "cacheHitRate": 0.860120181108999,
          "streamCancellation": false,
          "throughput": {
            "p50": 102,
            "p75": 63,
            "p90": 40.4,
            "p95": 28.2,
            "p99": 10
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
          "cacheHitRate": 0.7684178029202959,
          "streamCancellation": false,
          "throughput": {
            "p50": 51.5,
            "p75": 41.25,
            "p90": 29.7,
            "p95": 17.9,
            "p99": 2.98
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
          "cacheHitRate": 0.11815838713274929,
          "streamCancellation": true,
          "throughput": {
            "p50": 94,
            "p75": 70,
            "p90": 51,
            "p95": 40,
            "p99": 23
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
          "cacheHitRate": 0.5968574434893493,
          "streamCancellation": true,
          "throughput": {
            "p50": 108,
            "p75": 78,
            "p90": 53,
            "p95": 33.2,
            "p99": 8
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
          "cacheHitRate": 0.9446058671223522,
          "streamCancellation": true,
          "throughput": {
            "p50": 49,
            "p75": 34,
            "p90": 22,
            "p95": 17,
            "p99": 8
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
          "cacheHitRate": 0.8126175885636581,
          "streamCancellation": true,
          "throughput": {
            "p50": 107,
            "p75": 88,
            "p90": 56,
            "p95": 46,
            "p99": 37.4
          }
        }
      ]
    },
    {
      "id": "qwen/qwen3.8-27b",
      "name": "Qwen3.8 27B",
      "rank": 29,
      "volume": "450B",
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
          "cacheHitRate": 0.15677516157715732,
          "streamCancellation": false,
          "throughput": {
            "p50": 42,
            "p75": 27,
            "p90": 17.5,
            "p95": 11.25,
            "p99": 6.25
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
          "cacheHitRate": 0.5515043735427544,
          "streamCancellation": true,
          "throughput": {
            "p50": 62,
            "p75": 41,
            "p90": 23,
            "p95": 14,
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
          "cacheHitRate": 0.7375082171695304,
          "streamCancellation": true,
          "throughput": {
            "p50": 133,
            "p75": 97,
            "p90": 73,
            "p95": 56,
            "p99": 38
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
          "cacheHitRate": 0.27329416721784544,
          "streamCancellation": false,
          "throughput": {
            "p50": 181,
            "p75": 151,
            "p90": 124.6,
            "p95": 116,
            "p99": 96.52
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
          "cacheHitRate": 0.4341823344262346,
          "streamCancellation": true,
          "throughput": {
            "p50": 35,
            "p75": 9,
            "p90": 8,
            "p95": 7,
            "p99": 3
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
          "cacheHitRate": 0.7721052268865194,
          "streamCancellation": true,
          "throughput": {
            "p50": 42,
            "p75": 33,
            "p90": 23,
            "p95": 9,
            "p99": 4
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
          "cacheHitRate": 0.8185885556741243,
          "streamCancellation": false,
          "throughput": {
            "p50": 76,
            "p75": 53,
            "p90": 41,
            "p95": 34,
            "p99": 24.18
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
          "cacheHitRate": 0.8792737805590661,
          "streamCancellation": false,
          "throughput": {
            "p50": 111,
            "p75": 84,
            "p90": 60,
            "p95": 46,
            "p99": 26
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
          "cacheHitRate": 0.8374393616100463,
          "streamCancellation": false,
          "throughput": {
            "p50": 176,
            "p75": 134,
            "p90": 101,
            "p95": 83,
            "p99": 48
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
          "status": -2,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "49f32a08-5bb2-47ee-ad99-1c7c0d65c757",
          "cacheHitRate": 0.45977371851305343,
          "streamCancellation": true,
          "throughput": {
            "p50": 68,
            "p75": 42,
            "p90": 25,
            "p95": 17,
            "p99": 6.89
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
          "cacheHitRate": 0.3957063040070508,
          "streamCancellation": true,
          "throughput": {
            "p50": 67.5,
            "p75": 53.75,
            "p90": 41.7,
            "p95": 35,
            "p99": 25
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
          "cacheHitRate": 0.9156565546726727,
          "streamCancellation": true,
          "throughput": {
            "p50": 110,
            "p75": 88,
            "p90": 67,
            "p95": 54,
            "p99": 33.07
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
          "cacheHitRate": 0.9018611836945111,
          "streamCancellation": true,
          "throughput": {
            "p50": 141,
            "p75": 109,
            "p90": 83,
            "p95": 68,
            "p99": 40.13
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
          "cacheHitRate": 0.6938009207498175,
          "streamCancellation": true,
          "throughput": {
            "p50": 137,
            "p75": 95,
            "p90": 60,
            "p95": 43,
            "p99": 19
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
          "cacheHitRate": 0.41811373926265527,
          "streamCancellation": true,
          "throughput": {
            "p50": 59,
            "p75": 54,
            "p90": 48,
            "p95": 45,
            "p99": 40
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
          "cacheHitRate": 0.5904174776033891,
          "streamCancellation": false,
          "throughput": {
            "p50": 112,
            "p75": 81,
            "p90": 63,
            "p95": 53,
            "p99": 32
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
          "cacheHitRate": 0.15714360402782443,
          "streamCancellation": true,
          "throughput": {
            "p50": 59,
            "p75": 28,
            "p90": 10,
            "p95": 5,
            "p99": 2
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
          "cacheHitRate": 0.6910668712234893,
          "streamCancellation": true,
          "throughput": {
            "p50": 197,
            "p75": 132,
            "p90": 95,
            "p95": 71,
            "p99": 34.62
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
            "p99": 2.45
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
          "cacheHitRate": 0.8524423048465967,
          "streamCancellation": false,
          "throughput": {
            "p50": 54,
            "p75": 42,
            "p90": 29,
            "p95": 22,
            "p99": 10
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
          "cacheHitRate": 0.9224139330658273,
          "streamCancellation": false,
          "throughput": {
            "p50": 103,
            "p75": 70,
            "p90": 52,
            "p95": 42,
            "p99": 20.33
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
          "cacheHitRate": 0.5524765985231873,
          "streamCancellation": false,
          "throughput": {
            "p50": 93.5,
            "p75": 63,
            "p90": 51.9,
            "p95": 46.75,
            "p99": 35.98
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
            "p50": 39,
            "p75": 31,
            "p90": 23,
            "p95": 16,
            "p99": 8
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
          "cacheHitRate": 0.8322846875712212,
          "streamCancellation": true,
          "throughput": {
            "p50": 479,
            "p75": 289.5,
            "p90": 193.6,
            "p95": 154.8,
            "p99": 102.8
          }
        }
      ]
    },
    {
      "id": "openai/gpt-oss-120b",
      "name": "gpt-oss-120b",
      "rank": 30,
      "volume": "436B",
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
          "cacheHitRate": 0.6515261848094372,
          "streamCancellation": true,
          "throughput": {
            "p50": 59,
            "p75": 49,
            "p90": 39,
            "p95": 32,
            "p99": 24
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
          "cacheHitRate": 0.33672152599690564,
          "streamCancellation": true,
          "throughput": {
            "p50": 89,
            "p75": 63,
            "p90": 51,
            "p95": 47,
            "p99": 36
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
          "cacheHitRate": 0.31742141482764946,
          "streamCancellation": true,
          "throughput": {
            "p50": 106,
            "p75": 81,
            "p90": 65,
            "p95": 56,
            "p99": 39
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
          "cacheHitRate": 0.448759042236847,
          "streamCancellation": true,
          "throughput": {
            "p50": 44,
            "p75": 36,
            "p90": 28,
            "p95": 24.55,
            "p99": 18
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
          "cacheHitRate": 0.48690541556645833,
          "streamCancellation": true,
          "throughput": {
            "p50": 248,
            "p75": 199.75,
            "p90": 151,
            "p95": 134,
            "p99": 103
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
          "cacheHitRate": 0.43458247935256034,
          "streamCancellation": true,
          "throughput": {
            "p50": 33,
            "p75": 27.5,
            "p90": 22,
            "p95": 19.5,
            "p99": 12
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
          "cacheHitRate": 0.47498523332393133,
          "streamCancellation": true,
          "throughput": {
            "p50": 237,
            "p75": 195.5,
            "p90": 163,
            "p95": 144,
            "p99": 104.7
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
          "cacheHitRate": 0.546801580757622,
          "streamCancellation": true,
          "throughput": {
            "p50": 208,
            "p75": 187,
            "p90": 164,
            "p95": 150.35,
            "p99": 116.67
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
          "cacheHitRate": 0.5556376327807204,
          "streamCancellation": false,
          "throughput": {
            "p50": 244,
            "p75": 205.75,
            "p90": 163,
            "p95": 144,
            "p99": 105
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
          "cacheHitRate": 0.5925440506866793,
          "streamCancellation": true,
          "throughput": {
            "p50": 180,
            "p75": 144,
            "p90": 113.4,
            "p95": 93,
            "p99": 82.56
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
          "cacheHitRate": 0.33152638141829643,
          "streamCancellation": false,
          "throughput": {
            "p50": 152,
            "p75": 121,
            "p90": 96,
            "p95": 84,
            "p99": 62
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
            "p50": 176,
            "p75": 84,
            "p90": 34,
            "p95": 19,
            "p99": 7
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
          "cacheHitRate": 0.8182374956546711,
          "streamCancellation": false,
          "throughput": {
            "p50": 189,
            "p75": 125,
            "p90": 87.6,
            "p95": 71,
            "p99": 49.76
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
            "p50": 295,
            "p75": 210,
            "p90": 145,
            "p95": 112,
            "p99": 55.94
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
            "p50": 74,
            "p75": 50,
            "p90": 40,
            "p95": 34,
            "p99": 24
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
          "cacheHitRate": 0.326682626974828,
          "streamCancellation": true,
          "throughput": {
            "p50": 247,
            "p75": 209,
            "p90": 170.2,
            "p95": 131.9,
            "p99": 104.22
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
            "p50": 220,
            "p75": 185,
            "p90": 137.4,
            "p95": 118,
            "p99": 66.36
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
          "cacheHitRate": 0.05370586598174134,
          "streamCancellation": false,
          "throughput": {
            "p50": 426,
            "p75": 301,
            "p90": 205,
            "p95": 153,
            "p99": 74.91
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
          "cacheHitRate": 0.68713510069364,
          "streamCancellation": true,
          "throughput": {
            "p50": 772.5,
            "p75": 467,
            "p90": 315,
            "p95": 248,
            "p99": 161
          }
        }
      ]
    },
    {
      "id": "deepseek/deepseek-v4-pro",
      "name": "DeepSeek V4 Pro 0423",
      "rank": 31,
      "volume": "409B",
      "endpoints": [
        {
          "provider": "Relace",
          "tag": "relace/fp4",
          "tier": null,
          "rates": [
            0.888188,
            0.2,
            1.5082
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "2ea81970-3427-4ca6-a707-824832e58904",
          "cacheHitRate": 0.7761259531314313,
          "streamCancellation": true,
          "throughput": {
            "p50": 81,
            "p75": 63,
            "p90": 47,
            "p95": 37,
            "p99": 19
          }
        },
        {
          "provider": "StreamLake",
          "tag": "streamlake/fp8",
          "tier": null,
          "rates": [
            0.898188,
            0.074849,
            1.796376
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "b3598fb1-4093-4373-93ec-4c671abaf943",
          "cacheHitRate": 0.868056652430804,
          "streamCancellation": true,
          "throughput": {
            "p50": 44,
            "p75": 39,
            "p90": 32,
            "p95": 27,
            "p99": 19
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
          "cacheHitRate": 0.8567169313719545,
          "streamCancellation": false,
          "throughput": {
            "p50": 45,
            "p75": 33,
            "p90": 27,
            "p95": 24,
            "p99": 14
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
          "cacheHitRate": 0.686930930189749,
          "streamCancellation": true,
          "throughput": {
            "p50": 60,
            "p75": 52.25,
            "p90": 44,
            "p95": 38,
            "p99": 24.05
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
          "cacheHitRate": 0.8449639562468205,
          "streamCancellation": true,
          "throughput": {
            "p50": 71,
            "p75": 55.25,
            "p90": 43,
            "p95": 35,
            "p99": 20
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
          "cacheHitRate": 0.7828238493138675,
          "streamCancellation": false,
          "throughput": {
            "p50": 40,
            "p75": 35,
            "p90": 27,
            "p95": 23,
            "p99": 17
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
          "cacheHitRate": 0.8698706967751318,
          "streamCancellation": false,
          "throughput": {
            "p50": 80,
            "p75": 60,
            "p90": 43,
            "p95": 34,
            "p99": 21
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
          "cacheHitRate": 0.6566288607567347,
          "streamCancellation": true,
          "throughput": {
            "p50": 45,
            "p75": 39,
            "p90": 33,
            "p95": 29,
            "p99": 21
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
          "cacheHitRate": 0.8851073741403965,
          "streamCancellation": true,
          "throughput": {
            "p50": 104,
            "p75": 63,
            "p90": 41.4,
            "p95": 32.2,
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
          "cacheHitRate": 0.8160786485147741,
          "streamCancellation": true,
          "throughput": {
            "p50": 71,
            "p75": 55,
            "p90": 44.6,
            "p95": 39,
            "p99": 26
          }
        }
      ]
    },
    {
      "id": "recursive/flint-v1.1:free",
      "name": "Flint 1.1 (free)",
      "rank": 32,
      "volume": "387B",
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
          "cacheHitRate": 0.6213152738254617,
          "streamCancellation": false,
          "throughput": {
            "p50": 21,
            "p75": 17,
            "p90": 13,
            "p95": 11,
            "p99": 6
          }
        }
      ]
    },
    {
      "id": "mistralai/mistral-nemo",
      "name": "Mistral Nemo",
      "rank": 33,
      "volume": "349B",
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
            "p50": 70,
            "p75": 50,
            "p90": 38.1,
            "p95": 31,
            "p99": 24.71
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
          "cacheHitRate": 0.3908037820000439,
          "streamCancellation": true,
          "throughput": {
            "p50": 58,
            "p75": 44,
            "p90": 28.1,
            "p95": 16,
            "p99": 5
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
            "p50": 60,
            "p75": 50,
            "p90": 42,
            "p95": 37,
            "p99": 29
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
          "cacheHitRate": 0.49961263150669044,
          "streamCancellation": false,
          "throughput": {
            "p50": 62,
            "p75": 50,
            "p90": 31,
            "p95": 21,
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
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "0e9c6d0e-d8d9-4bdb-a33c-e54a7d3dfb4e",
          "cacheHitRate": 0.4212564300604058,
          "streamCancellation": true,
          "throughput": {
            "p50": 63,
            "p75": 42,
            "p90": 31.9,
            "p95": 29,
            "p99": 23.57
          }
        }
      ]
    },
    {
      "id": "minimax/minimax-m3",
      "name": "MiniMax M3",
      "rank": 34,
      "volume": "347B",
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
          "cacheHitRate": 0.1214308547387525,
          "streamCancellation": true,
          "throughput": {
            "p50": 30,
            "p75": 5,
            "p90": 2,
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
          "endpointId": "b4c27216-5aed-4eac-ac2e-e3109cc778e7",
          "cacheHitRate": 0.8145123560908222,
          "streamCancellation": true,
          "throughput": {
            "p50": 249,
            "p75": 178,
            "p90": 129,
            "p95": 104.05,
            "p99": 55.41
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
          "cacheHitRate": 0.8618700261646788,
          "streamCancellation": true,
          "throughput": {
            "p50": 76,
            "p75": 56,
            "p90": 43,
            "p95": 38,
            "p99": 33.94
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
          "cacheHitRate": 0.8973663874590022,
          "streamCancellation": false,
          "throughput": {
            "p50": 173,
            "p75": 141.5,
            "p90": 107.8,
            "p95": 75.9,
            "p99": 41.96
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
          "cacheHitRate": 0.5317510141745961,
          "streamCancellation": true,
          "throughput": {
            "p50": 159,
            "p75": 120,
            "p90": 95,
            "p95": 87,
            "p99": 73.98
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
          "cacheHitRate": 0.9934763712713788,
          "streamCancellation": false,
          "throughput": {
            "p50": 19,
            "p75": 16,
            "p90": 12,
            "p95": 11,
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
          "cacheHitRate": 0.714742505771789,
          "streamCancellation": true,
          "throughput": {
            "p50": 211,
            "p75": 173,
            "p90": 112.8,
            "p95": 81.4,
            "p99": 66.28
          }
        }
      ]
    },
    {
      "id": "deepseek/deepseek-v3.2",
      "name": "DeepSeek V3.2",
      "rank": 35,
      "volume": "279B",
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
          "cacheHitRate": 0.644610317141898,
          "streamCancellation": false,
          "throughput": {
            "p50": 17,
            "p75": 14,
            "p90": 11,
            "p95": 9,
            "p99": 3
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
          "cacheHitRate": 0.6978282935444405,
          "streamCancellation": true,
          "throughput": {
            "p50": 26,
            "p75": 22,
            "p90": 17,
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
          "cacheHitRate": 0.3686626296893449,
          "streamCancellation": true,
          "throughput": {
            "p50": 35,
            "p75": 25,
            "p90": 18,
            "p95": 14,
            "p99": 9
          }
        }
      ]
    },
    {
      "id": "nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free",
      "name": "Nemotron 3 Nano Omni (free)",
      "rank": 36,
      "volume": "231B",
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
          "cacheHitRate": 0.7100939688316742,
          "streamCancellation": true,
          "throughput": {
            "p50": 71,
            "p75": 58,
            "p90": 44,
            "p95": 36,
            "p99": 19
          }
        }
      ]
    },
    {
      "id": "qwen/qwen3.6-35b-a3b",
      "name": "Qwen3.6 35B A3B",
      "rank": 37,
      "volume": "202B",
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
          "cacheHitRate": 0.08388946256124075,
          "streamCancellation": false,
          "throughput": {
            "p50": 49,
            "p75": 40,
            "p90": 31,
            "p95": 26,
            "p99": 17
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
          "cacheHitRate": 0.12315796450967766,
          "streamCancellation": false,
          "throughput": {
            "p50": 165,
            "p75": 125,
            "p90": 103,
            "p95": 94.25,
            "p99": 79.85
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
            "p50": 51,
            "p75": 38,
            "p90": 31,
            "p95": 27,
            "p99": 21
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
          "cacheHitRate": 0.49940684431397114,
          "streamCancellation": false,
          "throughput": {
            "p50": 116,
            "p75": 86,
            "p90": 59,
            "p95": 47,
            "p99": 29.44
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
          "cacheHitRate": 0.29983192265873826,
          "streamCancellation": true,
          "throughput": {
            "p50": 156,
            "p75": 122,
            "p90": 97,
            "p95": 84,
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
          "cacheHitRate": 0.11422747586751127,
          "streamCancellation": true,
          "throughput": {
            "p50": 67,
            "p75": 48,
            "p90": 38,
            "p95": 33,
            "p99": 25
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
          "cacheHitRate": 0.7427072535126769,
          "streamCancellation": true,
          "throughput": {
            "p50": 168,
            "p75": 141,
            "p90": 108,
            "p95": 86,
            "p99": 45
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
          "status": -2,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "8858bfd6-7383-41fa-8cc1-f14511cb2e09",
          "cacheHitRate": 0.05685252151141501,
          "streamCancellation": true,
          "throughput": {
            "p50": 138,
            "p75": 87,
            "p90": 43,
            "p95": 35,
            "p99": 23.9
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
          "cacheHitRate": 0.8711560619688781,
          "streamCancellation": false,
          "throughput": {
            "p50": 109,
            "p75": 87,
            "p90": 72,
            "p95": 64,
            "p99": 50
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
          "cacheHitRate": 0.034608085191523585,
          "streamCancellation": true,
          "throughput": {
            "p50": 128,
            "p75": 92,
            "p90": 54,
            "p95": 33,
            "p99": 20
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
          "cacheHitRate": 0.4310852532396788,
          "streamCancellation": false,
          "throughput": {
            "p50": 327.5,
            "p75": 210,
            "p90": 114.1,
            "p95": 81.25,
            "p99": 58.21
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
            "p50": 61,
            "p75": 41,
            "p90": 27,
            "p95": 21,
            "p99": 10.8
          }
        }
      ]
    },
    {
      "id": "mistralai/mistral-large-4-0",
      "name": "Mistral Large 4",
      "rank": 38,
      "volume": "175B",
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
          "cacheHitRate": 0.7199947102708737,
          "streamCancellation": false,
          "throughput": {
            "p50": 95,
            "p75": 77,
            "p90": 53,
            "p95": 37,
            "p99": 17
          }
        }
      ]
    },
    {
      "id": "prime-intellect/intellect-4",
      "name": "INTELLECT-4",
      "rank": 39,
      "volume": "143B",
      "endpoints": [
        {
          "provider": "PrimeIntellect",
          "tag": "primeintellect/mxfp8",
          "tier": null,
          "rates": [
            0.1,
            0.01,
            0.4
          ],
          "status": 0,
          "quantization": "mxfp8",
          "privacy": "private",
          "endpointId": "76508c9e-9d9a-47f2-b482-6ea8bd52c32d",
          "cacheHitRate": 0.9499658295950978,
          "streamCancellation": false,
          "throughput": {
            "p50": 116,
            "p75": 103,
            "p90": 90,
            "p95": 81,
            "p99": 57
          }
        }
      ]
    },
    {
      "id": "prime-intellect/intellect-4:free",
      "name": "INTELLECT-4 (free)",
      "rank": 40,
      "volume": "129B",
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
          "cacheHitRate": 0.7988900232348438,
          "streamCancellation": false,
          "throughput": {
            "p50": 151,
            "p75": 119,
            "p90": 91,
            "p95": 69,
            "p99": 27.7
          }
        }
      ]
    },
    {
      "id": "inclusionai/ling-3.0-flash",
      "name": "Ling 3.0 Flash",
      "rank": 41,
      "volume": "128B",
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
          "cacheHitRate": 0.5214235941079199,
          "streamCancellation": false,
          "throughput": {
            "p50": 120,
            "p75": 97,
            "p90": 74,
            "p95": 58,
            "p99": 30
          }
        }
      ]
    },
    {
      "id": "nvidia/nemotron-3-ultra-550b-a55b",
      "name": "Nemotron 3 Ultra",
      "rank": 42,
      "volume": "126B",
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
          "cacheHitRate": 0.25899980377963666,
          "streamCancellation": false,
          "throughput": {
            "p50": 153,
            "p75": 111,
            "p90": 83,
            "p95": 65,
            "p99": 42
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
          "cacheHitRate": 0.8348253962578895,
          "streamCancellation": true,
          "throughput": {
            "p50": 139.5,
            "p75": 105,
            "p90": 83,
            "p95": 67,
            "p99": 44.53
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
          "cacheHitRate": 0.6899315527100136,
          "streamCancellation": true,
          "throughput": {
            "p50": 65,
            "p75": 52,
            "p90": 39,
            "p95": 35.05,
            "p99": 30.62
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
          "cacheHitRate": 0.35920972998607,
          "streamCancellation": true,
          "throughput": {
            "p50": 124,
            "p75": 92,
            "p90": 66,
            "p95": 54.4,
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
          "cacheHitRate": 0.6989405530643723,
          "streamCancellation": true,
          "throughput": {
            "p50": 123,
            "p75": 96,
            "p90": 76,
            "p95": 60.65,
            "p99": 33.04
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
          "cacheHitRate": 0.5321588355266309,
          "streamCancellation": true,
          "throughput": {
            "p50": 141,
            "p75": 105,
            "p90": 82,
            "p95": 69,
            "p99": 50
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
          "cacheHitRate": 0.28499157603830494,
          "streamCancellation": true,
          "throughput": {
            "p50": 116,
            "p75": 84,
            "p90": 53.1,
            "p95": 38.05,
            "p99": 22
          }
        }
      ]
    },
    {
      "id": "openai/gpt-oss-20b",
      "name": "gpt-oss-20b",
      "rank": 43,
      "volume": "120B",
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
          "cacheHitRate": 0.18657124820993887,
          "streamCancellation": false,
          "throughput": {
            "p50": 97,
            "p75": 75,
            "p90": 57,
            "p95": 46,
            "p99": 24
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
          "cacheHitRate": 0.4348139823484745,
          "streamCancellation": true,
          "throughput": {
            "p50": 81,
            "p75": 66,
            "p90": 44,
            "p95": 34,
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
          "cacheHitRate": 0.4906103582839751,
          "streamCancellation": true,
          "throughput": {
            "p50": 123,
            "p75": 86.25,
            "p90": 60,
            "p95": 47,
            "p99": 24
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
          "cacheHitRate": 0.4376369660325156,
          "streamCancellation": true,
          "throughput": {
            "p50": 180,
            "p75": 156,
            "p90": 138,
            "p95": 128,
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
          "cacheHitRate": 0.5856753771648402,
          "streamCancellation": true,
          "throughput": {
            "p50": 173,
            "p75": 138,
            "p90": 111,
            "p95": 94,
            "p99": 68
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
          "cacheHitRate": 0.5624814047910274,
          "streamCancellation": true,
          "throughput": {
            "p50": 182.5,
            "p75": 154,
            "p90": 121,
            "p95": 97.5,
            "p99": 77.25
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
          "status": -2,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "73e031d2-12fd-49a3-8284-44d902295c23",
          "cacheHitRate": 0,
          "streamCancellation": false,
          "throughput": {
            "p50": 118,
            "p75": 92.25,
            "p90": 64.1,
            "p95": 43.7,
            "p99": 36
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
            "p50": 448,
            "p75": 360.5,
            "p90": 280.5,
            "p95": 236.3,
            "p99": 135.48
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
            "p50": 138,
            "p75": 103,
            "p90": 74,
            "p95": 59.25,
            "p99": 43.65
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
          "cacheHitRate": 0.4399698357941709,
          "streamCancellation": false,
          "throughput": {
            "p50": 576,
            "p75": 371,
            "p90": 248.1,
            "p95": 204,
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
          "cacheHitRate": 0.3777513024024381,
          "streamCancellation": false,
          "throughput": {
            "p50": 184,
            "p75": 161,
            "p90": 142.4,
            "p95": 119.4,
            "p99": 100.44
          }
        }
      ]
    },
    {
      "id": "nvidia/nemotron-3.5-super-vl",
      "name": "Nemotron 3.5 Super VL",
      "rank": 44,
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
          "cacheHitRate": 0.07418512876344031,
          "streamCancellation": false,
          "throughput": {
            "p50": 27,
            "p75": 18,
            "p90": 12,
            "p95": 9,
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
          "endpointId": "719d0b53-cc58-4aa8-856f-dc7192f78729",
          "cacheHitRate": 0.7992104506297368,
          "streamCancellation": true,
          "throughput": {
            "p50": 153,
            "p75": 120,
            "p90": 97,
            "p95": 85,
            "p99": 63.98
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
          "cacheHitRate": 0.47010176413704163,
          "streamCancellation": false,
          "throughput": {
            "p50": 132,
            "p75": 104,
            "p90": 81,
            "p95": 72,
            "p99": 29.18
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
          "cacheHitRate": 0.5241148154233897,
          "streamCancellation": true,
          "throughput": {
            "p50": 377,
            "p75": 208,
            "p90": 135,
            "p95": 96,
            "p99": 65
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
          "cacheHitRate": 0.8028188937824368,
          "streamCancellation": false,
          "throughput": {
            "p50": 295.5,
            "p75": 173,
            "p90": 105,
            "p95": 78.45,
            "p99": 54.94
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
          "cacheHitRate": 0.345950291336139,
          "streamCancellation": true,
          "throughput": {
            "p50": 202.5,
            "p75": 133.25,
            "p90": 90.4,
            "p95": 68,
            "p99": 47.85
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
          "cacheHitRate": 0.6860567650827113,
          "streamCancellation": true,
          "throughput": {
            "p50": 217,
            "p75": 179,
            "p90": 141,
            "p95": 114,
            "p99": 65.84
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
          "cacheHitRate": 0.803946594064147,
          "streamCancellation": true,
          "throughput": {
            "p50": 317,
            "p75": 189,
            "p90": 104,
            "p95": 82,
            "p99": 39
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
          "cacheHitRate": 0.9371260633432944,
          "streamCancellation": false,
          "throughput": {
            "p50": 205.5,
            "p75": 100,
            "p90": 45.3,
            "p95": 32.65,
            "p99": 16.53
          }
        }
      ]
    },
    {
      "id": "z-ai/glm-5.3:free",
      "name": "GLM 5.3 (free)",
      "rank": 45,
      "volume": "100B",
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
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "0632e4fd-14c2-4c2a-ab3e-432288ace080",
          "cacheHitRate": 0.6829046134355119,
          "streamCancellation": false,
          "throughput": {
            "p50": 16,
            "p75": 6,
            "p90": 3,
            "p95": 3,
            "p99": 2
          }
        }
      ]
    },
    {
      "id": "moonshotai/kimi-k2.6",
      "name": "Kimi K2.6",
      "rank": 46,
      "volume": "81.5B",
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
          "cacheHitRate": 0.5842054938977771,
          "streamCancellation": true,
          "throughput": {
            "p50": 29,
            "p75": 28,
            "p90": 23,
            "p95": 19.05,
            "p99": 13.41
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
          "cacheHitRate": 0.3886148007590133,
          "streamCancellation": true,
          "throughput": {
            "p50": 26,
            "p75": 23,
            "p90": 17,
            "p95": 14.05,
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
          "cacheHitRate": 0.6930528281375947,
          "streamCancellation": true,
          "throughput": {
            "p50": 114,
            "p75": 88,
            "p90": 66,
            "p95": 56,
            "p99": 39.17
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
          "cacheHitRate": 0.5854121773300843,
          "streamCancellation": true,
          "throughput": {
            "p50": 58,
            "p75": 47,
            "p90": 41,
            "p95": 37,
            "p99": 29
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
          "cacheHitRate": 0.7138423616984805,
          "streamCancellation": false,
          "throughput": {
            "p50": 85,
            "p75": 65.25,
            "p90": 50,
            "p95": 42,
            "p99": 23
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
          "cacheHitRate": 0.8130298437715853,
          "streamCancellation": true,
          "throughput": {
            "p50": 21,
            "p75": 18,
            "p90": 15,
            "p95": 14,
            "p99": 11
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
          "cacheHitRate": 0.7624911214299522,
          "streamCancellation": true,
          "throughput": {
            "p50": 57,
            "p75": 45,
            "p90": 39.5,
            "p95": 35.5,
            "p99": 30.05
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
          "cacheHitRate": 0.6179057191238324,
          "streamCancellation": false,
          "throughput": {
            "p50": 25,
            "p75": 22,
            "p90": 21,
            "p95": 20,
            "p99": 19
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
          "cacheHitRate": 0.34067103843702196,
          "streamCancellation": true,
          "throughput": {
            "p50": 126,
            "p75": 78,
            "p90": 47,
            "p95": 35,
            "p99": 19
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
          "cacheHitRate": 0.6890507897387905,
          "streamCancellation": true,
          "throughput": {
            "p50": 44,
            "p75": 35.25,
            "p90": 28,
            "p95": 24,
            "p99": 17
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
          "cacheHitRate": 0.3407883578495524,
          "streamCancellation": true,
          "throughput": {
            "p50": 28,
            "p75": 23,
            "p90": 19.6,
            "p95": 13.9,
            "p99": 11.58
          }
        }
      ]
    },
    {
      "id": "qwen/qwen3.5-9b",
      "name": "Qwen3.5-9B",
      "rank": 47,
      "volume": "80.8B",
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
          "cacheHitRate": 0.9549945151272903,
          "streamCancellation": false,
          "throughput": {
            "p50": 89,
            "p75": 48.5,
            "p90": 33.6,
            "p95": 25,
            "p99": 15.66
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
          "cacheHitRate": 0.10872105774343309,
          "streamCancellation": false,
          "throughput": {
            "p50": 55,
            "p75": 40,
            "p90": 25,
            "p95": 12,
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
          "status": 0,
          "quantization": "bf16",
          "privacy": "private",
          "endpointId": "a764e0ee-804a-42cf-960e-5b0bb0b43edc",
          "cacheHitRate": 0,
          "streamCancellation": true,
          "throughput": {
            "p50": 60.5,
            "p75": 43,
            "p90": 36.2,
            "p95": 36,
            "p99": 31.17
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
          "cacheHitRate": 0.555905586128237,
          "streamCancellation": false,
          "throughput": {
            "p50": 161,
            "p75": 135,
            "p90": 108,
            "p95": 92,
            "p99": 51.91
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
            "p50": 20,
            "p75": 15,
            "p90": 10,
            "p95": 8,
            "p99": 5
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
            "p50": 67,
            "p75": 51,
            "p90": 37,
            "p95": 28,
            "p99": 19.3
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
          "cacheHitRate": 0.5557868728448241,
          "streamCancellation": true,
          "throughput": {
            "p50": 100,
            "p75": 59,
            "p90": 37,
            "p95": 28,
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
            "p50": 64,
            "p75": 48,
            "p90": 37,
            "p95": 33.2,
            "p99": 24.72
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
          "cacheHitRate": 0.1074499665606653,
          "streamCancellation": false,
          "throughput": {
            "p50": 152,
            "p75": 125,
            "p90": 103,
            "p95": 95.3,
            "p99": 57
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
          "cacheHitRate": 0.5196864380198717,
          "streamCancellation": true,
          "throughput": {
            "p50": 111,
            "p75": 82,
            "p90": 63.4,
            "p95": 54,
            "p99": 16.6
          }
        }
      ]
    },
    {
      "id": "deepseek/deepseek-v4.1-flash-1214:tee",
      "name": "DeepSeek V4.1 Flash 1214 (TEE)",
      "rank": 48,
      "volume": "76.3B",
      "endpoints": [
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
          "endpointId": "b3acc51a-24e3-4f2f-be28-b7ef28807b4f",
          "cacheHitRate": 0.9316784371648551,
          "streamCancellation": true,
          "throughput": {
            "p50": 93,
            "p75": 55,
            "p90": 33,
            "p95": 25,
            "p99": 16.35
          }
        },
        {
          "provider": "Tinfoil",
          "tag": "tinfoil",
          "tier": null,
          "rates": [
            0.6,
            0.01,
            1.45
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "4570719b-cb0d-4641-81cd-701398e35a0b",
          "cacheHitRate": 0.940265939072672,
          "streamCancellation": false,
          "throughput": {
            "p50": 253,
            "p75": 183,
            "p90": 103.8,
            "p95": 67.7,
            "p99": 37.94
          }
        }
      ]
    },
    {
      "id": "liquid/lfm-3-1.7b:free",
      "name": "LFM3-1.7B (free)",
      "rank": 49,
      "volume": "75.6B",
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
          "cacheHitRate": 0.44010386793054,
          "streamCancellation": true,
          "throughput": {
            "p50": 163,
            "p75": 117.75,
            "p90": 69,
            "p95": 47,
            "p99": 21
          }
        }
      ]
    },
    {
      "id": "meta/muse-spark-open",
      "name": "Muse Spark Open",
      "rank": 50,
      "volume": "54.3B",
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
          "cacheHitRate": 0.5884692330485862,
          "streamCancellation": true,
          "throughput": {
            "p50": 91,
            "p75": 43,
            "p90": 20,
            "p95": 13,
            "p99": 6.76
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
          "cacheHitRate": 0.9134178226865819,
          "streamCancellation": true,
          "throughput": {
            "p50": 201,
            "p75": 133.5,
            "p90": 95.2,
            "p95": 69.4,
            "p99": 60.42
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
          "cacheHitRate": 0.8653431703592154,
          "streamCancellation": false,
          "throughput": {
            "p50": 126,
            "p75": 95,
            "p90": 55,
            "p95": 41,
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
          "cacheHitRate": 0.8872017309283845,
          "streamCancellation": true,
          "throughput": {
            "p50": 179,
            "p75": 134,
            "p90": 61.6,
            "p95": 52.1,
            "p99": 28.08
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
          "cacheHitRate": 0.8315719503622608,
          "streamCancellation": true,
          "throughput": {
            "p50": 292,
            "p75": 237,
            "p90": 177.2,
            "p95": 143.9,
            "p99": 90.64
          }
        }
      ]
    }
  ],
  "refreshedAt": "2026-12-22T02:01:12.855Z"
};
