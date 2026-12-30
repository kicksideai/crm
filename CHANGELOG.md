# Changelog

## [0.6.30](https://github.com/kicksideai/crm/compare/crm-v0.6.29...crm-v0.6.30) (2026-12-30)


### Features

* **crm:** rank search by name, open deals on useful columns, readable activity ([#79](https://github.com/kicksideai/crm/issues/79)) ([53bfa7d](https://github.com/kicksideai/crm/commit/53bfa7dcc37aec624a86e58e1489b4629b9600ce))


### Bug Fixes

* **crm:** degrade silently on 404 from optional meetings endpoint in RecordActivity ([#108](https://github.com/kicksideai/crm/issues/108)) ([2b71bed](https://github.com/kicksideai/crm/commit/2b71bed1c9d476c0f0681439c734adff6d6e6927))

## [0.6.29](https://github.com/kicksideai/crm/compare/crm-v0.6.28...crm-v0.6.29) (2026-12-26)


### Bug Fixes

* **crm:** mark encryption_key env.variable as meta.private ([#106](https://github.com/kicksideai/crm/issues/106)) ([c2d92fc](https://github.com/kicksideai/crm/commit/c2d92fcf7c83e2ed7d130457d7bfa17d30f630d5))

## [0.6.28](https://github.com/kicksideai/crm/compare/crm-v0.6.27...crm-v0.6.28) (2026-12-25)


### Bug Fixes

* **crm:** remove hardcoded app:* defaults, bind all migrations to target_db, and redact 5xx API errors ([#104](https://github.com/kicksideai/crm/issues/104)) ([86e8199](https://github.com/kicksideai/crm/commit/86e81994b8bb605a8fe3b02312215350d518bd13))

## [0.6.27](https://github.com/kicksideai/crm/compare/crm-v0.6.26...crm-v0.6.27) (2026-12-24)


### Features

* **crm:** ask before activity delete and schema apply tools run ([#85](https://github.com/kicksideai/crm/issues/85)) ([8d34b78](https://github.com/kicksideai/crm/commit/8d34b7857aa88b39f08fc785d913c1e3b0c60dda))


### Bug Fixes

* **crm:** wire user-facing Hub README and add contract guard ([#101](https://github.com/kicksideai/crm/issues/101)) ([d307c34](https://github.com/kicksideai/crm/commit/d307c34348d0a96b42266fa23ba238c4c547365e))
* **ui:** severity text reads in both themes ([#89](https://github.com/kicksideai/crm/issues/89)) ([868d7c2](https://github.com/kicksideai/crm/commit/868d7c24af8f033ba975cb92eb46c2da436410bb))

## [0.6.26](https://github.com/kicksideai/crm/compare/crm-v0.6.25...crm-v0.6.26) (2026-12-23)


### Features

* **crm:** a run that waits for a duplicate review leads to its Inbox item ([#90](https://github.com/kicksideai/crm/issues/90)) ([5250183](https://github.com/kicksideai/crm/commit/52501830b8169801ecc63705a7b330fb3cc66f4b))
* **sink:** log an activity on the record that carries an alias ([7b1d016](https://github.com/kicksideai/crm/commit/7b1d0165b13c77e2326df1a86780da113a8dd8ae))
* **sink:** log an activity on the record that carries an alias ([f951fce](https://github.com/kicksideai/crm/commit/f951fce31ee94b16d59b3bd180626167c9878849))


### Bug Fixes

* **crm:** compact records header, hide empty views strip, fix narrow layout and empty sort label ([#100](https://github.com/kicksideai/crm/issues/100)) ([5aef506](https://github.com/kicksideai/crm/commit/5aef5062853889e756f2e969f7def98ee7be85be))
* **crm:** find-or-create refuses a malformed request and reports one creation ([5e6e25c](https://github.com/kicksideai/crm/commit/5e6e25c6992da91a8bedf345f52feb499e5e1912))
* **crm:** one of two concurrent find-or-creates appends the record ([9b737ce](https://github.com/kicksideai/crm/commit/9b737ce95c5fb8ebe3aa1bc1a249e984e5c8c5da))
* **crm:** resolve refuses a malformed request before writing ([d9dc25d](https://github.com/kicksideai/crm/commit/d9dc25d9a36bc8ee1aa097874ca7a3980980eacf))
* **crm:** use Uploads asset copies and persist attachment provenance ([f6f853c](https://github.com/kicksideai/crm/commit/f6f853c4386cb5aa04067cba64d3265497e2b8e8))
* each module's description says what a person can do with it ([#88](https://github.com/kicksideai/crm/issues/88)) ([fc3ae64](https://github.com/kicksideai/crm/commit/fc3ae64d479629b1bf4c4bd9d06098335f3c5a09))

## [0.6.25](https://github.com/kicksideai/crm/compare/crm-v0.6.24...crm-v0.6.25) (2026-12-21)


### Bug Fixes

* **crm:** a person without a CRM workspace sees the shared empty state ([#84](https://github.com/kicksideai/crm/issues/84)) ([af2886b](https://github.com/kicksideai/crm/commit/af2886b1cd3f700999d0df13cb1a986863de8ac5))

## [0.6.24](https://github.com/kicksideai/crm/compare/crm-v0.6.23...crm-v0.6.24) (2026-12-20)


### Bug Fixes

* **crm:** data model, review queue and timeline use the full page width ([#81](https://github.com/kicksideai/crm/issues/81)) ([7839f8b](https://github.com/kicksideai/crm/commit/7839f8bc6a00ce5e52bd879bd4350913dd1723c2))
* **crm:** keep the board after a stage move and show the server's reason for a refused write ([#82](https://github.com/kicksideai/crm/issues/82)) ([f88007f](https://github.com/kicksideai/crm/commit/f88007fa6877a5c220263cfeb94d8a2e361c1d52))

## [0.6.23](https://github.com/kicksideai/crm/compare/crm-v0.6.22...crm-v0.6.23) (2026-12-19)


### Bug Fixes

* **crm:** delete a CRM on its own and keep sidebar counts current ([#77](https://github.com/kicksideai/crm/issues/77)) ([0bfd1de](https://github.com/kicksideai/crm/commit/0bfd1defd4ec269546928c78e235262f8e62cd3a))
* **crm:** pickers name the stored CRM thread class ([#80](https://github.com/kicksideai/crm/issues/80)) ([6246a45](https://github.com/kicksideai/crm/commit/6246a45ba19d706748df97528252a4a3e8624761))

## [0.6.22](https://github.com/kicksideai/crm/compare/crm-v0.6.21...crm-v0.6.22) (2026-12-15)


### Bug Fixes

* **crm:** make tool input schemas provider compatible ([#75](https://github.com/kicksideai/crm/issues/75)) ([5abfab9](https://github.com/kicksideai/crm/commit/5abfab9fec2a8a60557f27955be839162f57539c))

## [0.6.21](https://github.com/kicksideai/crm/compare/crm-v0.6.20...crm-v0.6.21) (2026-12-12)


### Bug Fixes

* **crm:** declare writer projection contract uses ([#70](https://github.com/kicksideai/crm/issues/70)) ([5d8b02c](https://github.com/kicksideai/crm/commit/5d8b02ca0546d9a13d414ac0c7d8ba0a3679454f))

## [0.6.20](https://github.com/kicksideai/crm/compare/crm-v0.6.19...crm-v0.6.20) (2026-12-11)


### Bug Fixes

* **crm:** replay empty typed values as null ([#67](https://github.com/kicksideai/crm/issues/67)) ([32ee768](https://github.com/kicksideai/crm/commit/32ee7683145c52818f41ed9c8d004adaf7599b3e))

## [0.6.19](https://github.com/kicksideai/crm/compare/crm-v0.6.18...crm-v0.6.19) (2026-12-10)


### Bug Fixes

* **crm:** handle projection cursor changes, stops and pauses while waiting for the read model ([#65](https://github.com/kicksideai/crm/issues/65)) ([ea38cf3](https://github.com/kicksideai/crm/commit/ea38cf3bb9bcf820347ef4a4c625d9ca5b91d2cc))
* **crm:** write no record update when there is nothing to change ([#62](https://github.com/kicksideai/crm/issues/62)) ([1744f3e](https://github.com/kicksideai/crm/commit/1744f3e847a66815f3edb84daa5dc5b17d422716))

## [0.6.18](https://github.com/kicksideai/crm/compare/crm-v0.6.17...crm-v0.6.18) (2026-12-09)


### Bug Fixes

* **crm:** wait for the read model with await_projection ([#63](https://github.com/kicksideai/crm/issues/63)) ([57e0061](https://github.com/kicksideai/crm/commit/57e0061ce8787d5bb1de623bb0b0adebce4bed91))

## [0.6.17](https://github.com/kicksideai/crm/compare/crm-v0.6.16...crm-v0.6.17) (2026-12-04)


### Bug Fixes

* **crm:** keep the field id when editing a field in settings ([#60](https://github.com/kicksideai/crm/issues/60)) ([f6f8c5a](https://github.com/kicksideai/crm/commit/f6f8c5a446f388586b830bdc60db985e28284334))

## [0.6.16](https://github.com/kicksideai/crm/compare/crm-v0.6.15...crm-v0.6.16) (2026-11-21)


### Bug Fixes

* **crm:** skip unusable duplicate evidence ([#57](https://github.com/kicksideai/crm/issues/57)) ([b7fd0e5](https://github.com/kicksideai/crm/commit/b7fd0e526bf59c00e683ec46aa6654878ad26a39))

## [0.6.15](https://github.com/kicksideai/crm/compare/crm-v0.6.14...crm-v0.6.15) (2026-11-21)


### Features

* **crm:** expose record-scoped merge suggestions ([#55](https://github.com/kicksideai/crm/issues/55)) ([1e00657](https://github.com/kicksideai/crm/commit/1e00657b7da77ee686ebe3ec2c35bd7f5705082c))

## [0.6.14](https://github.com/kicksideai/crm/compare/crm-v0.6.13...crm-v0.6.14) (2026-11-20)


### Bug Fixes

* **crm:** preserve stored field settings and choose attachment providers ([#53](https://github.com/kicksideai/crm/issues/53)) ([eb0e504](https://github.com/kicksideai/crm/commit/eb0e504ebe290e6b1aeec6de83e6037db98a8cba))

## [0.6.13](https://github.com/kicksideai/crm/compare/crm-v0.6.12...crm-v0.6.13) (2026-11-17)


### Bug Fixes

* keep alias encryption keys in CRM owner frames ([#45](https://github.com/kicksideai/crm/issues/45)) ([423db99](https://github.com/kicksideai/crm/commit/423db99b094e18c58ce6dda40da1a874e0c8c37e))
* preserve web component host contracts and eager bundles ([#33](https://github.com/kicksideai/crm/issues/33)) ([9ba4af6](https://github.com/kicksideai/crm/commit/9ba4af69179388f4b89dd2af3fc0c637bbcbd540))
* **ui:** use SDK 0.0.70 lifecycle helpers ([#50](https://github.com/kicksideai/crm/issues/50)) ([21692b8](https://github.com/kicksideai/crm/commit/21692b8c5f39a1b755a5c3e6faf0d9a61748a6b3))

## [0.6.12](https://github.com/kicksideai/crm/compare/crm-v0.6.11...crm-v0.6.12) (2026-11-14)


### Bug Fixes

* **crm:** assert the combined retention deadline ([#46](https://github.com/kicksideai/crm/issues/46)) ([3d07e5b](https://github.com/kicksideai/crm/commit/3d07e5b860641e92aed6224f1985520def93c4d4))
* **crm:** name the arm when resuming a parked block ([#43](https://github.com/kicksideai/crm/issues/43)) ([4bdac6a](https://github.com/kicksideai/crm/commit/4bdac6a5376078fef97c4605a85223e3aadb3ce9))

## [0.6.11](https://github.com/kicksideai/crm/compare/crm-v0.6.10...crm-v0.6.11) (2026-11-10)


### Bug Fixes

* **crm:** rebuild package without baked default bindings ([#39](https://github.com/kicksideai/crm/issues/39)) ([5cf2e3d](https://github.com/kicksideai/crm/commit/5cf2e3d88212911b9232532fcae93234f78fdf3d))

## [0.6.10](https://github.com/kicksideai/crm/compare/crm-v0.6.9...crm-v0.6.10) (2026-11-09)


### Bug Fixes

* **crm:** drain retention backlogs and remove retired outcomes ([#36](https://github.com/kicksideai/crm/issues/36)) ([e29cd56](https://github.com/kicksideai/crm/commit/e29cd56db35fad1020db2b21e5a3d079a40a43de))

## [0.6.9](https://github.com/kicksideai/crm/compare/crm-v0.6.8...crm-v0.6.9) (2026-11-07)


### Performance Improvements

* **crm:** load the applied schema once per batch and request ([#29](https://github.com/kicksideai/crm/issues/29)) ([d8583eb](https://github.com/kicksideai/crm/commit/d8583eb1b7b969375416ca5e3151de4331e78dc3))

## [0.6.8](https://github.com/kicksideai/crm/compare/crm-v0.6.7...crm-v0.6.8) (2026-11-07)


### Bug Fixes

* **crm:** merge the records a source folded into an upserted record ([#28](https://github.com/kicksideai/crm/issues/28)) ([31e3fe2](https://github.com/kicksideai/crm/commit/31e3fe26155458bd0a16a28023d4bf99400f6d8b))

## [0.6.7](https://github.com/kicksideai/crm/compare/crm-v0.6.6...crm-v0.6.7) (2026-11-07)


### Bug Fixes

* **crm:** select the record attachments CRM with the port's one picker ([#31](https://github.com/kicksideai/crm/issues/31)) ([37299e9](https://github.com/kicksideai/crm/commit/37299e9237eb68740e7f7b843596f22949aea14d))

## [0.6.6](https://github.com/kicksideai/crm/compare/crm-v0.6.5...crm-v0.6.6) (2026-11-06)


### Features

* **crm:** add the record files sweep port for an hourly recurring task ([af4003a](https://github.com/kicksideai/crm/commit/af4003aa30e7f2b6b6899aae8f8a31aea1ce6a8b))
* **crm:** download record attachments with an upload completion hook ([ae555c7](https://github.com/kicksideai/crm/commit/ae555c78adeabcd09732fb6f4ef42cfbffb04811))
* **crm:** download, track and serve a record's file attachments (ATN-98) ([ea6dde2](https://github.com/kicksideai/crm/commit/ea6dde28b5df7bd177b7e9edb2f137c4d9ea3bba))
* **crm:** hand out a short-lived link to a record's file ([73bedb3](https://github.com/kicksideai/crm/commit/73bedb3318bd4841fa500721c676de244229fd3f))
* **crm:** mark attachment fields in the schema and depend on uploads ([7e68f65](https://github.com/kicksideai/crm/commit/7e68f659fac56050fa981ab6d3050caf6d09820a))
* **crm:** serve a record's files with a provenance check ([d02c881](https://github.com/kicksideai/crm/commit/d02c88118488be4554542c5e9f51987723a99c08))


### Bug Fixes

* **crm:** accept the sync engine's upsert and delete on the record attachments port ([3a253dc](https://github.com/kicksideai/crm/commit/3a253dcbe9b9687e716f92f90a0b5ce722de2ce9))
* **crm:** clear the lint errors of the record files ([431e3b2](https://github.com/kicksideai/crm/commit/431e3b2d025c5afee7c273444702ba4fcb4b0bee))
* **crm:** drop a file taken out of the record's field ([3a0ed05](https://github.com/kicksideai/crm/commit/3a0ed0589f8e75feba92b7d4555644d6fada7826))
* **crm:** fail a record's files read on an upload read fault instead of hiding it ([277fa86](https://github.com/kicksideai/crm/commit/277fa86c305b877e4c01defe0f523a17b9c16133))
* **crm:** fail an archive download at once as an unsupported type ([3053a8a](https://github.com/kicksideai/crm/commit/3053a8ac55da23d2a59b548ca84d8d7f39babfd1))
* **crm:** keep a record files backfill going past a record it cannot parse ([d509445](https://github.com/kicksideai/crm/commit/d50944518509e653859166125757c3ff6027eb8b))
* **crm:** let one edge stand for a record file when two downloads raced ([7e7f655](https://github.com/kicksideai/crm/commit/7e7f655be6758f7e7c2e030dc1b22c0d43607616))
* **crm:** read attachment state from uploads and check access first ([1b07319](https://github.com/kicksideai/crm/commit/1b0731981e39e54c17815a7b84394370e3a5c847))
* **crm:** retire an expired pending edge as failed and cover file retries ([fb0db4c](https://github.com/kicksideai/crm/commit/fb0db4c0db88135ef2c10cc86100b7ccf95f7fb9))
* **crm:** take an attachment error code from a fetcher only from the contract vocabulary ([876cdd4](https://github.com/kicksideai/crm/commit/876cdd41d44550f43ec616f41d7df784037c0147))

## [0.6.5](https://github.com/kicksideai/crm/compare/crm-v0.6.4...crm-v0.6.5) (2026-10-23)


### Bug Fixes

* **crm:** align writable conflicts and suggestion output ([3cdb074](https://github.com/kicksideai/crm/commit/3cdb074d2e1ee9853e4665e40312d6314cf73f88))
* **crm:** avoid rsync in test mirror setup ([4e966f7](https://github.com/kicksideai/crm/commit/4e966f74cd3db9066e70b53428aa09c7495ea252))
* **crm:** distinguish record lifetimes during alias resolution ([#15](https://github.com/kicksideai/crm/issues/15)) ([fb633c7](https://github.com/kicksideai/crm/commit/fb633c7020d393edf15e95952606aaae62836da0))

## [0.6.4](https://github.com/kicksideai/crm/compare/crm-v0.6.3...crm-v0.6.4) (2026-10-20)


### Bug Fixes

* **crm:** document the select choices vocabulary ([#12](https://github.com/kicksideai/crm/issues/12)) ([bb30826](https://github.com/kicksideai/crm/commit/bb3082678829420cdcf12434390ff6cb290f74d0))

## 0.6.3 (2026-10-19)

- Schema apply refuses a field alias outside the CRM's alias vocabulary (email, domain, phone, linkedin, external:<system>) instead of accepting it and failing the first record write.

## 0.6.2 (2026-10-19)

- The CRM rail re-reads its object counts when the CRM's data revision advances, so records written by agents or other modules show in the counts without reopening the CRM.

## 0.6.1 (2026-10-19)

- Document the object label and icon contract in CRMSchemaApply: label is the collection name the CRM shows, icon an Iconify id.

## 0.6.0 (2026-10-19)

- Relation fields are record values: create values and update set/unset carry typed references, so a required relation is satisfiable at creation.
- Agent tools resolve their CRM like the bootstrap API; add CRMList, CRMCreate and the atomic CRMCreateRecords batch.
- CRMSchemaApply seals the agent-authored declaration, accepts expected_revision and documents the declaration grammar.
- Generated record ids take the form <object_type>:<uuid> for every tool and the resolver.

## 0.5.1 (2026-10-17)

- Declare registry entry requirements with value_kind and default bindings.

## 0.4.0 (2026-10-08)

- fix: preserve native result bounds and refresh selected model limits (3f0152d)
- fix: bound agent tool results and derive model checkpoint budgets (258d29b)
- chore: refresh locks to latest published dependencies (856e4fe)
- Isolate schema fault fixtures with cancellation-safe database cleanup (a5f2d60)
- build: rebuild bundles from source (5d400b0)
- Resolve @wippy-fe packages to the newest versions and rebuild the CRM UI bundle (959e120)
- Declare ES2022 target and lib in the CRM UI tsconfig (5017d4d)
- chore: refresh locks to latest published dependencies (db7ca29)
- Gate the CRM System tab by the schema administration endpoint (63033cb)
- Declare platform Members defaults for module access requirements (6f216e4)
- feat(crm): declare selectable module access policy (09c7101)
- fix(crm): preserve component-id alongside Workspace entry-id (69ce970)
- test: refresh the harness to current Hub dependencies (d26aa9e)
- test: resolve CRM harness against fresh local modules (23cc9ac)
- Open the selected CRM entry in Workspace manage views (1183854)
- chore(release): synchronize published Hub versions and baseline (4b63456)

## 0.3.10

Current published Hub version.
