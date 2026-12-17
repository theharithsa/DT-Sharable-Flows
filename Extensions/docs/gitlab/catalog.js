const data = {
  "rows": [
    [
      "Platform engineer",
      "Connected WebSocket clients",
      "Check for mass disconnects after a rollout.",
      "gitlab.action_cable_active_connections",
      "Gauge",
      "action_cable",
      "action_cable_active_connections",
      "gauge",
      "Count",
      "gitlab.server_mode",
      "",
      "action_cable_active_connections"
    ],
    [
      "Platform engineer",
      "Broadcasts to channels",
      "Compare fan-out traffic with outgoing bytes.",
      "gitlab.action_cable_broadcasts.count",
      "Count",
      "action_cable",
      "action_cable_broadcasts_total",
      "count",
      "Count",
      "gitlab.server_mode",
      "",
      "action_cable_broadcasts_total"
    ],
    [
      "Platform engineer",
      "Current pool size",
      "Check whether threads expand under load.",
      "gitlab.action_cable_pool_current_size",
      "Gauge",
      "action_cable",
      "action_cable_pool_current_size",
      "gauge",
      "Count",
      "gitlab.server_mode",
      "",
      "action_cable_pool_current_size"
    ],
    [
      "Platform engineer",
      "Peak pool size",
      "Compare peak demand with the thread ceiling.",
      "gitlab.action_cable_pool_largest_size",
      "Gauge",
      "action_cable",
      "action_cable_pool_largest_size",
      "gauge",
      "Count",
      "gitlab.server_mode",
      "",
      "action_cable_pool_largest_size"
    ],
    [
      "Platform engineer",
      "Maximum pool size",
      "Check for a limit when pending work grows.",
      "gitlab.action_cable_pool_max_size",
      "Gauge",
      "action_cable",
      "action_cable_pool_max_size",
      "gauge",
      "Count",
      "gitlab.server_mode",
      "",
      "action_cable_pool_max_size"
    ],
    [
      "Platform engineer",
      "Minimum pool size",
      "Assess idle thread overhead.",
      "gitlab.action_cable_pool_min_size",
      "Gauge",
      "action_cable",
      "action_cable_pool_min_size",
      "gauge",
      "Count",
      "gitlab.server_mode",
      "",
      "action_cable_pool_min_size"
    ],
    [
      "Platform engineer",
      "Tasks waiting for a thread",
      "Investigate delayed notifications.",
      "gitlab.action_cable_pool_pending_tasks",
      "Gauge",
      "action_cable",
      "action_cable_pool_pending_tasks",
      "gauge",
      "Count",
      "gitlab.server_mode",
      "",
      "action_cable_pool_pending_tasks"
    ],
    [
      "Platform engineer",
      "Tasks executed by the pool",
      "Compare successive readings against backlog growth.",
      "gitlab.action_cable_pool_tasks_total",
      "Gauge",
      "action_cable",
      "action_cable_pool_tasks_total",
      "gauge",
      "Count",
      "gitlab.server_mode",
      "Cumulative quantity mapped as a gauge. Watch for resets.",
      "action_cable_pool_tasks_total"
    ],
    [
      "Platform engineer",
      "Direct transmissions to one client",
      "Separate targeted traffic from broadcasts.",
      "gitlab.action_cable_single_client_transmissions.count",
      "Count",
      "action_cable",
      "action_cable_single_client_transmissions_total",
      "count",
      "Count",
      "gitlab.server_mode",
      "",
      "action_cable_single_client_transmissions_total"
    ],
    [
      "Platform engineer",
      "Accepted subscriptions",
      "Check recovery after reconnects.",
      "gitlab.action_cable_subscription_confirmations.count",
      "Count",
      "action_cable",
      "action_cable_subscription_confirmations_total",
      "count",
      "Count",
      "gitlab.server_mode",
      "",
      "action_cable_subscription_confirmations_total"
    ],
    [
      "Platform engineer",
      "Rejected subscriptions",
      "Compare with confirmations after permission changes.",
      "gitlab.action_cable_subscription_rejections.count",
      "Count",
      "action_cable",
      "action_cable_subscription_rejections_total",
      "count",
      "Count",
      "gitlab.server_mode",
      "",
      "action_cable_subscription_rejections_total"
    ],
    [
      "Platform engineer",
      "Bytes sent to clients",
      "Estimate WebSocket bandwidth during traffic spikes.",
      "gitlab.action_cable_transmitted_bytes.count",
      "Count",
      "action_cable",
      "action_cable_transmitted_bytes_total",
      "count",
      "Byte",
      "gitlab.operation, gitlab.channel",
      "",
      "action_cable_transmitted_bytes_total"
    ],
    [
      "Search engineer",
      "Items awaiting ActiveContext processing",
      "Identify which queue is falling behind.",
      "gitlab.active_context_queue_size",
      "Gauge",
      "action_cable",
      "active_context_queue_size",
      "gauge",
      "Count",
      "gitlab.queue_name, gitlab.shard",
      "",
      "active_context_queue_size"
    ],
    [
      "Audit and compliance lead",
      "Deliveries skipped while a destination circuit was open",
      "Estimate the scope of a delivery interruption.",
      "gitlab.audit_event_streaming_circuit_breaker_deliveries_skipped.count",
      "Count",
      "audit_streaming",
      "gitlab_audit_event_streaming_circuit_breaker_deliveries_skipped_total",
      "count",
      "Count",
      "gitlab.feature_category, gitlab.scope, gitlab.destination_category, gitlab.delivery_mode",
      "",
      "gitlab_audit_event_streaming_circuit_breaker_deliveries_skipped_total"
    ],
    [
      "Audit and compliance lead",
      "Times a destination circuit opened",
      "Identify repeatedly failing destinations.",
      "gitlab.audit_event_streaming_circuit_breaker.count",
      "Count",
      "audit_streaming",
      "gitlab_audit_event_streaming_circuit_breaker_total",
      "count",
      "Count",
      "gitlab.scope, gitlab.category",
      "",
      "gitlab_audit_event_streaming_circuit_breaker_total"
    ],
    [
      "Audit and compliance lead",
      "Audit delivery attempts by outcome",
      "Compare failed and successful deliveries by destination category.",
      "gitlab.audit_event_streaming_deliveries.count",
      "Count",
      "audit_streaming",
      "gitlab_audit_event_streaming_deliveries_total",
      "count",
      "Count",
      "gitlab.feature_category, gitlab.destination_category, gitlab.outcome, gitlab.error_category",
      "",
      "gitlab_audit_event_streaming_deliveries_total"
    ],
    [
      "Audit and compliance lead",
      "Time to deliver an audit event",
      "Identify slow receivers by outcome.",
      "gitlab.audit_event_streaming_delivery_duration_seconds_sum.count",
      "Sum",
      "audit_streaming",
      "gitlab_audit_event_streaming_delivery_duration_seconds_sum",
      "count",
      "Unspecified",
      "gitlab.feature_category, gitlab.destination_category, gitlab.outcome",
      "",
      "gitlab_audit_event_streaming_delivery_duration_seconds"
    ],
    [
      "Audit and compliance lead",
      "Time to deliver an audit event",
      "Identify slow receivers by outcome.",
      "gitlab.audit_event_streaming_delivery_duration_seconds_samples.count",
      "Samples",
      "audit_streaming",
      "gitlab_audit_event_streaming_delivery_duration_seconds_count",
      "count",
      "Count",
      "gitlab.feature_category, gitlab.destination_category, gitlab.outcome",
      "",
      "gitlab_audit_event_streaming_delivery_duration_seconds"
    ],
    [
      "Audit and compliance lead",
      "Message age at fetch, including retries",
      "Check whether repeated attempts hide an old backlog.",
      "gitlab.audit_event_streaming_nats_consumer_fetch_lag_seconds_sum.count",
      "Sum",
      "audit_streaming",
      "gitlab_audit_event_streaming_nats_consumer_fetch_lag_seconds_sum",
      "count",
      "Second",
      "gitlab.feature_category, gitlab.redelivered",
      "",
      "gitlab_audit_event_streaming_nats_consumer_fetch_lag_seconds"
    ],
    [
      "Audit and compliance lead",
      "Message age at fetch, including retries",
      "Check whether repeated attempts hide an old backlog.",
      "gitlab.audit_event_streaming_nats_consumer_fetch_lag_seconds_samples.count",
      "Samples",
      "audit_streaming",
      "gitlab_audit_event_streaming_nats_consumer_fetch_lag_seconds_count",
      "count",
      "Count",
      "gitlab.feature_category, gitlab.redelivered",
      "",
      "gitlab_audit_event_streaming_nats_consumer_fetch_lag_seconds"
    ],
    [
      "Audit and compliance lead",
      "Time from publication to dispatch",
      "Measure delay before downstream delivery.",
      "gitlab.audit_event_streaming_nats_consumer_lag_seconds_sum.count",
      "Sum",
      "audit_streaming",
      "gitlab_audit_event_streaming_nats_consumer_lag_seconds_sum",
      "count",
      "Second",
      "gitlab.feature_category",
      "",
      "gitlab_audit_event_streaming_nats_consumer_lag_seconds"
    ],
    [
      "Audit and compliance lead",
      "Time from publication to dispatch",
      "Measure delay before downstream delivery.",
      "gitlab.audit_event_streaming_nats_consumer_lag_seconds_samples.count",
      "Samples",
      "audit_streaming",
      "gitlab_audit_event_streaming_nats_consumer_lag_seconds_count",
      "count",
      "Count",
      "gitlab.feature_category",
      "",
      "gitlab_audit_event_streaming_nats_consumer_lag_seconds"
    ],
    [
      "Audit and compliance lead",
      "Consumer drains aborted when NATS was unreachable",
      "Investigate broker connectivity during gaps.",
      "gitlab.audit_event_streaming_nats_consumer_unreachable.count",
      "Count",
      "audit_streaming",
      "gitlab_audit_event_streaming_nats_consumer_unreachable_total",
      "count",
      "Count",
      "gitlab.feature_category",
      "",
      "gitlab_audit_event_streaming_nats_consumer_unreachable_total"
    ],
    [
      "Audit and compliance lead",
      "Destination dispatch errors",
      "Use delivery outcomes for new dashboards because this series is deprecated.",
      "gitlab.audit_event_streaming_nats_dispatch_destination_error.count",
      "Count",
      "audit_streaming",
      "gitlab_audit_event_streaming_nats_dispatch_destination_error_total",
      "count",
      "Count",
      "gitlab.feature_category",
      "Deprecated in GitLab 19.6.",
      "gitlab_audit_event_streaming_nats_dispatch_destination_error_total"
    ],
    [
      "Audit and compliance lead",
      "Messages that exhausted delivery attempts",
      "Identify events that may need replay.",
      "gitlab.audit_event_streaming_nats_max_deliveries.count",
      "Count",
      "audit_streaming",
      "gitlab_audit_event_streaming_nats_max_deliveries_total",
      "count",
      "Count",
      "gitlab.feature_category, gitlab.consumer",
      "",
      "gitlab_audit_event_streaming_nats_max_deliveries_total"
    ],
    [
      "Audit and compliance lead",
      "Events with permanent destination failures",
      "Check receiver configuration before retrying.",
      "gitlab.audit_event_streaming_nats_permanent_failure_events.count",
      "Count",
      "audit_streaming",
      "gitlab_audit_event_streaming_nats_permanent_failure_events_total",
      "count",
      "Count",
      "gitlab.feature_category, gitlab.destination_category, gitlab.error_category",
      "",
      "gitlab_audit_event_streaming_nats_permanent_failure_events_total"
    ],
    [
      "Audit and compliance lead",
      "Time to publish to NATS",
      "Isolate broker delays from receiver delays.",
      "gitlab.audit_event_streaming_nats_publish_duration_seconds_sum.count",
      "Sum",
      "audit_streaming",
      "gitlab_audit_event_streaming_nats_publish_duration_seconds_sum",
      "count",
      "Unspecified",
      "gitlab.feature_category",
      "",
      "gitlab_audit_event_streaming_nats_publish_duration_seconds"
    ],
    [
      "Audit and compliance lead",
      "Time to publish to NATS",
      "Isolate broker delays from receiver delays.",
      "gitlab.audit_event_streaming_nats_publish_duration_seconds_samples.count",
      "Samples",
      "audit_streaming",
      "gitlab_audit_event_streaming_nats_publish_duration_seconds_count",
      "count",
      "Count",
      "gitlab.feature_category",
      "",
      "gitlab_audit_event_streaming_nats_publish_duration_seconds"
    ],
    [
      "Audit and compliance lead",
      "Publishes diverted to Sidekiq",
      "Check fallback workload during broker degradation.",
      "gitlab.audit_event_streaming_nats_publish_fallback.count",
      "Count",
      "audit_streaming",
      "gitlab_audit_event_streaming_nats_publish_fallback_total",
      "count",
      "Count",
      "gitlab.feature_category",
      "",
      "gitlab_audit_event_streaming_nats_publish_fallback_total"
    ],
    [
      "Audit and compliance lead",
      "NATS publication activity",
      "Compare publishing volume with dispatch activity.",
      "gitlab.audit_event_streaming_nats_publish.count",
      "Count",
      "audit_streaming",
      "gitlab_audit_event_streaming_nats_publish_total",
      "count",
      "Count",
      "gitlab.feature_category",
      "",
      "gitlab_audit_event_streaming_nats_publish_total"
    ],
    [
      "Audit and compliance lead",
      "Repeat sends skipped for destinations that already accepted an event",
      "Check retry deduplication before treating skips as losses.",
      "gitlab.audit_event_streaming_nats_redelivery_skipped_events.count",
      "Count",
      "audit_streaming",
      "gitlab_audit_event_streaming_nats_redelivery_skipped_events_total",
      "count",
      "Count",
      "gitlab.feature_category, gitlab.destination_category",
      "",
      "gitlab_audit_event_streaming_nats_redelivery_skipped_events_total"
    ],
    [
      "Audit and compliance lead",
      "Batches dispatched within the lag target",
      "Divide by eligible batches to assess timeliness.",
      "gitlab.sli_audit_event_streaming_nats_dispatch_apdex_success.count",
      "Count",
      "audit_streaming",
      "gitlab_sli_audit_event_streaming_nats_dispatch_apdex_success_total",
      "count",
      "Count",
      "gitlab.feature_category",
      "",
      "gitlab_sli_audit_event_streaming_nats_dispatch_apdex_success_total"
    ],
    [
      "Audit and compliance lead",
      "Batches evaluated for dispatch timeliness",
      "Check sample volume behind the compliance percentage.",
      "gitlab.sli_audit_event_streaming_nats_dispatch_apdex.count",
      "Count",
      "audit_streaming",
      "gitlab_sli_audit_event_streaming_nats_dispatch_apdex_total",
      "count",
      "Count",
      "gitlab.feature_category",
      "",
      "gitlab_sli_audit_event_streaming_nats_dispatch_apdex_total"
    ],
    [
      "Audit and compliance lead",
      "Dispatch errors",
      "Compare with total dispatches to estimate the error share.",
      "gitlab.sli_audit_event_streaming_nats_dispatch_error.count",
      "Count",
      "audit_streaming",
      "gitlab_sli_audit_event_streaming_nats_dispatch_error_total",
      "count",
      "Count",
      "gitlab.feature_category",
      "",
      "gitlab_sli_audit_event_streaming_nats_dispatch_error_total"
    ],
    [
      "Audit and compliance lead",
      "Dispatches covered by the reliability indicator",
      "Establish the denominator for dispatch errors.",
      "gitlab.sli_audit_event_streaming_nats_dispatch.count",
      "Count",
      "audit_streaming",
      "gitlab_sli_audit_event_streaming_nats_dispatch_total",
      "count",
      "Count",
      "gitlab.feature_category",
      "",
      "gitlab_sli_audit_event_streaming_nats_dispatch_total"
    ],
    [
      "Application engineer",
      "Git reference cache operations",
      "Check branch and tag cache activity after pushes.",
      "gitlab.ref_cache_operations.count",
      "Count",
      "cache",
      "gitlab_ref_cache_operations_total",
      "count",
      "Count",
      "gitlab.operation, gitlab.ref_type, gitlab.status",
      "",
      "gitlab_ref_cache_operations_total"
    ],
    [
      "Application engineer",
      "Changes to whether cached refs can be trusted",
      "Look for repeated revocations that force fresh reads.",
      "gitlab.ref_cache_trust_events.count",
      "Count",
      "cache",
      "gitlab_ref_cache_trust_events_total",
      "count",
      "Count",
      "gitlab.ref_type, gitlab.event",
      "",
      "gitlab_ref_cache_trust_events_total"
    ],
    [
      "Application engineer",
      "Rails cache calls",
      "Normalize cache time by call volume.",
      "gitlab.transaction_cache_count.count",
      "Count",
      "cache",
      "gitlab_transaction_cache_count_total",
      "count",
      "Count",
      "None",
      "",
      "gitlab_transaction_cache_count_total"
    ],
    [
      "Application engineer",
      "Combined seconds spent on Rails cache calls",
      "Divide by calls to detect slower cache access.",
      "gitlab.transaction_cache_duration.count",
      "Count",
      "cache",
      "gitlab_transaction_cache_duration_total",
      "count",
      "Second",
      "None",
      "",
      "gitlab_transaction_cache_duration_total"
    ],
    [
      "Application engineer",
      "Cached replies reporting no job available",
      "Check how often runner polls reuse empty results.",
      "gitlab.transaction_event_build_not_found_cached.count",
      "Count",
      "cache",
      "gitlab_transaction_event_build_not_found_cached_total",
      "count",
      "Count",
      "None",
      "",
      "gitlab_transaction_event_build_not_found_cached_total"
    ],
    [
      "Application engineer",
      "ETag cache hits",
      "Measure reuse after enabling conditional requests.",
      "gitlab.transaction_event_etag_caching_cache_hit.count",
      "Count",
      "cache",
      "gitlab_transaction_event_etag_caching_cache_hit_total",
      "count",
      "Count",
      "gitlab.endpoint",
      "",
      "gitlab_transaction_event_etag_caching_cache_hit_total"
    ],
    [
      "Application engineer",
      "Objects cached during web requests",
      "Identify actions caching unusually many objects.",
      "gitlab.cached_object_operations.count",
      "Count",
      "cache_detailed",
      "cached_object_operations_total",
      "count",
      "Count",
      "gitlab.controller, gitlab.action, gitlab.endpoint_id",
      "Detailed labels can increase series count.",
      "cached_object_operations_total"
    ],
    [
      "Application engineer",
      "Unsuccessful cache reads",
      "Compare with database load after a cache flush.",
      "gitlab.cache_misses.count",
      "Count",
      "cache_detailed",
      "gitlab_cache_misses_total",
      "count",
      "Count",
      "gitlab.controller, gitlab.action, gitlab.store, gitlab.endpoint_id",
      "Detailed labels can increase series count.",
      "gitlab_cache_misses_total"
    ],
    [
      "Application engineer",
      "Time per cache operation",
      "Identify slow reads or writes.",
      "gitlab.cache_operation_duration_seconds_sum.count",
      "Sum",
      "cache_detailed",
      "gitlab_cache_operation_duration_seconds_sum",
      "count",
      "Unspecified",
      "gitlab.operation, gitlab.store, gitlab.endpoint_id",
      "Detailed labels can increase series count.",
      "gitlab_cache_operation_duration_seconds"
    ],
    [
      "Application engineer",
      "Time per cache operation",
      "Identify slow reads or writes.",
      "gitlab.cache_operation_duration_seconds_samples.count",
      "Samples",
      "cache_detailed",
      "gitlab_cache_operation_duration_seconds_count",
      "count",
      "Count",
      "gitlab.operation, gitlab.store, gitlab.endpoint_id",
      "Detailed labels can increase series count.",
      "gitlab_cache_operation_duration_seconds"
    ],
    [
      "Application engineer",
      "Cache operations by category",
      "Check whether a traffic spike is read or write heavy.",
      "gitlab.cache_operations.count",
      "Count",
      "cache_detailed",
      "gitlab_cache_operations_total",
      "count",
      "Count",
      "gitlab.controller, gitlab.action, gitlab.operation, gitlab.store, gitlab.endpoint_id",
      "Detailed labels can increase series count.",
      "gitlab_cache_operations_total"
    ],
    [
      "Application engineer",
      "Keys requested per multi-key read",
      "Identify oversized batches.",
      "gitlab.cache_read_multikey_count_sum.count",
      "Sum",
      "cache_detailed",
      "gitlab_cache_read_multikey_count_sum",
      "count",
      "Unspecified",
      "gitlab.controller, gitlab.action, gitlab.store, gitlab.endpoint_id",
      "Detailed labels can increase series count.",
      "gitlab_cache_read_multikey_count"
    ],
    [
      "Application engineer",
      "Keys requested per multi-key read",
      "Identify oversized batches.",
      "gitlab.cache_read_multikey_count_samples.count",
      "Samples",
      "cache_detailed",
      "gitlab_cache_read_multikey_count_count",
      "count",
      "Count",
      "gitlab.controller, gitlab.action, gitlab.store, gitlab.endpoint_id",
      "Detailed labels can increase series count.",
      "gitlab_cache_read_multikey_count"
    ],
    [
      "Application engineer",
      "Time to decorate cached diff highlights",
      "Check why cached diffs still load slowly.",
      "gitlab.diffs_highlight_cache_decorate_real_duration_seconds_sum.count",
      "Sum",
      "cache_detailed",
      "gitlab_diffs_highlight_cache_decorate_real_duration_seconds_sum",
      "count",
      "Unspecified",
      "gitlab.controller, gitlab.action, gitlab.endpoint_id",
      "Detailed labels can increase series count.",
      "gitlab_diffs_highlight_cache_decorate_real_duration_seconds"
    ],
    [
      "Application engineer",
      "Time to decorate cached diff highlights",
      "Check why cached diffs still load slowly.",
      "gitlab.diffs_highlight_cache_decorate_real_duration_seconds_samples.count",
      "Samples",
      "cache_detailed",
      "gitlab_diffs_highlight_cache_decorate_real_duration_seconds_count",
      "count",
      "Count",
      "gitlab.controller, gitlab.action, gitlab.endpoint_id",
      "Detailed labels can increase series count.",
      "gitlab_diffs_highlight_cache_decorate_real_duration_seconds"
    ],
    [
      "Application engineer",
      "Time to write diff cache entries",
      "Investigate slow first views of large changes.",
      "gitlab.diffs_write_cache_real_duration_seconds_sum.count",
      "Sum",
      "cache_detailed",
      "gitlab_diffs_write_cache_real_duration_seconds_sum",
      "count",
      "Unspecified",
      "gitlab.controller, gitlab.action, gitlab.endpoint_id",
      "Detailed labels can increase series count.",
      "gitlab_diffs_write_cache_real_duration_seconds"
    ],
    [
      "Application engineer",
      "Time to write diff cache entries",
      "Investigate slow first views of large changes.",
      "gitlab.diffs_write_cache_real_duration_seconds_samples.count",
      "Samples",
      "cache_detailed",
      "gitlab_diffs_write_cache_real_duration_seconds_count",
      "count",
      "Count",
      "gitlab.controller, gitlab.action, gitlab.endpoint_id",
      "Detailed labels can increase series count.",
      "gitlab_diffs_write_cache_real_duration_seconds"
    ],
    [
      "Application engineer",
      "Time to render an object without caching",
      "Estimate the cost of cache misses.",
      "gitlab.presentable_object_cacheless_render_real_duration_seconds_sum.count",
      "Sum",
      "cache_detailed",
      "gitlab_presentable_object_cacheless_render_real_duration_seconds_sum",
      "count",
      "Unspecified",
      "gitlab.controller, gitlab.action, gitlab.endpoint_id",
      "Detailed labels can increase series count.",
      "gitlab_presentable_object_cacheless_render_real_duration_seconds"
    ],
    [
      "Application engineer",
      "Time to render an object without caching",
      "Estimate the cost of cache misses.",
      "gitlab.presentable_object_cacheless_render_real_duration_seconds_samples.count",
      "Samples",
      "cache_detailed",
      "gitlab_presentable_object_cacheless_render_real_duration_seconds_count",
      "count",
      "Count",
      "gitlab.controller, gitlab.action, gitlab.endpoint_id",
      "Detailed labels can increase series count.",
      "gitlab_presentable_object_cacheless_render_real_duration_seconds"
    ],
    [
      "Application engineer",
      "Rails cache read hits",
      "Divide hits by hits plus misses to measure reuse.",
      "gitlab.transaction_cache_read_hit_count.count",
      "Count",
      "cache_detailed",
      "gitlab_transaction_cache_read_hit_count_total",
      "count",
      "Count",
      "gitlab.controller, gitlab.action, gitlab.store, gitlab.endpoint_id",
      "Detailed labels can increase series count.",
      "gitlab_transaction_cache_read_hit_count_total"
    ],
    [
      "Application engineer",
      "Rails cache read misses",
      "Look for cold caches after releases.",
      "gitlab.transaction_cache_read_miss_count.count",
      "Count",
      "cache_detailed",
      "gitlab_transaction_cache_read_miss_count_total",
      "count",
      "Count",
      "gitlab.controller, gitlab.action, gitlab.store, gitlab.endpoint_id",
      "Detailed labels can increase series count.",
      "gitlab_transaction_cache_read_miss_count_total"
    ],
    [
      "Application engineer",
      "Time to generate Redis cache content",
      "Identify expensive rebuilds after expiry.",
      "gitlab.redis_cache_generation_duration_seconds_sum.count",
      "Sum",
      "cache_detailed",
      "redis_cache_generation_duration_seconds_sum",
      "count",
      "Unspecified",
      "gitlab.cache_hit, gitlab.cache_identifier, gitlab.feature_category, gitlab.backing_resource",
      "Detailed labels can increase series count.",
      "redis_cache_generation_duration_seconds"
    ],
    [
      "Application engineer",
      "Time to generate Redis cache content",
      "Identify expensive rebuilds after expiry.",
      "gitlab.redis_cache_generation_duration_seconds_samples.count",
      "Samples",
      "cache_detailed",
      "redis_cache_generation_duration_seconds_count",
      "count",
      "Count",
      "gitlab.cache_hit, gitlab.cache_identifier, gitlab.feature_category, gitlab.backing_resource",
      "Detailed labels can increase series count.",
      "redis_cache_generation_duration_seconds"
    ],
    [
      "Application engineer",
      "Redis hits and misses",
      "Compare cache effectiveness across operation types.",
      "gitlab.redis_hit_miss_operations.count",
      "Count",
      "cache_detailed",
      "redis_hit_miss_operations_total",
      "count",
      "Count",
      "gitlab.cache_hit, gitlab.cache_identifier, gitlab.feature_category, gitlab.backing_resource",
      "Detailed labels can increase series count.",
      "redis_hit_miss_operations_total"
    ],
    [
      "GitLab administrator",
      "Unclassified Artifact Central billing responses",
      "Investigate unexpected usage decisions.",
      "gitlab.artifact_registry_billing_driver_resolve_unknown.count",
      "Count",
      "ci",
      "artifact_registry_billing_driver_resolve_unknown_total",
      "count",
      "Count",
      "gitlab.mode, gitlab.status, gitlab.block_reason",
      "",
      "artifact_registry_billing_driver_resolve_unknown_total"
    ],
    [
      "GitLab administrator",
      "Billing driver runs",
      "Check whether reconciliation still runs.",
      "gitlab.artifact_registry_billing_driver_runs.count",
      "Count",
      "ci",
      "artifact_registry_billing_driver_runs_total",
      "count",
      "Count",
      "gitlab.faulted",
      "",
      "artifact_registry_billing_driver_runs_total"
    ],
    [
      "CI/CD engineer",
      "Completed Auto DevOps pipelines",
      "Compare outcomes after a template change.",
      "gitlab.auto_devops_pipelines_completed.count",
      "Count",
      "ci",
      "auto_devops_pipelines_completed_total",
      "count",
      "Count",
      "gitlab.status",
      "",
      "auto_devops_pipelines_completed_total"
    ],
    [
      "CI/CD engineer",
      "Time to parse CI reports",
      "Investigate delays after tests finish.",
      "gitlab.ci_report_parser_duration_seconds_sum.count",
      "Sum",
      "ci",
      "ci_report_parser_duration_seconds_sum",
      "count",
      "Unspecified",
      "gitlab.parser",
      "",
      "ci_report_parser_duration_seconds"
    ],
    [
      "CI/CD engineer",
      "Time to parse CI reports",
      "Investigate delays after tests finish.",
      "gitlab.ci_report_parser_duration_seconds_samples.count",
      "Samples",
      "ci",
      "ci_report_parser_duration_seconds_count",
      "count",
      "Count",
      "gitlab.parser",
      "",
      "ci_report_parser_duration_seconds"
    ],
    [
      "CI/CD engineer",
      "Active job count sampled at pipeline creation",
      "Compare pipeline startup under different loads.",
      "gitlab.ci_active_jobs_sum.count",
      "Sum",
      "ci",
      "gitlab_ci_active_jobs_sum",
      "count",
      "Unspecified",
      "None",
      "",
      "gitlab_ci_active_jobs"
    ],
    [
      "CI/CD engineer",
      "Active job count sampled at pipeline creation",
      "Compare pipeline startup under different loads.",
      "gitlab.ci_active_jobs_samples.count",
      "Samples",
      "ci",
      "gitlab_ci_active_jobs_count",
      "count",
      "Count",
      "None",
      "",
      "gitlab_ci_active_jobs"
    ],
    [
      "CI/CD engineer",
      "Registry pull credentials issued or skipped",
      "Investigate missing credentials in job payloads.",
      "gitlab.ci_artifact_central_pull_credentials.count",
      "Count",
      "ci",
      "gitlab_ci_artifact_central_pull_credentials_total",
      "count",
      "Count",
      "gitlab.result, gitlab.reason",
      "",
      "gitlab_ci_artifact_central_pull_credentials_total"
    ],
    [
      "CI/CD engineer",
      "Commit cache reads for job hooks",
      "Check for repeated misses during hook bursts.",
      "gitlab.ci_build_hook_commit_cache_reads.count",
      "Count",
      "ci",
      "gitlab_ci_build_hook_commit_cache_reads_total",
      "count",
      "Count",
      "gitlab.result",
      "",
      "gitlab_ci_build_hook_commit_cache_reads_total"
    ],
    [
      "CI/CD engineer",
      "Job log errors",
      "Investigate missing or incomplete job output.",
      "gitlab.ci_build_trace_errors.count",
      "Count",
      "ci",
      "gitlab_ci_build_trace_errors_total",
      "count",
      "Count",
      "gitlab.error_reason",
      "",
      "gitlab_ci_build_trace_errors_total"
    ],
    [
      "CI/CD engineer",
      "Jobs currently in the CI queue",
      "Check for sustained backlog alongside runner activity.",
      "gitlab.ci_current_queue_size",
      "Gauge",
      "ci",
      "gitlab_ci_current_queue_size",
      "gauge",
      "Count",
      "None",
      "Verify queue instrumentation and feature flags for your version.",
      "gitlab_ci_current_queue_size"
    ],
    [
      "CI/CD engineer",
      "Job failures by reason",
      "Separate runner problems from script failures.",
      "gitlab.ci_job_failure_reasons.count",
      "Count",
      "ci",
      "gitlab_ci_job_failure_reasons",
      "count",
      "Count",
      "gitlab.reason, gitlab.runner_type",
      "",
      "gitlab_ci_job_failure_reasons"
    ],
    [
      "CI/CD engineer",
      "Rejected job token authorizations",
      "Check cross-project access rules after permission changes.",
      "gitlab.ci_job_token_authorization_failures.count",
      "Count",
      "ci",
      "gitlab_ci_job_token_authorization_failures",
      "count",
      "Count",
      "gitlab.same_root_ancestor",
      "",
      "gitlab_ci_job_token_authorization_failures"
    ],
    [
      "CI/CD engineer",
      "Inbound accesses using job tokens",
      "Review changes in token-based access volume.",
      "gitlab.ci_job_token_inbound_access.count",
      "Count",
      "ci",
      "gitlab_ci_job_token_inbound_access",
      "count",
      "Count",
      "None",
      "",
      "gitlab_ci_job_token_inbound_access"
    ],
    [
      "CI/CD engineer",
      "Time to assemble scoped job variables",
      "Check whether variable expansion delays pipeline setup.",
      "gitlab.ci_pipeline_builder_scoped_variables_duration_sum.count",
      "Sum",
      "ci",
      "gitlab_ci_pipeline_builder_scoped_variables_duration_sum",
      "count",
      "Unspecified",
      "None",
      "",
      "gitlab_ci_pipeline_builder_scoped_variables_duration"
    ],
    [
      "CI/CD engineer",
      "Time to assemble scoped job variables",
      "Check whether variable expansion delays pipeline setup.",
      "gitlab.ci_pipeline_builder_scoped_variables_duration_samples.count",
      "Samples",
      "ci",
      "gitlab_ci_pipeline_builder_scoped_variables_duration_count",
      "count",
      "Count",
      "None",
      "",
      "gitlab_ci_pipeline_builder_scoped_variables_duration"
    ],
    [
      "CI/CD engineer",
      "Time to create a pipeline",
      "Compare startup before and after CI configuration changes.",
      "gitlab.ci_pipeline_creation_duration_seconds_sum.count",
      "Sum",
      "ci",
      "gitlab_ci_pipeline_creation_duration_seconds_sum",
      "count",
      "Unspecified",
      "gitlab.gitlab",
      "",
      "gitlab_ci_pipeline_creation_duration_seconds"
    ],
    [
      "CI/CD engineer",
      "Time to create a pipeline",
      "Compare startup before and after CI configuration changes.",
      "gitlab.ci_pipeline_creation_duration_seconds_samples.count",
      "Samples",
      "ci",
      "gitlab_ci_pipeline_creation_duration_seconds_count",
      "count",
      "Count",
      "gitlab.gitlab",
      "",
      "gitlab_ci_pipeline_creation_duration_seconds"
    ],
    [
      "CI/CD engineer",
      "Pipeline failures by reason",
      "Prioritize the most frequent pipeline failure class.",
      "gitlab.ci_pipeline_failure_reasons.count",
      "Count",
      "ci",
      "gitlab_ci_pipeline_failure_reasons",
      "count",
      "Count",
      "gitlab.reason",
      "",
      "gitlab_ci_pipeline_failure_reasons"
    ],
    [
      "CI/CD engineer",
      "Time to process pipeline security policies",
      "Isolate policy evaluation overhead in slow builds.",
      "gitlab.ci_pipeline_security_orchestration_policy_processing_duration_seconds_sum.count",
      "Sum",
      "ci",
      "gitlab_ci_pipeline_security_orchestration_policy_processing_duration_seconds_sum",
      "count",
      "Unspecified",
      "None",
      "",
      "gitlab_ci_pipeline_security_orchestration_policy_processing_duration_seconds"
    ],
    [
      "CI/CD engineer",
      "Time to process pipeline security policies",
      "Isolate policy evaluation overhead in slow builds.",
      "gitlab.ci_pipeline_security_orchestration_policy_processing_duration_seconds_samples.count",
      "Samples",
      "ci",
      "gitlab_ci_pipeline_security_orchestration_policy_processing_duration_seconds_count",
      "count",
      "Count",
      "None",
      "",
      "gitlab_ci_pipeline_security_orchestration_policy_processing_duration_seconds"
    ],
    [
      "CI/CD engineer",
      "Jobs per pipeline",
      "Estimate runner demand after expanding a build matrix.",
      "gitlab.ci_pipeline_size_builds_sum.count",
      "Sum",
      "ci",
      "gitlab_ci_pipeline_size_builds_sum",
      "count",
      "Unspecified",
      "gitlab.source",
      "",
      "gitlab_ci_pipeline_size_builds"
    ],
    [
      "CI/CD engineer",
      "Jobs per pipeline",
      "Estimate runner demand after expanding a build matrix.",
      "gitlab.ci_pipeline_size_builds_samples.count",
      "Samples",
      "ci",
      "gitlab_ci_pipeline_size_builds_count",
      "count",
      "Count",
      "gitlab.source",
      "",
      "gitlab_ci_pipeline_size_builds"
    ],
    [
      "CI/CD engineer",
      "Elapsed time until a pipeline finishes",
      "Check delivery feedback time after changing parallelism.",
      "gitlab.ci_pipeline_time_to_finished_seconds_sum.count",
      "Sum",
      "ci",
      "gitlab_ci_pipeline_time_to_finished_seconds_sum",
      "count",
      "Second",
      "gitlab.source, gitlab.status",
      "",
      "gitlab_ci_pipeline_time_to_finished_seconds"
    ],
    [
      "CI/CD engineer",
      "Elapsed time until a pipeline finishes",
      "Check delivery feedback time after changing parallelism.",
      "gitlab.ci_pipeline_time_to_finished_seconds_samples.count",
      "Samples",
      "ci",
      "gitlab_ci_pipeline_time_to_finished_seconds_count",
      "count",
      "Count",
      "gitlab.source, gitlab.status",
      "",
      "gitlab_ci_pipeline_time_to_finished_seconds"
    ],
    [
      "CI/CD engineer",
      "CI queue depth observed during scheduling",
      "Check how far scheduling has to search for work.",
      "gitlab.ci_queue_depth_total_sum.count",
      "Sum",
      "ci",
      "gitlab_ci_queue_depth_total_sum",
      "count",
      "Unspecified",
      "None",
      "Verify queue instrumentation and feature flags for your version.",
      "gitlab_ci_queue_depth_total"
    ],
    [
      "CI/CD engineer",
      "CI queue depth observed during scheduling",
      "Check how far scheduling has to search for work.",
      "gitlab.ci_queue_depth_total_samples.count",
      "Samples",
      "ci",
      "gitlab_ci_queue_depth_total_count",
      "count",
      "Count",
      "None",
      "Verify queue instrumentation and feature flags for your version.",
      "gitlab_ci_queue_depth_total"
    ],
    [
      "CI/CD engineer",
      "Time per queue iteration",
      "Identify slow loops in job selection.",
      "gitlab.ci_queue_iteration_duration_seconds_sum.count",
      "Sum",
      "ci",
      "gitlab_ci_queue_iteration_duration_seconds_sum",
      "count",
      "Unspecified",
      "None",
      "Verify queue instrumentation and feature flags for your version.",
      "gitlab_ci_queue_iteration_duration_seconds"
    ],
    [
      "CI/CD engineer",
      "Time per queue iteration",
      "Identify slow loops in job selection.",
      "gitlab.ci_queue_iteration_duration_seconds_samples.count",
      "Samples",
      "ci",
      "gitlab_ci_queue_iteration_duration_seconds_count",
      "count",
      "Count",
      "None",
      "Verify queue instrumentation and feature flags for your version.",
      "gitlab_ci_queue_iteration_duration_seconds"
    ],
    [
      "CI/CD engineer",
      "Queue operations",
      "Check for excessive scheduling activity per assignment.",
      "gitlab.ci_queue_operations.count",
      "Count",
      "ci",
      "gitlab_ci_queue_operations_total",
      "count",
      "Count",
      "None",
      "",
      "gitlab_ci_queue_operations_total"
    ],
    [
      "CI/CD engineer",
      "Time spent retrieving work from the queue",
      "Investigate slow runner polling responses.",
      "gitlab.ci_queue_retrieval_duration_seconds_sum.count",
      "Sum",
      "ci",
      "gitlab_ci_queue_retrieval_duration_seconds_sum",
      "count",
      "Unspecified",
      "None",
      "Verify queue instrumentation and feature flags for your version.",
      "gitlab_ci_queue_retrieval_duration_seconds"
    ],
    [
      "CI/CD engineer",
      "Time spent retrieving work from the queue",
      "Investigate slow runner polling responses.",
      "gitlab.ci_queue_retrieval_duration_seconds_samples.count",
      "Samples",
      "ci",
      "gitlab_ci_queue_retrieval_duration_seconds_count",
      "count",
      "Count",
      "None",
      "Verify queue instrumentation and feature flags for your version.",
      "gitlab_ci_queue_retrieval_duration_seconds"
    ],
    [
      "CI/CD engineer",
      "Queue size sampled during scheduling",
      "Compare typical queue size with the current snapshot.",
      "gitlab.ci_queue_size_total_sum.count",
      "Sum",
      "ci",
      "gitlab_ci_queue_size_total_sum",
      "count",
      "Unspecified",
      "None",
      "Verify queue instrumentation and feature flags for your version.",
      "gitlab_ci_queue_size_total"
    ],
    [
      "CI/CD engineer",
      "Queue size sampled during scheduling",
      "Compare typical queue size with the current snapshot.",
      "gitlab.ci_queue_size_total_samples.count",
      "Samples",
      "ci",
      "gitlab_ci_queue_size_total_count",
      "count",
      "Count",
      "None",
      "Verify queue instrumentation and feature flags for your version.",
      "gitlab_ci_queue_size_total"
    ],
    [
      "CI/CD engineer",
      "Failed runner authentications",
      "Check for expired or rotated runner credentials.",
      "gitlab.ci_runner_authentication_failure.count",
      "Count",
      "ci",
      "gitlab_ci_runner_authentication_failure_total",
      "count",
      "Count",
      "None",
      "",
      "gitlab_ci_runner_authentication_failure_total"
    ],
    [
      "CI/CD engineer",
      "Successful runner authentications",
      "Confirm recovery after credential rotation.",
      "gitlab.ci_runner_authentication_success.count",
      "Count",
      "ci",
      "gitlab_ci_runner_authentication_success_total",
      "count",
      "Count",
      "gitlab.type",
      "",
      "gitlab_ci_runner_authentication_success_total"
    ],
    [
      "CI/CD engineer",
      "Job log bytes transferred",
      "Identify growing log traffic after enabling verbose output.",
      "gitlab.ci_trace_bytes.count",
      "Count",
      "ci",
      "gitlab_ci_trace_bytes_total",
      "count",
      "Byte",
      "None",
      "",
      "gitlab_ci_trace_bytes_total"
    ],
    [
      "CI/CD engineer",
      "Time to finalize job logs",
      "Investigate delays in making completed logs available.",
      "gitlab.ci_trace_finalize_duration_seconds_sum.count",
      "Sum",
      "ci",
      "gitlab_ci_trace_finalize_duration_seconds_sum",
      "count",
      "Unspecified",
      "None",
      "",
      "gitlab_ci_trace_finalize_duration_seconds"
    ],
    [
      "CI/CD engineer",
      "Time to finalize job logs",
      "Investigate delays in making completed logs available.",
      "gitlab.ci_trace_finalize_duration_seconds_samples.count",
      "Samples",
      "ci",
      "gitlab_ci_trace_finalize_duration_seconds_count",
      "count",
      "Count",
      "None",
      "",
      "gitlab_ci_trace_finalize_duration_seconds"
    ],
    [
      "CI/CD engineer",
      "Job log operations",
      "Compare operation volume with transferred bytes.",
      "gitlab.ci_trace_operations.count",
      "Count",
      "ci",
      "gitlab_ci_trace_operations_total",
      "count",
      "Count",
      "gitlab.operation",
      "",
      "gitlab_ci_trace_operations_total"
    ],
    [
      "CI/CD engineer",
      "Job queue request handling time",
      "Investigate slow queue requests independently of runner wait.",
      "gitlab.job_queue_duration_seconds_sum.count",
      "Sum",
      "ci",
      "job_queue_duration_seconds_sum",
      "count",
      "Unspecified",
      "None",
      "",
      "job_queue_duration_seconds"
    ],
    [
      "CI/CD engineer",
      "Job queue request handling time",
      "Investigate slow queue requests independently of runner wait.",
      "gitlab.job_queue_duration_seconds_samples.count",
      "Samples",
      "ci",
      "job_queue_duration_seconds_count",
      "count",
      "Count",
      "None",
      "",
      "job_queue_duration_seconds"
    ],
    [
      "CI/CD engineer",
      "Failed attempts to register a job",
      "Divide by registration attempts to measure assignment failures.",
      "gitlab.job_register_attempts_failed.count",
      "Count",
      "ci",
      "job_register_attempts_failed_total",
      "count",
      "Count",
      "None",
      "",
      "job_register_attempts_failed_total"
    ],
    [
      "CI/CD engineer",
      "Runner attempts to register jobs",
      "Check whether runners are attempting to pick up work.",
      "gitlab.job_register_attempts.count",
      "Count",
      "ci",
      "job_register_attempts_total",
      "count",
      "Count",
      "None",
      "",
      "job_register_attempts_total"
    ],
    [
      "CI/CD engineer",
      "Time to calculate pipeline graph links",
      "Identify expensive dependency graph construction.",
      "gitlab.pipeline_graph_link_calculation_duration_seconds_sum.count",
      "Sum",
      "ci",
      "pipeline_graph_link_calculation_duration_seconds_sum",
      "count",
      "Unspecified",
      "None",
      "",
      "pipeline_graph_link_calculation_duration_seconds"
    ],
    [
      "CI/CD engineer",
      "Time to calculate pipeline graph links",
      "Identify expensive dependency graph construction.",
      "gitlab.pipeline_graph_link_calculation_duration_seconds_samples.count",
      "Samples",
      "ci",
      "pipeline_graph_link_calculation_duration_seconds_count",
      "count",
      "Count",
      "None",
      "",
      "pipeline_graph_link_calculation_duration_seconds"
    ],
    [
      "CI/CD engineer",
      "Dependency links per job in a graph",
      "Check whether a change increased graph density.",
      "gitlab.pipeline_graph_links_per_job_ratio_sum.count",
      "Sum",
      "ci",
      "pipeline_graph_links_per_job_ratio_sum",
      "count",
      "Unspecified",
      "None",
      "",
      "pipeline_graph_links_per_job_ratio"
    ],
    [
      "CI/CD engineer",
      "Dependency links per job in a graph",
      "Check whether a change increased graph density.",
      "gitlab.pipeline_graph_links_per_job_ratio_samples.count",
      "Samples",
      "ci",
      "pipeline_graph_links_per_job_ratio_count",
      "count",
      "Count",
      "None",
      "",
      "pipeline_graph_links_per_job_ratio"
    ],
    [
      "CI/CD engineer",
      "Links per pipeline graph",
      "Compare dependency complexity with graph calculation time.",
      "gitlab.pipeline_graph_links_total_sum.count",
      "Sum",
      "ci",
      "pipeline_graph_links_total_sum",
      "count",
      "Unspecified",
      "None",
      "",
      "pipeline_graph_links_total"
    ],
    [
      "CI/CD engineer",
      "Links per pipeline graph",
      "Compare dependency complexity with graph calculation time.",
      "gitlab.pipeline_graph_links_total_samples.count",
      "Samples",
      "ci",
      "pipeline_graph_links_total_count",
      "count",
      "Count",
      "None",
      "",
      "pipeline_graph_links_total"
    ],
    [
      "CI/CD engineer",
      "Pipelines created",
      "Track incoming pipeline demand.",
      "gitlab.pipelines_created.count",
      "Count",
      "ci",
      "pipelines_created_total",
      "count",
      "Count",
      "gitlab.source, gitlab.partition_id",
      "",
      "pipelines_created_total"
    ],
    [
      "CI/CD engineer",
      "Pipelines finished",
      "Compare completions with starts over a sustained period.",
      "gitlab.pipelines_finished.count",
      "Count",
      "ci",
      "pipelines_finished_total",
      "count",
      "Count",
      "gitlab.source, gitlab.partition_id, gitlab.status",
      "",
      "pipelines_finished_total"
    ],
    [
      "Database engineer",
      "Deadlocks while synchronizing namespace traversal IDs",
      "Investigate competing namespace updates.",
      "gitlab.db_deadlock.count",
      "Count",
      "database",
      "db_deadlock",
      "count",
      "Count",
      "gitlab.source",
      "",
      "db_deadlock"
    ],
    [
      "Database engineer",
      "Available pool connections",
      "Check remaining capacity when requests slow down.",
      "gitlab.connection_pool_available_count",
      "Gauge",
      "database",
      "gitlab_connection_pool_available_count",
      "gauge",
      "Count",
      "None",
      "",
      "gitlab_connection_pool_available_count"
    ],
    [
      "Database engineer",
      "Pool size",
      "Compare with available connections during peak traffic.",
      "gitlab.connection_pool_size",
      "Gauge",
      "database",
      "gitlab_connection_pool_size",
      "gauge",
      "Count",
      "None",
      "",
      "gitlab_connection_pool_size"
    ],
    [
      "Database engineer",
      "Time per database transaction",
      "Investigate long transactions alongside lock waits.",
      "gitlab.database_transaction_seconds_sum.count",
      "Sum",
      "database",
      "gitlab_database_transaction_seconds_sum",
      "count",
      "Second",
      "None",
      "",
      "gitlab_database_transaction_seconds"
    ],
    [
      "Database engineer",
      "Time per database transaction",
      "Investigate long transactions alongside lock waits.",
      "gitlab.database_transaction_seconds_samples.count",
      "Samples",
      "database",
      "gitlab_database_transaction_seconds_count",
      "count",
      "Count",
      "None",
      "",
      "gitlab_database_transaction_seconds"
    ],
    [
      "Database engineer",
      "Time spent executing primary SQL",
      "Check whether the primary is slower than replicas.",
      "gitlab.sql_primary_duration_seconds_sum.count",
      "Sum",
      "database",
      "gitlab_sql_primary_duration_seconds_sum",
      "count",
      "Unspecified",
      "None",
      "Exact source name unconfirmed in the reference table. Check the exporter.",
      "gitlab_sql_primary_duration_seconds"
    ],
    [
      "Database engineer",
      "Time spent executing primary SQL",
      "Check whether the primary is slower than replicas.",
      "gitlab.sql_primary_duration_seconds_samples.count",
      "Samples",
      "database",
      "gitlab_sql_primary_duration_seconds_count",
      "count",
      "Count",
      "None",
      "Exact source name unconfirmed in the reference table. Check the exporter.",
      "gitlab_sql_primary_duration_seconds"
    ],
    [
      "Database engineer",
      "Time spent executing replica SQL",
      "Compare replica latency with read traffic.",
      "gitlab.sql_replica_duration_seconds_sum.count",
      "Sum",
      "database",
      "gitlab_sql_replica_duration_seconds_sum",
      "count",
      "Unspecified",
      "None",
      "Exact source name unconfirmed in the reference table. Check the exporter.",
      "gitlab_sql_replica_duration_seconds"
    ],
    [
      "Database engineer",
      "Time spent executing replica SQL",
      "Compare replica latency with read traffic.",
      "gitlab.sql_replica_duration_seconds_samples.count",
      "Samples",
      "database",
      "gitlab_sql_replica_duration_seconds_count",
      "count",
      "Count",
      "None",
      "Exact source name unconfirmed in the reference table. Check the exporter.",
      "gitlab_sql_replica_duration_seconds"
    ],
    [
      "Database engineer",
      "SQL execution time excluding schema and transaction boundaries",
      "Assess database contribution to request latency.",
      "gitlab.sql_duration_seconds_sum.count",
      "Sum",
      "database",
      "gitlab_sql_duration_seconds_sum",
      "count",
      "Unspecified",
      "None",
      "",
      "gitlab_sql_duration_seconds"
    ],
    [
      "Database engineer",
      "SQL execution time excluding schema and transaction boundaries",
      "Assess database contribution to request latency.",
      "gitlab.sql_duration_seconds_samples.count",
      "Samples",
      "database",
      "gitlab_sql_duration_seconds_count",
      "count",
      "Count",
      "None",
      "",
      "gitlab_sql_duration_seconds"
    ],
    [
      "Database engineer",
      "Configured database connection limit",
      "Compare with busy connections before resizing.",
      "gitlab.database_connection_pool_size",
      "Gauge",
      "database",
      "gitlab_database_connection_pool_size",
      "gauge",
      "Count",
      "gitlab.class, gitlab.host, gitlab.port",
      "The YAML author flags this mapping for endpoint verification.",
      "gitlab_database_connection_pool_size"
    ],
    [
      "Database engineer",
      "Open database connections",
      "Estimate database connection demand across workers.",
      "gitlab.database_connection_pool_connections",
      "Gauge",
      "database",
      "gitlab_database_connection_pool_connections",
      "gauge",
      "Count",
      "gitlab.class, gitlab.host, gitlab.port",
      "The YAML author flags this mapping for endpoint verification.",
      "gitlab_database_connection_pool_connections"
    ],
    [
      "Database engineer",
      "Checked-out database connections",
      "Check for saturation when callers wait.",
      "gitlab.database_connection_pool_busy",
      "Gauge",
      "database",
      "gitlab_database_connection_pool_busy",
      "gauge",
      "Count",
      "gitlab.class, gitlab.host, gitlab.port",
      "The YAML author flags this mapping for endpoint verification.",
      "gitlab_database_connection_pool_busy"
    ],
    [
      "Database engineer",
      "Connections held by terminated threads",
      "Investigate pool cleanup after worker failures.",
      "gitlab.database_connection_pool_dead",
      "Gauge",
      "database",
      "gitlab_database_connection_pool_dead",
      "gauge",
      "Count",
      "gitlab.class, gitlab.host, gitlab.port",
      "The YAML author flags this mapping for endpoint verification.",
      "gitlab_database_connection_pool_dead"
    ],
    [
      "Database engineer",
      "Unused open connections",
      "Look for oversized pools during steady traffic.",
      "gitlab.database_connection_pool_idle",
      "Gauge",
      "database",
      "gitlab_database_connection_pool_idle",
      "gauge",
      "Count",
      "gitlab.class, gitlab.host, gitlab.port",
      "The YAML author flags this mapping for endpoint verification.",
      "gitlab_database_connection_pool_idle"
    ],
    [
      "Database engineer",
      "Threads waiting for a connection",
      "Correlate contention with Rails queue time.",
      "gitlab.database_connection_pool_waiting",
      "Gauge",
      "database",
      "gitlab_database_connection_pool_waiting",
      "gauge",
      "Count",
      "gitlab.class, gitlab.host, gitlab.port",
      "The YAML author flags this mapping for endpoint verification.",
      "gitlab_database_connection_pool_waiting"
    ],
    [
      "Database engineer",
      "Cached primary SQL calls",
      "Check reuse on the primary path.",
      "gitlab.transaction_db_primary_cached_count.count",
      "Count",
      "database_detailed",
      "gitlab_transaction_db_primary_cached_count_total",
      "count",
      "Count",
      "gitlab.controller, gitlab.action, gitlab.endpoint_id",
      "Exact source name unconfirmed in the reference table. Check the exporter. Detailed labels can increase series count.",
      "gitlab_transaction_db_primary_cached_count_total"
    ],
    [
      "Database engineer",
      "Cached replica SQL calls",
      "Compare read cache reuse across replicas.",
      "gitlab.transaction_db_replica_cached_count.count",
      "Count",
      "database_detailed",
      "gitlab_transaction_db_replica_cached_count_total",
      "count",
      "Count",
      "gitlab.controller, gitlab.action, gitlab.endpoint_id",
      "Exact source name unconfirmed in the reference table. Check the exporter. Detailed labels can increase series count.",
      "gitlab_transaction_db_replica_cached_count_total"
    ],
    [
      "Database engineer",
      "Primary SQL calls",
      "Look for reads shifting back to the primary.",
      "gitlab.transaction_db_primary_count.count",
      "Count",
      "database_detailed",
      "gitlab_transaction_db_primary_count_total",
      "count",
      "Count",
      "gitlab.controller, gitlab.action, gitlab.endpoint_id",
      "Exact source name unconfirmed in the reference table. Check the exporter. Detailed labels can increase series count.",
      "gitlab_transaction_db_primary_count_total"
    ],
    [
      "Database engineer",
      "Replica SQL calls",
      "Check read offloading after routing changes.",
      "gitlab.transaction_db_replica_count.count",
      "Count",
      "database_detailed",
      "gitlab_transaction_db_replica_count_total",
      "count",
      "Count",
      "gitlab.controller, gitlab.action, gitlab.endpoint_id",
      "Exact source name unconfirmed in the reference table. Check the exporter. Detailed labels can increase series count.",
      "gitlab_transaction_db_replica_count_total"
    ],
    [
      "Database engineer",
      "Cached primary write-ahead log queries",
      "Check reuse of primary replication position lookups.",
      "gitlab.transaction_db_primary_wal_cached_count.count",
      "Count",
      "database_detailed",
      "gitlab_transaction_db_primary_wal_cached_count_total",
      "count",
      "Count",
      "gitlab.controller, gitlab.action, gitlab.endpoint_id",
      "Exact source name unconfirmed in the reference table. Check the exporter. Detailed labels can increase series count.",
      "gitlab_transaction_db_primary_wal_cached_count_total"
    ],
    [
      "Database engineer",
      "Cached replica write-ahead log queries",
      "Check reuse of replica position lookups.",
      "gitlab.transaction_db_replica_wal_cached_count.count",
      "Count",
      "database_detailed",
      "gitlab_transaction_db_replica_wal_cached_count_total",
      "count",
      "Count",
      "gitlab.controller, gitlab.action, gitlab.endpoint_id",
      "Exact source name unconfirmed in the reference table. Check the exporter. Detailed labels can increase series count.",
      "gitlab_transaction_db_replica_wal_cached_count_total"
    ],
    [
      "Database engineer",
      "Primary write-ahead log queries",
      "Quantify replication tracking overhead on the primary.",
      "gitlab.transaction_db_primary_wal_count.count",
      "Count",
      "database_detailed",
      "gitlab_transaction_db_primary_wal_count_total",
      "count",
      "Count",
      "gitlab.controller, gitlab.action, gitlab.endpoint_id",
      "Exact source name unconfirmed in the reference table. Check the exporter. Detailed labels can increase series count.",
      "gitlab_transaction_db_primary_wal_count_total"
    ],
    [
      "Database engineer",
      "Replica write-ahead log queries",
      "Investigate bursts of replica position checks.",
      "gitlab.transaction_db_replica_wal_count.count",
      "Count",
      "database_detailed",
      "gitlab_transaction_db_replica_wal_count_total",
      "count",
      "Count",
      "gitlab.controller, gitlab.action, gitlab.endpoint_id",
      "Exact source name unconfirmed in the reference table. Check the exporter. Detailed labels can increase series count.",
      "gitlab_transaction_db_replica_wal_count_total"
    ],
    [
      "Database engineer",
      "Cached SQL calls",
      "Compare with total calls to estimate cache reuse.",
      "gitlab.transaction_db_cached_count.count",
      "Count",
      "database_detailed",
      "gitlab_transaction_db_cached_count_total",
      "count",
      "Count",
      "gitlab.controller, gitlab.action, gitlab.endpoint_id",
      "Detailed labels can increase series count.",
      "gitlab_transaction_db_cached_count_total"
    ],
    [
      "Database engineer",
      "SQL calls",
      "Check query volume per request for repeated lookups.",
      "gitlab.transaction_db_count.count",
      "Count",
      "database_detailed",
      "gitlab_transaction_db_count_total",
      "count",
      "Count",
      "gitlab.controller, gitlab.action, gitlab.endpoint_id",
      "Detailed labels can increase series count.",
      "gitlab_transaction_db_count_total"
    ],
    [
      "Database engineer",
      "Database writes",
      "Correlate write bursts with primary latency.",
      "gitlab.transaction_db_write_count.count",
      "Count",
      "database_detailed",
      "gitlab_transaction_db_write_count_total",
      "count",
      "Count",
      "gitlab.controller, gitlab.action, gitlab.endpoint_id",
      "Detailed labels can increase series count.",
      "gitlab_transaction_db_write_count_total"
    ],
    [
      "Application engineer",
      "Time to collect diffs",
      "Isolate slow retrieval in merge request views.",
      "gitlab.diffs_collection_real_duration_seconds_sum.count",
      "Sum",
      "diffs_detailed",
      "gitlab_diffs_collection_real_duration_seconds_sum",
      "count",
      "Unspecified",
      "gitlab.controller, gitlab.action, gitlab.endpoint_id",
      "Detailed labels can increase series count.",
      "gitlab_diffs_collection_real_duration_seconds"
    ],
    [
      "Application engineer",
      "Time to collect diffs",
      "Isolate slow retrieval in merge request views.",
      "gitlab.diffs_collection_real_duration_seconds_samples.count",
      "Samples",
      "diffs_detailed",
      "gitlab_diffs_collection_real_duration_seconds_count",
      "count",
      "Count",
      "gitlab.controller, gitlab.action, gitlab.endpoint_id",
      "Detailed labels can increase series count.",
      "gitlab_diffs_collection_real_duration_seconds"
    ],
    [
      "Application engineer",
      "Time to compare revisions",
      "Check the cost of large branch comparisons.",
      "gitlab.diffs_comparison_real_duration_seconds_sum.count",
      "Sum",
      "diffs_detailed",
      "gitlab_diffs_comparison_real_duration_seconds_sum",
      "count",
      "Unspecified",
      "gitlab.controller, gitlab.action, gitlab.endpoint_id",
      "Detailed labels can increase series count.",
      "gitlab_diffs_comparison_real_duration_seconds"
    ],
    [
      "Application engineer",
      "Time to compare revisions",
      "Check the cost of large branch comparisons.",
      "gitlab.diffs_comparison_real_duration_seconds_samples.count",
      "Samples",
      "diffs_detailed",
      "gitlab_diffs_comparison_real_duration_seconds_count",
      "count",
      "Count",
      "gitlab.controller, gitlab.action, gitlab.endpoint_id",
      "Detailed labels can increase series count.",
      "gitlab_diffs_comparison_real_duration_seconds"
    ],
    [
      "Application engineer",
      "Time to check for oversized Git objects",
      "Identify large-file overhead in reviews.",
      "gitlab.diffs_oversized_blobs_check_real_duration_seconds_sum.count",
      "Sum",
      "diffs_detailed",
      "gitlab_diffs_oversized_blobs_check_real_duration_seconds_sum",
      "count",
      "Unspecified",
      "gitlab.controller, gitlab.action, gitlab.endpoint_id",
      "Detailed labels can increase series count.",
      "gitlab_diffs_oversized_blobs_check_real_duration_seconds"
    ],
    [
      "Application engineer",
      "Time to check for oversized Git objects",
      "Identify large-file overhead in reviews.",
      "gitlab.diffs_oversized_blobs_check_real_duration_seconds_samples.count",
      "Samples",
      "diffs_detailed",
      "gitlab_diffs_oversized_blobs_check_real_duration_seconds_count",
      "count",
      "Count",
      "gitlab.controller, gitlab.action, gitlab.endpoint_id",
      "Detailed labels can increase series count.",
      "gitlab_diffs_oversized_blobs_check_real_duration_seconds"
    ],
    [
      "Application engineer",
      "Time to render diffs",
      "Check whether presentation dominates review latency.",
      "gitlab.diffs_render_real_duration_seconds_sum.count",
      "Sum",
      "diffs_detailed",
      "gitlab_diffs_render_real_duration_seconds_sum",
      "count",
      "Unspecified",
      "gitlab.controller, gitlab.action, gitlab.endpoint_id",
      "Detailed labels can increase series count.",
      "gitlab_diffs_render_real_duration_seconds"
    ],
    [
      "Application engineer",
      "Time to render diffs",
      "Check whether presentation dominates review latency.",
      "gitlab.diffs_render_real_duration_seconds_samples.count",
      "Samples",
      "diffs_detailed",
      "gitlab_diffs_render_real_duration_seconds_count",
      "count",
      "Count",
      "gitlab.controller, gitlab.action, gitlab.endpoint_id",
      "Detailed labels can increase series count.",
      "gitlab_diffs_render_real_duration_seconds"
    ],
    [
      "Application engineer",
      "Time to reorder diffs",
      "Investigate slow sorting in large changes.",
      "gitlab.diffs_reorder_real_duration_seconds_sum.count",
      "Sum",
      "diffs_detailed",
      "gitlab_diffs_reorder_real_duration_seconds_sum",
      "count",
      "Unspecified",
      "gitlab.controller, gitlab.action, gitlab.endpoint_id",
      "Detailed labels can increase series count.",
      "gitlab_diffs_reorder_real_duration_seconds"
    ],
    [
      "Application engineer",
      "Time to reorder diffs",
      "Investigate slow sorting in large changes.",
      "gitlab.diffs_reorder_real_duration_seconds_samples.count",
      "Samples",
      "diffs_detailed",
      "gitlab_diffs_reorder_real_duration_seconds_count",
      "count",
      "Count",
      "gitlab.controller, gitlab.action, gitlab.endpoint_id",
      "Detailed labels can increase series count.",
      "gitlab_diffs_reorder_real_duration_seconds"
    ],
    [
      "Application engineer",
      "Time to expand collapsed diff sections",
      "Diagnose slow context expansion.",
      "gitlab.diffs_unfold_real_duration_seconds_sum.count",
      "Sum",
      "diffs_detailed",
      "gitlab_diffs_unfold_real_duration_seconds_sum",
      "count",
      "Unspecified",
      "gitlab.controller, gitlab.action, gitlab.endpoint_id",
      "Detailed labels can increase series count.",
      "gitlab_diffs_unfold_real_duration_seconds"
    ],
    [
      "Application engineer",
      "Time to expand collapsed diff sections",
      "Diagnose slow context expansion.",
      "gitlab.diffs_unfold_real_duration_seconds_samples.count",
      "Samples",
      "diffs_detailed",
      "gitlab_diffs_unfold_real_duration_seconds_count",
      "count",
      "Count",
      "gitlab.controller, gitlab.action, gitlab.endpoint_id",
      "Detailed labels can increase series count.",
      "gitlab_diffs_unfold_real_duration_seconds"
    ],
    [
      "Application engineer",
      "Time to find expandable diff positions",
      "Check preparation overhead before expanding context.",
      "gitlab.diffs_unfoldable_positions_real_duration_seconds_sum.count",
      "Sum",
      "diffs_detailed",
      "gitlab_diffs_unfoldable_positions_real_duration_seconds_sum",
      "count",
      "Unspecified",
      "gitlab.controller, gitlab.action",
      "Detailed labels can increase series count.",
      "gitlab_diffs_unfoldable_positions_real_duration_seconds"
    ],
    [
      "Application engineer",
      "Time to find expandable diff positions",
      "Check preparation overhead before expanding context.",
      "gitlab.diffs_unfoldable_positions_real_duration_seconds_samples.count",
      "Samples",
      "diffs_detailed",
      "gitlab_diffs_unfoldable_positions_real_duration_seconds_count",
      "count",
      "Count",
      "gitlab.controller, gitlab.action",
      "Detailed labels can increase series count.",
      "gitlab_diffs_unfoldable_positions_real_duration_seconds"
    ],
    [
      "Platform engineer",
      "Gitaly requests tracked by the circuit breaker",
      "Review repository call outcomes during outages.",
      "gitlab.gitaly_circuit_breaker_requests.count",
      "Count",
      "gitaly",
      "gitaly_circuit_breaker_requests_total",
      "count",
      "Count",
      "gitlab.circuit_state, gitlab.result, gitlab.reason",
      "",
      "gitaly_circuit_breaker_requests_total"
    ],
    [
      "Platform engineer",
      "Gitaly circuit state changes",
      "Detect repeated failure and recovery cycles.",
      "gitlab.gitaly_circuit_breaker_transitions.count",
      "Count",
      "gitaly",
      "gitaly_circuit_breaker_transitions_total",
      "count",
      "Count",
      "gitlab.from_state, gitlab.to_state",
      "",
      "gitaly_circuit_breaker_transitions_total"
    ],
    [
      "GitLab administrator",
      "Dependency linker invocations",
      "Estimate demand for dependency links.",
      "gitlab.dependency_linker_usage.count",
      "Count",
      "other",
      "dependency_linker_usage",
      "count",
      "Count",
      "gitlab.used_on",
      "",
      "dependency_linker_usage"
    ],
    [
      "GitLab administrator",
      "Inbound email processing errors",
      "Investigate missing replies sent by email.",
      "gitlab.email_receiver_error.count",
      "Count",
      "other",
      "email_receiver_error",
      "count",
      "Count",
      "None",
      "",
      "email_receiver_error"
    ],
    [
      "GitLab administrator",
      "Aggregation engine query time",
      "Check slow reporting operations.",
      "gitlab.aggregation_engine_query_duration_seconds_sum.count",
      "Sum",
      "other",
      "gitlab_aggregation_engine_query_duration_seconds_sum",
      "count",
      "Unspecified",
      "gitlab.engine, gitlab.query_type, gitlab.feature_category",
      "",
      "gitlab_aggregation_engine_query_duration_seconds"
    ],
    [
      "GitLab administrator",
      "Aggregation engine query time",
      "Check slow reporting operations.",
      "gitlab.aggregation_engine_query_duration_seconds_samples.count",
      "Samples",
      "other",
      "gitlab_aggregation_engine_query_duration_seconds_count",
      "count",
      "Count",
      "gitlab.engine, gitlab.query_type, gitlab.feature_category",
      "",
      "gitlab_aggregation_engine_query_duration_seconds"
    ],
    [
      "GitLab administrator",
      "Project access rows corrected by a safety refresh",
      "Investigate repeated permission reconciliation.",
      "gitlab.authorized_projects_safety_net_refresh_rows.count",
      "Count",
      "other",
      "gitlab_authorized_projects_safety_net_refresh_rows_total",
      "count",
      "Count",
      "gitlab.trigger, gitlab.direction",
      "",
      "gitlab_authorized_projects_safety_net_refresh_rows_total"
    ],
    [
      "GitLab administrator",
      "Attempts to display embedded repository files",
      "Investigate missing or unauthorized embeds.",
      "gitlab.blob_embeds.count",
      "Count",
      "other",
      "gitlab_blob_embeds_total",
      "count",
      "Count",
      "gitlab.outcome",
      "",
      "gitlab_blob_embeds_total"
    ],
    [
      "GitLab administrator",
      "Ancestor paths found for dependencies",
      "Identify complex dependency chains.",
      "gitlab.dependency_paths_found.count",
      "Count",
      "other",
      "gitlab_dependency_paths_found_total",
      "count",
      "Count",
      "gitlab.cyclic",
      "",
      "gitlab_dependency_paths_found_total"
    ],
    [
      "GitLab administrator",
      "Elapsed time to find dependency paths",
      "Check why dependency reports load slowly.",
      "gitlab.find_dependency_paths_real_duration_seconds_sum.count",
      "Sum",
      "other",
      "gitlab_find_dependency_paths_real_duration_seconds_sum",
      "count",
      "Unspecified",
      "None",
      "",
      "gitlab_find_dependency_paths_real_duration_seconds"
    ],
    [
      "GitLab administrator",
      "Elapsed time to find dependency paths",
      "Check why dependency reports load slowly.",
      "gitlab.find_dependency_paths_real_duration_seconds_samples.count",
      "Samples",
      "other",
      "gitlab_find_dependency_paths_real_duration_seconds_count",
      "count",
      "Count",
      "None",
      "",
      "gitlab_find_dependency_paths_real_duration_seconds"
    ],
    [
      "GitLab administrator",
      "Age of the oldest scheduled ghost user migration record",
      "Detect stalled reassignment work.",
      "gitlab.ghost_user_migration_lag_seconds",
      "Gauge",
      "other",
      "gitlab_ghost_user_migration_lag_seconds",
      "gauge",
      "Second",
      "None",
      "",
      "gitlab_ghost_user_migration_lag_seconds"
    ],
    [
      "GitLab administrator",
      "Scheduled ghost user migration records",
      "Check whether maintenance work is draining.",
      "gitlab.ghost_user_migration_scheduled_records_total",
      "Gauge",
      "other",
      "gitlab_ghost_user_migration_scheduled_records_total",
      "gauge",
      "Count",
      "None",
      "",
      "gitlab_ghost_user_migration_scheduled_records_total"
    ],
    [
      "GitLab administrator",
      "Group activity counts too large to display",
      "Investigate unavailable counts in busy groups.",
      "gitlab.group_activity_count_too_large.count",
      "Count",
      "other",
      "gitlab_group_activity_count_too_large_total",
      "count",
      "Count",
      "gitlab.count_type, gitlab.source",
      "",
      "gitlab_group_activity_count_too_large_total"
    ],
    [
      "GitLab administrator",
      "Syntax highlighting invocations",
      "Estimate the workload behind code rendering.",
      "gitlab.highlight_usage.count",
      "Count",
      "other",
      "gitlab_highlight_usage",
      "count",
      "Count",
      "gitlab.used_on",
      "",
      "gitlab_highlight_usage"
    ],
    [
      "GitLab administrator",
      "Failed fast counts of issues or merge requests by state",
      "Identify unreliable list counts.",
      "gitlab.issuable_fast_count_by_state_failures.count",
      "Count",
      "other",
      "gitlab_issuable_fast_count_by_state_failures_total",
      "count",
      "Count",
      "None",
      "",
      "gitlab_issuable_fast_count_by_state_failures_total"
    ],
    [
      "GitLab administrator",
      "Fast count attempts by state",
      "Normalize fast count failures by demand.",
      "gitlab.issuable_fast_count_by_state.count",
      "Count",
      "other",
      "gitlab_issuable_fast_count_by_state_total",
      "count",
      "Count",
      "None",
      "",
      "gitlab_issuable_fast_count_by_state_total"
    ],
    [
      "GitLab administrator",
      "Git references created to retain commits",
      "Track growth in preserved references.",
      "gitlab.keeparound_refs_created.count",
      "Count",
      "other",
      "gitlab_keeparound_refs_created_total",
      "count",
      "Count",
      "gitlab.source",
      "",
      "gitlab_keeparound_refs_created_total"
    ],
    [
      "GitLab administrator",
      "Requests to create retention references",
      "Compare demand with actual creations.",
      "gitlab.keeparound_refs_requested.count",
      "Count",
      "other",
      "gitlab_keeparound_refs_requested_total",
      "count",
      "Count",
      "gitlab.source",
      "",
      "gitlab_keeparound_refs_requested_total"
    ],
    [
      "GitLab administrator",
      "Aggregation queries meeting their time target",
      "Measure timely completion against eligible queries.",
      "gitlab.sli_aggregation_engine_query_apdex_success.count",
      "Count",
      "other",
      "gitlab_sli_aggregation_engine_query_apdex_success_total",
      "count",
      "Count",
      "gitlab.engine, gitlab.query_type, gitlab.feature_category",
      "",
      "gitlab_sli_aggregation_engine_query_apdex_success_total"
    ],
    [
      "GitLab administrator",
      "Aggregation queries evaluated for timeliness",
      "Check whether the timing sample is representative.",
      "gitlab.sli_aggregation_engine_query_apdex.count",
      "Count",
      "other",
      "gitlab_sli_aggregation_engine_query_apdex_total",
      "count",
      "Count",
      "gitlab.engine, gitlab.query_type, gitlab.feature_category",
      "",
      "gitlab_sli_aggregation_engine_query_apdex_total"
    ],
    [
      "GitLab administrator",
      "Aggregation query errors",
      "Calculate failure share against total queries.",
      "gitlab.sli_aggregation_engine_query_error.count",
      "Count",
      "other",
      "gitlab_sli_aggregation_engine_query_error_total",
      "count",
      "Count",
      "gitlab.engine, gitlab.query_type, gitlab.feature_category",
      "",
      "gitlab_sli_aggregation_engine_query_error_total"
    ],
    [
      "GitLab administrator",
      "Queries covered by aggregation reliability monitoring",
      "Assess reporting workload during failures.",
      "gitlab.sli_aggregation_engine_query.count",
      "Count",
      "other",
      "gitlab_sli_aggregation_engine_query_total",
      "count",
      "Count",
      "gitlab.engine, gitlab.query_type, gitlab.feature_category",
      "",
      "gitlab_sli_aggregation_engine_query_total"
    ],
    [
      "GitLab administrator",
      "Package metadata v3 synchronization errors",
      "Investigate outdated package metadata.",
      "gitlab.sli_package_metadata_v3_sync_error.count",
      "Count",
      "other",
      "gitlab_sli_package_metadata_v3_sync_error_total",
      "count",
      "Count",
      "gitlab.data_type",
      "",
      "gitlab_sli_package_metadata_v3_sync_error_total"
    ],
    [
      "GitLab administrator",
      "Package metadata v3 sync attempts",
      "Check whether scheduled synchronization continues.",
      "gitlab.sli_package_metadata_v3_sync.count",
      "Count",
      "other",
      "gitlab_sli_package_metadata_v3_sync_total",
      "count",
      "Count",
      "gitlab.data_type",
      "",
      "gitlab_sli_package_metadata_v3_sync_total"
    ],
    [
      "GitLab administrator",
      "Snowplow analytics events emitted",
      "Check instrumentation volume after a release.",
      "gitlab.snowplow_events.count",
      "Count",
      "other",
      "gitlab_snowplow_events_total",
      "count",
      "Count",
      "None",
      "",
      "gitlab_snowplow_events_total"
    ],
    [
      "GitLab administrator",
      "Failed analytics events",
      "Investigate gaps in product analytics.",
      "gitlab.snowplow_failed_events.count",
      "Count",
      "other",
      "gitlab_snowplow_failed_events_total",
      "count",
      "Count",
      "None",
      "",
      "gitlab_snowplow_failed_events_total"
    ],
    [
      "GitLab administrator",
      "Successful analytics events",
      "Confirm recovery of the analytics pipeline.",
      "gitlab.snowplow_successful_events.count",
      "Count",
      "other",
      "gitlab_snowplow_successful_events_total",
      "count",
      "Count",
      "None",
      "",
      "gitlab_snowplow_successful_events_total"
    ],
    [
      "GitLab administrator",
      "Time to receive a spam check response",
      "Investigate slow submission screening.",
      "gitlab.spamcheck_request_duration_seconds_sum.count",
      "Sum",
      "other",
      "gitlab_spamcheck_request_duration_seconds_sum",
      "count",
      "Unspecified",
      "None",
      "",
      "gitlab_spamcheck_request_duration_seconds"
    ],
    [
      "GitLab administrator",
      "Time to receive a spam check response",
      "Investigate slow submission screening.",
      "gitlab.spamcheck_request_duration_seconds_samples.count",
      "Samples",
      "other",
      "gitlab_spamcheck_request_duration_seconds_count",
      "count",
      "Count",
      "None",
      "",
      "gitlab_spamcheck_request_duration_seconds"
    ],
    [
      "GitLab administrator",
      "CPU time comparing branches for vulnerability reports",
      "Estimate compute cost per comparison.",
      "gitlab.vulnerability_report_branch_comparison_cpu_duration_seconds_sum.count",
      "Sum",
      "other",
      "gitlab_vulnerability_report_branch_comparison_cpu_duration_seconds_sum",
      "count",
      "Unspecified",
      "None",
      "",
      "gitlab_vulnerability_report_branch_comparison_cpu_duration_seconds"
    ],
    [
      "GitLab administrator",
      "CPU time comparing branches for vulnerability reports",
      "Estimate compute cost per comparison.",
      "gitlab.vulnerability_report_branch_comparison_cpu_duration_seconds_samples.count",
      "Samples",
      "other",
      "gitlab_vulnerability_report_branch_comparison_cpu_duration_seconds_count",
      "count",
      "Count",
      "None",
      "",
      "gitlab_vulnerability_report_branch_comparison_cpu_duration_seconds"
    ],
    [
      "GitLab administrator",
      "Elapsed time comparing branches for vulnerability reports",
      "Compare with CPU time to investigate waiting.",
      "gitlab.vulnerability_report_branch_comparison_real_duration_seconds_sum.count",
      "Sum",
      "other",
      "gitlab_vulnerability_report_branch_comparison_real_duration_seconds_sum",
      "count",
      "Unspecified",
      "None",
      "",
      "gitlab_vulnerability_report_branch_comparison_real_duration_seconds"
    ],
    [
      "GitLab administrator",
      "Elapsed time comparing branches for vulnerability reports",
      "Compare with CPU time to investigate waiting.",
      "gitlab.vulnerability_report_branch_comparison_real_duration_seconds_samples.count",
      "Samples",
      "other",
      "gitlab_vulnerability_report_branch_comparison_real_duration_seconds_count",
      "count",
      "Count",
      "None",
      "",
      "gitlab_vulnerability_report_branch_comparison_real_duration_seconds"
    ],
    [
      "GitLab administrator",
      "Service Desk new comment notifications",
      "Investigate missing comment emails.",
      "gitlab.service_desk_new_note_email.count",
      "Count",
      "other",
      "service_desk_new_note_email",
      "count",
      "Count",
      "None",
      "",
      "service_desk_new_note_email"
    ],
    [
      "GitLab administrator",
      "Service Desk acknowledgement emails",
      "Check whether new tickets trigger replies.",
      "gitlab.service_desk_thank_you_email.count",
      "Count",
      "other",
      "service_desk_thank_you_email",
      "count",
      "Count",
      "None",
      "",
      "service_desk_thank_you_email"
    ],
    [
      "GitLab administrator",
      "Missing uploaded files",
      "Investigate broken attachments after migration.",
      "gitlab.upload_file_does_not_exist.count",
      "Count",
      "other",
      "upload_file_does_not_exist",
      "count",
      "Count",
      "None",
      "",
      "upload_file_does_not_exist"
    ],
    [
      "Database engineer",
      "Time per ClickHouse query",
      "Compare read and execution performance.",
      "gitlab.clickhouse_duration_seconds_sum.count",
      "Sum",
      "other_detailed",
      "gitlab_clickhouse_duration_seconds_sum",
      "count",
      "Unspecified",
      "gitlab.controller, gitlab.action, gitlab.endpoint_id, gitlab.operation, gitlab.feature_category",
      "Detailed labels can increase series count.",
      "gitlab_clickhouse_duration_seconds"
    ],
    [
      "Database engineer",
      "Time per ClickHouse query",
      "Compare read and execution performance.",
      "gitlab.clickhouse_duration_seconds_samples.count",
      "Samples",
      "other_detailed",
      "gitlab_clickhouse_duration_seconds_count",
      "count",
      "Count",
      "gitlab.controller, gitlab.action, gitlab.endpoint_id, gitlab.operation, gitlab.feature_category",
      "Detailed labels can increase series count.",
      "gitlab_clickhouse_duration_seconds"
    ],
    [
      "Platform engineer",
      "Configured Puma workers",
      "Compare expected and running capacity.",
      "gitlab.puma_workers",
      "Gauge",
      "puma",
      "puma_workers",
      "gauge",
      "Count",
      "None",
      "The YAML author flags this mapping for endpoint verification.",
      "puma_workers"
    ],
    [
      "Platform engineer",
      "Running Puma workers",
      "Detect worker loss after deployment.",
      "gitlab.puma_running_workers",
      "Gauge",
      "puma",
      "puma_running_workers",
      "gauge",
      "Count",
      "None",
      "The YAML author flags this mapping for endpoint verification.",
      "puma_running_workers"
    ],
    [
      "Platform engineer",
      "Stale Puma workers",
      "Check whether old processes persist during restart.",
      "gitlab.puma_stale_workers",
      "Gauge",
      "puma",
      "puma_stale_workers",
      "gauge",
      "Count",
      "None",
      "The YAML author flags this mapping for endpoint verification.",
      "puma_stale_workers"
    ],
    [
      "Platform engineer",
      "Running Puma threads",
      "Compare thread demand with the configured maximum.",
      "gitlab.puma_running",
      "Gauge",
      "puma",
      "puma_running",
      "gauge",
      "Count",
      "None",
      "The YAML author flags this mapping for endpoint verification.",
      "puma_running"
    ],
    [
      "Platform engineer",
      "Connections waiting for Puma threads",
      "Investigate request queuing during bursts.",
      "gitlab.puma_queued_connections",
      "Gauge",
      "puma",
      "puma_queued_connections",
      "gauge",
      "Count",
      "None",
      "The YAML author flags this mapping for endpoint verification.",
      "puma_queued_connections"
    ],
    [
      "Platform engineer",
      "Threads processing requests",
      "Check concurrency alongside idle capacity.",
      "gitlab.puma_active_connections",
      "Gauge",
      "puma",
      "puma_active_connections",
      "gauge",
      "Count",
      "None",
      "The YAML author flags this mapping for endpoint verification.",
      "puma_active_connections"
    ],
    [
      "Platform engineer",
      "Additional requests Puma can accept immediately",
      "Check remaining capacity before scaling.",
      "gitlab.puma_pool_capacity",
      "Gauge",
      "puma",
      "puma_pool_capacity",
      "gauge",
      "Count",
      "None",
      "The YAML author flags this mapping for endpoint verification.",
      "puma_pool_capacity"
    ],
    [
      "Platform engineer",
      "Maximum worker threads",
      "Establish the ceiling for active threads.",
      "gitlab.puma_max_threads",
      "Gauge",
      "puma",
      "puma_max_threads",
      "gauge",
      "Count",
      "None",
      "The YAML author flags this mapping for endpoint verification.",
      "puma_max_threads"
    ],
    [
      "Platform engineer",
      "Idle Puma threads",
      "Assess spare capacity at peak load.",
      "gitlab.puma_idle_threads",
      "Gauge",
      "puma",
      "puma_idle_threads",
      "gauge",
      "Count",
      "None",
      "The YAML author flags this mapping for endpoint verification.",
      "puma_idle_threads"
    ],
    [
      "Identity and security engineer",
      "Failed login CAPTCHA attempts",
      "Check for a spike following a challenge change.",
      "gitlab.failed_login_captcha_total",
      "Gauge",
      "rails",
      "failed_login_captcha_total",
      "gauge",
      "Count",
      "None",
      "Documented as a gauge with cumulative wording. Confirm reset behavior.",
      "failed_login_captcha_total"
    ],
    [
      "Application engineer",
      "Outbound HTTP call duration",
      "Identify slow external dependencies.",
      "gitlab.external_http_duration_seconds.count",
      "Count",
      "rails",
      "gitlab_external_http_duration_seconds",
      "count",
      "Second",
      "None",
      "",
      "gitlab_external_http_duration_seconds"
    ],
    [
      "Application engineer",
      "Outbound HTTP exceptions",
      "Compare exception growth with call volume.",
      "gitlab.external_http_exception.count",
      "Count",
      "rails",
      "gitlab_external_http_exception_total",
      "count",
      "Count",
      "None",
      "",
      "gitlab_external_http_exception_total"
    ],
    [
      "Application engineer",
      "HTTP routing rule matches",
      "Check routing behavior after rule changes.",
      "gitlab.http_router_rule.count",
      "Count",
      "rails",
      "gitlab_http_router_rule_total",
      "count",
      "Count",
      "gitlab.rule_action, gitlab.rule_type",
      "",
      "gitlab_http_router_rule_total"
    ],
    [
      "Identity and security engineer",
      "OmniAuth login activity",
      "Investigate changes after an identity provider rollout.",
      "gitlab.omniauth_login.count",
      "Count",
      "rails",
      "gitlab_omniauth_login_total",
      "count",
      "Count",
      "gitlab.omniauth_provider, gitlab.status",
      "",
      "gitlab_omniauth_login_total"
    ],
    [
      "Identity and security engineer",
      "Plan tier lookups",
      "Check the rate of cache misses reaching the database.",
      "gitlab.plan_tier_lookups.count",
      "Count",
      "rails",
      "gitlab_plan_tier_lookups_total",
      "count",
      "Count",
      "gitlab.subject, gitlab.result",
      "",
      "gitlab_plan_tier_lookups_total"
    ],
    [
      "Identity and security engineer",
      "Rack Attack protection events",
      "Identify throttled or blocked traffic.",
      "gitlab.rack_attack_events.count",
      "Count",
      "rails",
      "gitlab_rack_attack_events_total",
      "count",
      "Count",
      "gitlab.event_type, gitlab.event_name",
      "",
      "gitlab_rack_attack_events_total"
    ],
    [
      "Identity and security engineer",
      "Configured throttle allowance",
      "Check whether a rule permits expected traffic.",
      "gitlab.rack_attack_throttle_limit",
      "Gauge",
      "rails",
      "gitlab_rack_attack_throttle_limit",
      "gauge",
      "Count",
      "gitlab.event_name",
      "",
      "gitlab_rack_attack_throttle_limit"
    ],
    [
      "Identity and security engineer",
      "Throttle window in seconds",
      "Interpret the allowance over its actual window.",
      "gitlab.rack_attack_throttle_period_seconds",
      "Gauge",
      "rails",
      "gitlab_rack_attack_throttle_period_seconds",
      "gauge",
      "Second",
      "gitlab.event_name",
      "",
      "gitlab_rack_attack_throttle_period_seconds"
    ],
    [
      "Platform engineer",
      "Delay before Rails handles a request",
      "Compare with Puma capacity to diagnose queuing.",
      "gitlab.rails_queue_duration_seconds_sum.count",
      "Sum",
      "rails",
      "gitlab_rails_queue_duration_seconds_sum",
      "count",
      "Unspecified",
      "None",
      "",
      "gitlab_rails_queue_duration_seconds"
    ],
    [
      "Platform engineer",
      "Delay before Rails handles a request",
      "Compare with Puma capacity to diagnose queuing.",
      "gitlab.rails_queue_duration_seconds_samples.count",
      "Samples",
      "rails",
      "gitlab_rails_queue_duration_seconds_count",
      "count",
      "Count",
      "None",
      "",
      "gitlab_rails_queue_duration_seconds"
    ],
    [
      "Identity and security engineer",
      "Namespace lookups for rate limiting",
      "Assess the overhead of identifying rate limit targets.",
      "gitlab.rate_limit_target_namespace_lookups.count",
      "Count",
      "rails",
      "gitlab_rate_limit_target_namespace_lookups_total",
      "count",
      "Count",
      "gitlab.result",
      "",
      "gitlab_rate_limit_target_namespace_lookups_total"
    ],
    [
      "Identity and security engineer",
      "Git basic authentication ban events",
      "Investigate repeated failed Git authentication.",
      "gitlab.rate_limiter_git_basic_auth_ban_events.count",
      "Count",
      "rails",
      "gitlab_rate_limiter_git_basic_auth_ban_events_total",
      "count",
      "Count",
      "gitlab.event",
      "",
      "gitlab_rate_limiter_git_basic_auth_ban_events_total"
    ],
    [
      "CI/CD engineer",
      "Runner job requests that found work",
      "Compare successful matches with empty polls.",
      "gitlab.transaction_event_build_found.count",
      "Count",
      "rails",
      "gitlab_transaction_event_build_found_total",
      "count",
      "Count",
      "None",
      "",
      "gitlab_transaction_event_build_found_total"
    ],
    [
      "CI/CD engineer",
      "Job matches invalidated by concurrent claims",
      "Investigate contention among runners.",
      "gitlab.transaction_event_build_invalid.count",
      "Count",
      "rails",
      "gitlab_transaction_event_build_invalid_total",
      "count",
      "Count",
      "None",
      "",
      "gitlab_transaction_event_build_invalid_total"
    ],
    [
      "CI/CD engineer",
      "Runner requests that found no work",
      "Check runner eligibility when queued jobs remain.",
      "gitlab.transaction_event_build_not_found.count",
      "Count",
      "rails",
      "gitlab_transaction_event_build_not_found_total",
      "count",
      "Count",
      "None",
      "",
      "gitlab_transaction_event_build_not_found_total"
    ],
    [
      "GitLab administrator",
      "Default branch changes",
      "Check migration activity after renaming branches.",
      "gitlab.transaction_event_change_default_branch.count",
      "Count",
      "rails",
      "gitlab_transaction_event_change_default_branch_total",
      "count",
      "Count",
      "None",
      "",
      "gitlab_transaction_event_change_default_branch_total"
    ],
    [
      "GitLab administrator",
      "Repositories created",
      "Estimate provisioning demand.",
      "gitlab.transaction_event_create_repository.count",
      "Count",
      "rails",
      "gitlab_transaction_event_create_repository_total",
      "count",
      "Count",
      "None",
      "",
      "gitlab_transaction_event_create_repository_total"
    ],
    [
      "GitLab administrator",
      "Conditional requests missing a cache header",
      "Investigate clients bypassing validation.",
      "gitlab.transaction_event_etag_caching_header_missing.count",
      "Count",
      "rails",
      "gitlab_transaction_event_etag_caching_header_missing_total",
      "count",
      "Count",
      "gitlab.endpoint",
      "",
      "gitlab_transaction_event_etag_caching_header_missing_total"
    ],
    [
      "GitLab administrator",
      "ETag cache key misses",
      "Check cache population after invalidation.",
      "gitlab.transaction_event_etag_caching_key_not_found.count",
      "Count",
      "rails",
      "gitlab_transaction_event_etag_caching_key_not_found_total",
      "count",
      "Count",
      "gitlab.endpoint",
      "",
      "gitlab_transaction_event_etag_caching_key_not_found_total"
    ],
    [
      "GitLab administrator",
      "Uses of ETag middleware",
      "Measure coverage of conditional request handling.",
      "gitlab.transaction_event_etag_caching_middleware_used.count",
      "Count",
      "rails",
      "gitlab_transaction_event_etag_caching_middleware_used_total",
      "count",
      "Count",
      "gitlab.endpoint",
      "",
      "gitlab_transaction_event_etag_caching_middleware_used_total"
    ],
    [
      "GitLab administrator",
      "ETag checks finding changed content",
      "Explain lower reuse during frequent updates.",
      "gitlab.transaction_event_etag_caching_resource_changed.count",
      "Count",
      "rails",
      "gitlab_transaction_event_etag_caching_resource_changed_total",
      "count",
      "Count",
      "gitlab.endpoint",
      "",
      "gitlab_transaction_event_etag_caching_resource_changed_total"
    ],
    [
      "GitLab administrator",
      "Repository forks",
      "Estimate additional repository workload.",
      "gitlab.transaction_event_fork_repository.count",
      "Count",
      "rails",
      "gitlab_transaction_event_fork_repository_total",
      "count",
      "Count",
      "None",
      "",
      "gitlab_transaction_event_fork_repository_total"
    ],
    [
      "GitLab administrator",
      "Repository imports",
      "Compare import demand with stalled jobs.",
      "gitlab.transaction_event_import_repository.count",
      "Count",
      "rails",
      "gitlab_transaction_event_import_repository_total",
      "count",
      "Count",
      "None",
      "",
      "gitlab_transaction_event_import_repository_total"
    ],
    [
      "GitLab administrator",
      "Patches that hit the byte limit",
      "Investigate truncated code reviews.",
      "gitlab.transaction_event_patch_hard_limit_bytes_hit.count",
      "Count",
      "rails",
      "gitlab_transaction_event_patch_hard_limit_bytes_hit_total",
      "count",
      "Count",
      "None",
      "",
      "gitlab_transaction_event_patch_hard_limit_bytes_hit_total"
    ],
    [
      "GitLab administrator",
      "Branch pushes",
      "Correlate repository activity with pipeline starts.",
      "gitlab.transaction_event_push_branch.count",
      "Count",
      "rails",
      "gitlab_transaction_event_push_branch_total",
      "count",
      "Count",
      "None",
      "",
      "gitlab_transaction_event_push_branch_total"
    ],
    [
      "Application engineer",
      "Rails exceptions recorded in transactions",
      "Identify regressions after deployment.",
      "gitlab.transaction_event_rails_exception.count",
      "Count",
      "rails",
      "gitlab_transaction_event_rails_exception_total",
      "count",
      "Count",
      "None",
      "",
      "gitlab_transaction_event_rails_exception_total"
    ],
    [
      "GitLab administrator",
      "Branch removals",
      "Review cleanup activity after a merge campaign.",
      "gitlab.transaction_event_remove_branch.count",
      "Count",
      "rails",
      "gitlab_transaction_event_remove_branch_total",
      "count",
      "Count",
      "None",
      "",
      "gitlab_transaction_event_remove_branch_total"
    ],
    [
      "GitLab administrator",
      "Repository removals",
      "Check unexpected changes in deletion volume.",
      "gitlab.transaction_event_remove_repository.count",
      "Count",
      "rails",
      "gitlab_transaction_event_remove_repository_total",
      "count",
      "Count",
      "None",
      "",
      "gitlab_transaction_event_remove_repository_total"
    ],
    [
      "GitLab administrator",
      "Tag removals",
      "Investigate changes to release tagging activity.",
      "gitlab.transaction_event_remove_tag.count",
      "Count",
      "rails",
      "gitlab_transaction_event_remove_tag_total",
      "count",
      "Count",
      "None",
      "",
      "gitlab_transaction_event_remove_tag_total"
    ],
    [
      "GitLab administrator",
      "Exceptions in Sidekiq transactions",
      "Correlate errors with failed background jobs.",
      "gitlab.transaction_event_sidekiq_exception.count",
      "Count",
      "rails",
      "gitlab_transaction_event_sidekiq_exception_total",
      "count",
      "Count",
      "None",
      "",
      "gitlab_transaction_event_sidekiq_exception_total"
    ],
    [
      "GitLab administrator",
      "Import jobs reported as stuck",
      "Prioritize investigation of stalled migrations.",
      "gitlab.transaction_event_stuck_import_jobs.count",
      "Count",
      "rails",
      "gitlab_transaction_event_stuck_import_jobs_total",
      "count",
      "Count",
      "gitlab.projects_without_jid_count, gitlab.projects_with_jid_count",
      "",
      "gitlab_transaction_event_stuck_import_jobs_total"
    ],
    [
      "GitLab administrator",
      "Build update events from runners",
      "Check whether active jobs still report progress.",
      "gitlab.transaction_event_update_build.count",
      "Count",
      "rails",
      "gitlab_transaction_event_update_build_total",
      "count",
      "Count",
      "None",
      "",
      "gitlab_transaction_event_update_build_total"
    ],
    [
      "Platform engineer",
      "New Redis connections",
      "Identify connection churn after restarts.",
      "gitlab.transaction_new_redis_connections.count",
      "Count",
      "rails",
      "gitlab_transaction_new_redis_connections_total",
      "count",
      "Count",
      "None",
      "",
      "gitlab_transaction_new_redis_connections_total"
    ],
    [
      "Platform engineer",
      "HTTP request duration",
      "Compare endpoint latency before and after a release.",
      "gitlab.http_request_duration_seconds_sum.count",
      "Sum",
      "rails",
      "http_request_duration_seconds_sum",
      "count",
      "Unspecified",
      "gitlab.method",
      "",
      "http_request_duration_seconds"
    ],
    [
      "Platform engineer",
      "HTTP request duration",
      "Compare endpoint latency before and after a release.",
      "gitlab.http_request_duration_seconds_samples.count",
      "Samples",
      "rails",
      "http_request_duration_seconds_count",
      "count",
      "Count",
      "gitlab.method",
      "",
      "http_request_duration_seconds"
    ],
    [
      "Platform engineer",
      "HTTP request volume",
      "Normalize request errors by traffic.",
      "gitlab.http_requests.count",
      "Count",
      "rails",
      "http_requests_total",
      "count",
      "Count",
      "gitlab.method, gitlab.status",
      "",
      "http_requests_total"
    ],
    [
      "Platform engineer",
      "Unhandled Rack errors",
      "Investigate application failures escaping error handlers.",
      "gitlab.rack_uncaught_errors.count",
      "Count",
      "rails",
      "rack_uncaught_errors_total",
      "count",
      "Count",
      "None",
      "",
      "rack_uncaught_errors_total"
    ],
    [
      "Identity and security engineer",
      "Successful login CAPTCHA attempts",
      "Compare with failures to assess challenge friction.",
      "gitlab.successful_login_captcha_total",
      "Gauge",
      "rails",
      "successful_login_captcha_total",
      "gauge",
      "Count",
      "None",
      "Documented as a gauge with cumulative wording. Confirm reset behavior.",
      "successful_login_captcha_total"
    ],
    [
      "Identity and security engineer",
      "User session logins",
      "Check for a drop during authentication incidents.",
      "gitlab.user_session_logins.count",
      "Count",
      "rails",
      "user_session_logins_total",
      "count",
      "Count",
      "None",
      "",
      "user_session_logins_total"
    ],
    [
      "Identity and security engineer",
      "Application throttle utilization ratio",
      "Identify rules nearing their allowance.",
      "gitlab.application_rate_limiter_throttle_utilization_ratio_sum.count",
      "Sum",
      "rails_detailed",
      "gitlab_application_rate_limiter_throttle_utilization_ratio_sum",
      "count",
      "Unspecified",
      "gitlab.throttle_key, gitlab.peek, gitlab.feature_category",
      "Detailed labels can increase series count.",
      "gitlab_application_rate_limiter_throttle_utilization_ratio"
    ],
    [
      "Identity and security engineer",
      "Application throttle utilization ratio",
      "Identify rules nearing their allowance.",
      "gitlab.application_rate_limiter_throttle_utilization_ratio_samples.count",
      "Samples",
      "rails_detailed",
      "gitlab_application_rate_limiter_throttle_utilization_ratio_count",
      "count",
      "Count",
      "gitlab.throttle_key, gitlab.peek, gitlab.feature_category",
      "Detailed labels can increase series count.",
      "gitlab_application_rate_limiter_throttle_utilization_ratio"
    ],
    [
      "Application engineer",
      "Outbound HTTP calls",
      "Check for excess external requests per transaction.",
      "gitlab.external_http.count",
      "Count",
      "rails_detailed",
      "gitlab_external_http_total",
      "count",
      "Count",
      "gitlab.controller, gitlab.action, gitlab.endpoint_id",
      "Detailed labels can increase series count.",
      "gitlab_external_http_total"
    ],
    [
      "Application engineer",
      "GraphQL return type conflicts",
      "Investigate schema incompatibilities after a change.",
      "gitlab.graphql_return_type_conflicts.count",
      "Count",
      "rails_detailed",
      "gitlab_graphql_return_type_conflicts_total",
      "count",
      "Count",
      "gitlab.field, gitlab.operation, gitlab.types",
      "Detailed labels can increase series count.",
      "gitlab_graphql_return_type_conflicts_total"
    ],
    [
      "Application engineer",
      "Instrumented method execution time",
      "Locate expensive code paths.",
      "gitlab.method_call_duration_seconds_sum.count",
      "Sum",
      "rails_detailed",
      "gitlab_method_call_duration_seconds_sum",
      "count",
      "Unspecified",
      "gitlab.controller, gitlab.action, gitlab.module, gitlab.method",
      "Detailed labels can increase series count.",
      "gitlab_method_call_duration_seconds"
    ],
    [
      "Application engineer",
      "Instrumented method execution time",
      "Locate expensive code paths.",
      "gitlab.method_call_duration_seconds_samples.count",
      "Samples",
      "rails_detailed",
      "gitlab_method_call_duration_seconds_count",
      "count",
      "Count",
      "gitlab.controller, gitlab.action, gitlab.module, gitlab.method",
      "Detailed labels can increase series count.",
      "gitlab_method_call_duration_seconds"
    ],
    [
      "Application engineer",
      "Requests exceeding pagination limits",
      "Identify clients asking for unsupported pages.",
      "gitlab.page_out_of_bounds.count",
      "Count",
      "rails_detailed",
      "gitlab_page_out_of_bounds",
      "count",
      "Count",
      "gitlab.controller, gitlab.action, gitlab.bot",
      "Detailed labels can increase series count.",
      "gitlab_page_out_of_bounds"
    ],
    [
      "Platform engineer",
      "Successful Rails requests within their urgency target",
      "Divide by eligible requests to measure timely success.",
      "gitlab.sli_rails_request_apdex_success.count",
      "Count",
      "rails_detailed",
      "gitlab_sli_rails_request_apdex_success_total",
      "count",
      "Count",
      "gitlab.endpoint_id, gitlab.feature_category, gitlab.request_urgency",
      "Detailed labels can increase series count.",
      "gitlab_sli_rails_request_apdex_success_total"
    ],
    [
      "Platform engineer",
      "Rails requests evaluated against urgency targets",
      "Validate the denominator for timely success.",
      "gitlab.sli_rails_request_apdex.count",
      "Count",
      "rails_detailed",
      "gitlab_sli_rails_request_apdex_total",
      "count",
      "Count",
      "gitlab.endpoint_id, gitlab.feature_category, gitlab.request_urgency",
      "Detailed labels can increase series count.",
      "gitlab_sli_rails_request_apdex_total"
    ],
    [
      "Platform engineer",
      "Rails request error measurements",
      "Check the error indicator definition before treating samples as failed requests.",
      "gitlab.sli_rails_request_error.count",
      "Count",
      "rails_detailed",
      "gitlab_sli_rails_request_error_total",
      "count",
      "Count",
      "gitlab.endpoint_id, gitlab.feature_category, gitlab.request_urgency, gitlab.error",
      "Detailed labels can increase series count.",
      "gitlab_sli_rails_request_error_total"
    ],
    [
      "Application engineer",
      "Application transaction duration",
      "Compare transaction types to isolate slow work.",
      "gitlab.transaction_duration_seconds_sum.count",
      "Sum",
      "rails_detailed",
      "gitlab_transaction_duration_seconds_sum",
      "count",
      "Unspecified",
      "gitlab.controller, gitlab.action, gitlab.endpoint_id",
      "Detailed labels can increase series count.",
      "gitlab_transaction_duration_seconds"
    ],
    [
      "Application engineer",
      "Application transaction duration",
      "Compare transaction types to isolate slow work.",
      "gitlab.transaction_duration_seconds_samples.count",
      "Samples",
      "rails_detailed",
      "gitlab_transaction_duration_seconds_count",
      "count",
      "Count",
      "gitlab.controller, gitlab.action, gitlab.endpoint_id",
      "Detailed labels can increase series count.",
      "gitlab_transaction_duration_seconds"
    ],
    [
      "Application engineer",
      "Combined delay between Workhorse and Rails",
      "Normalize by matching transactions to track queue overhead.",
      "gitlab.transaction_rails_queue_duration.count",
      "Count",
      "rails_detailed",
      "gitlab_transaction_rails_queue_duration_total",
      "count",
      "Second",
      "gitlab.controller, gitlab.action, gitlab.endpoint_id",
      "Detailed labels can increase series count.",
      "gitlab_transaction_rails_queue_duration_total"
    ],
    [
      "Application engineer",
      "Combined view processing time",
      "Estimate rendering cost per transaction.",
      "gitlab.transaction_view_duration.count",
      "Count",
      "rails_detailed",
      "gitlab_transaction_view_duration_total",
      "count",
      "Second",
      "gitlab.controller, gitlab.action, gitlab.view, gitlab.endpoint_id",
      "Detailed labels can increase series count.",
      "gitlab_transaction_view_duration_total"
    ],
    [
      "Application engineer",
      "Time per view render",
      "Find slow templates.",
      "gitlab.view_rendering_duration_seconds_sum.count",
      "Sum",
      "rails_detailed",
      "gitlab_view_rendering_duration_seconds_sum",
      "count",
      "Unspecified",
      "gitlab.controller, gitlab.action, gitlab.view, gitlab.endpoint_id",
      "Detailed labels can increase series count.",
      "gitlab_view_rendering_duration_seconds"
    ],
    [
      "Application engineer",
      "Time per view render",
      "Find slow templates.",
      "gitlab.view_rendering_duration_seconds_samples.count",
      "Samples",
      "rails_detailed",
      "gitlab_view_rendering_duration_seconds_count",
      "count",
      "Count",
      "gitlab.controller, gitlab.action, gitlab.view, gitlab.endpoint_id",
      "Detailed labels can increase series count.",
      "gitlab_view_rendering_duration_seconds"
    ],
    [
      "Platform engineer",
      "Bootsnap compilation cache events",
      "Investigate cold startup after image changes.",
      "gitlab.bootsnap_compile_cache_events.count",
      "Count",
      "ruby_runtime",
      "gitlab_bootsnap_compile_cache_events_total",
      "count",
      "Count",
      "gitlab.event",
      "",
      "gitlab_bootsnap_compile_cache_events_total"
    ],
    [
      "Platform engineer",
      "Sidekiq memory violations handled by the watchdog",
      "Compare interventions with detected violations.",
      "gitlab.memwd_violations_handled.count",
      "Count",
      "ruby_runtime",
      "gitlab_memwd_violations_handled_total",
      "count",
      "Count",
      "None",
      "",
      "gitlab_memwd_violations_handled_total"
    ],
    [
      "Platform engineer",
      "Memory watchdog violations",
      "Check whether workers repeatedly exceed memory limits.",
      "gitlab.memwd_violations.count",
      "Count",
      "ruby_runtime",
      "gitlab_memwd_violations_total",
      "count",
      "Count",
      "None",
      "",
      "gitlab_memwd_violations_total"
    ],
    [
      "Platform engineer",
      "Rails primary process startup time",
      "Assess readiness delays after rollout.",
      "gitlab.rails_boot_time_seconds",
      "Gauge",
      "ruby_runtime",
      "gitlab_rails_boot_time_seconds",
      "gauge",
      "Second",
      "None",
      "",
      "gitlab_rails_boot_time_seconds"
    ],
    [
      "Platform engineer",
      "Maximum expected Ruby application threads",
      "Set a reference for thread demand.",
      "gitlab.ruby_threads_max_expected_threads",
      "Gauge",
      "ruby_runtime",
      "gitlab_ruby_threads_max_expected_threads",
      "gauge",
      "Count",
      "None",
      "",
      "gitlab_ruby_threads_max_expected_threads"
    ],
    [
      "Platform engineer",
      "Running Ruby application threads",
      "Identify pressure against expected concurrency.",
      "gitlab.ruby_threads_running_threads",
      "Gauge",
      "ruby_runtime",
      "gitlab_ruby_threads_running_threads",
      "gauge",
      "Count",
      "None",
      "",
      "gitlab_ruby_threads_running_threads"
    ],
    [
      "Platform engineer",
      "Resident process memory including shared pages",
      "Investigate sustained memory growth.",
      "gitlab.ruby_process_resident_memory_bytes",
      "Gauge",
      "ruby_runtime",
      "ruby_process_resident_memory_bytes",
      "gauge",
      "Byte",
      "None",
      "The YAML author flags this mapping for endpoint verification.",
      "ruby_process_resident_memory_bytes"
    ],
    [
      "Platform engineer",
      "Memory private to the process",
      "Identify workers accumulating private allocations.",
      "gitlab.ruby_process_unique_memory_bytes",
      "Gauge",
      "ruby_runtime",
      "ruby_process_unique_memory_bytes",
      "gauge",
      "Byte",
      "None",
      "The YAML author flags this mapping for endpoint verification.",
      "ruby_process_unique_memory_bytes"
    ],
    [
      "Platform engineer",
      "Process memory with shared pages apportioned",
      "Estimate combined memory without fully double counting shared pages.",
      "gitlab.ruby_process_proportional_memory_bytes",
      "Gauge",
      "ruby_runtime",
      "ruby_process_proportional_memory_bytes",
      "gauge",
      "Byte",
      "None",
      "The YAML author flags this mapping for endpoint verification.",
      "ruby_process_proportional_memory_bytes"
    ],
    [
      "Platform engineer",
      "Accumulated process CPU seconds",
      "Compare CPU consumption over equal intervals.",
      "gitlab.ruby_process_cpu_seconds.count",
      "Count",
      "ruby_runtime",
      "ruby_process_cpu_seconds_total",
      "count",
      "Second",
      "None",
      "The YAML author flags this mapping for endpoint verification. Type mismatch. Check exporter and mapping before calculating rates.",
      "ruby_process_cpu_seconds_total"
    ],
    [
      "Platform engineer",
      "Process file descriptor limit",
      "Check headroom against open descriptors.",
      "gitlab.ruby_process_max_fds",
      "Gauge",
      "ruby_runtime",
      "ruby_process_max_fds",
      "gauge",
      "Count",
      "None",
      "The YAML author flags this mapping for endpoint verification.",
      "ruby_process_max_fds"
    ],
    [
      "Platform engineer",
      "Open Ruby file descriptors",
      "Detect steady growth toward the limit.",
      "gitlab.ruby_file_descriptors",
      "Gauge",
      "ruby_runtime",
      "ruby_file_descriptors",
      "gauge",
      "Count",
      "None",
      "The YAML author flags this mapping for endpoint verification.",
      "ruby_file_descriptors"
    ],
    [
      "Platform engineer",
      "Process start timestamp in seconds",
      "Identify recent restarts using current time minus start time.",
      "gitlab.ruby_process_start_time_seconds",
      "Gauge",
      "ruby_runtime",
      "ruby_process_start_time_seconds",
      "gauge",
      "Second",
      "None",
      "The YAML author flags this mapping for endpoint verification.",
      "ruby_process_start_time_seconds"
    ],
    [
      "Platform engineer",
      "Ruby garbage collection time",
      "Verify the source type before assessing collection overhead.",
      "gitlab.ruby_gc_duration_seconds_sum.count",
      "Sum",
      "ruby_runtime",
      "ruby_gc_duration_seconds_sum",
      "count",
      "Unspecified",
      "None",
      "The YAML author flags this mapping for endpoint verification. GitLab lists a single counter. Verify both histogram series exist before computing a mean.",
      "ruby_gc_duration_seconds"
    ],
    [
      "Platform engineer",
      "Ruby garbage collection time",
      "Verify the source type before assessing collection overhead.",
      "gitlab.ruby_gc_duration_seconds_samples.count",
      "Samples",
      "ruby_runtime",
      "ruby_gc_duration_seconds_count",
      "count",
      "Count",
      "None",
      "The YAML author flags this mapping for endpoint verification. GitLab lists a single counter. Verify both histogram series exist before computing a mean.",
      "ruby_gc_duration_seconds"
    ],
    [
      "Search engineer",
      "Global search duration",
      "Assess search responsiveness after index changes.",
      "gitlab.global_search_duration_seconds_sum.count",
      "Sum",
      "search",
      "gitlab_global_search_duration_seconds_sum",
      "count",
      "Unspecified",
      "gitlab.search_type, gitlab.search_level, gitlab.search_scope",
      "",
      "gitlab_global_search_duration_seconds"
    ],
    [
      "Search engineer",
      "Global search duration",
      "Assess search responsiveness after index changes.",
      "gitlab.global_search_duration_seconds_samples.count",
      "Samples",
      "search",
      "gitlab_global_search_duration_seconds_count",
      "count",
      "Count",
      "gitlab.search_type, gitlab.search_level, gitlab.search_scope",
      "",
      "gitlab_global_search_duration_seconds"
    ],
    [
      "Search engineer",
      "Advanced search feature settings",
      "Compare configuration across environments.",
      "gitlab.search_advanced_boolean_settings",
      "Gauge",
      "search",
      "search_advanced_boolean_settings",
      "gauge",
      "Unspecified",
      "gitlab.name",
      "",
      "search_advanced_boolean_settings"
    ],
    [
      "Search engineer",
      "Advanced index repair operations",
      "Check for recurring index inconsistencies.",
      "gitlab.search_advanced_index_repair.count",
      "Count",
      "search",
      "search_advanced_index_repair_total",
      "count",
      "Count",
      "gitlab.document_type",
      "",
      "search_advanced_index_repair_total"
    ],
    [
      "Search engineer",
      "Zoekt calls from Sidekiq",
      "Compare background search demand with web traffic.",
      "gitlab.sidekiq_zoekt_requests.count",
      "Count",
      "search",
      "sidekiq_zoekt_requests_total",
      "count",
      "Count",
      "gitlab.queue, gitlab.boundary, gitlab.external_dependencies, gitlab.feature_category, gitlab.job_status, gitlab.urgency, gitlab.destination_shard_redis",
      "",
      "sidekiq_zoekt_requests_total"
    ],
    [
      "Search engineer",
      "Time spent on Zoekt calls in Sidekiq",
      "Check whether search delays background work.",
      "gitlab.sidekiq_zoekt_requests_duration_seconds_sum.count",
      "Sum",
      "search",
      "sidekiq_zoekt_requests_duration_seconds_sum",
      "count",
      "Unspecified",
      "gitlab.queue, gitlab.boundary, gitlab.external_dependencies, gitlab.feature_category, gitlab.job_status, gitlab.urgency, gitlab.destination_shard_redis",
      "",
      "sidekiq_zoekt_requests_duration_seconds"
    ],
    [
      "Search engineer",
      "Time spent on Zoekt calls in Sidekiq",
      "Check whether search delays background work.",
      "gitlab.sidekiq_zoekt_requests_duration_seconds_samples.count",
      "Samples",
      "search",
      "sidekiq_zoekt_requests_duration_seconds_count",
      "count",
      "Count",
      "gitlab.queue, gitlab.boundary, gitlab.external_dependencies, gitlab.feature_category, gitlab.job_status, gitlab.urgency, gitlab.destination_shard_redis",
      "",
      "sidekiq_zoekt_requests_duration_seconds"
    ],
    [
      "Search engineer",
      "Last indexing timestamp",
      "Subtract from current time to assess freshness.",
      "gitlab.search_zoekt_last_indexed_at_timestamp_seconds",
      "Gauge",
      "search",
      "search_zoekt_last_indexed_at_timestamp_seconds",
      "gauge",
      "Unspecified",
      "gitlab.zoekt_node_id, gitlab.zoekt_node_name",
      "",
      "search_zoekt_last_indexed_at_timestamp_seconds"
    ],
    [
      "Search engineer",
      "Expected Zoekt version information",
      "Check version expectations during upgrades.",
      "gitlab.search_zoekt_expected_version_info",
      "Gauge",
      "search",
      "search_zoekt_expected_version_info",
      "gauge",
      "Unspecified",
      "gitlab.version",
      "",
      "search_zoekt_expected_version_info"
    ],
    [
      "Search engineer",
      "Zoekt indexing tasks completed within target",
      "Measure timely indexing against eligible tasks.",
      "gitlab.sli_search_zoekt_tasks_apdex_success.count",
      "Count",
      "search",
      "gitlab_sli_search_zoekt_tasks_apdex_success_total",
      "count",
      "Count",
      "gitlab.zoekt_node, gitlab.task_type",
      "",
      "gitlab_sli_search_zoekt_tasks_apdex_success_total"
    ],
    [
      "Search engineer",
      "Indexing tasks evaluated for timeliness",
      "Check coverage of the indexing target.",
      "gitlab.sli_search_zoekt_tasks_apdex.count",
      "Count",
      "search",
      "gitlab_sli_search_zoekt_tasks_apdex_total",
      "count",
      "Count",
      "gitlab.zoekt_node, gitlab.task_type",
      "",
      "gitlab_sli_search_zoekt_tasks_apdex_total"
    ],
    [
      "Search engineer",
      "Indexing task errors",
      "Investigate missing recent commits in search.",
      "gitlab.sli_search_zoekt_tasks_error.count",
      "Count",
      "search",
      "gitlab_sli_search_zoekt_tasks_error_total",
      "count",
      "Count",
      "gitlab.zoekt_node, gitlab.task_type",
      "",
      "gitlab_sli_search_zoekt_tasks_error_total"
    ],
    [
      "Search engineer",
      "Indexing tasks covered by the reliability indicator",
      "Normalize indexing errors by workload.",
      "gitlab.sli_search_zoekt_tasks.count",
      "Count",
      "search",
      "gitlab_sli_search_zoekt_tasks_total",
      "count",
      "Count",
      "gitlab.zoekt_node, gitlab.task_type",
      "",
      "gitlab_sli_search_zoekt_tasks_total"
    ],
    [
      "Search engineer",
      "New Zoekt tasks queued",
      "Compare arrivals with processing capacity.",
      "gitlab.sli_search_zoekt_tasks_requests.count",
      "Count",
      "search",
      "gitlab_sli_search_zoekt_tasks_requests_total",
      "count",
      "Count",
      "gitlab.zoekt_node, gitlab.task_type",
      "",
      "gitlab_sli_search_zoekt_tasks_requests_total"
    ],
    [
      "Search engineer",
      "Total duration of a Zoekt task",
      "Assess overall indexing speed.",
      "gitlab.search_zoekt_task_duration_seconds_sum.count",
      "Sum",
      "search",
      "gitlab_search_zoekt_task_duration_seconds_sum",
      "count",
      "Unspecified",
      "gitlab.zoekt_node, gitlab.task_type",
      "",
      "gitlab_search_zoekt_task_duration_seconds"
    ],
    [
      "Search engineer",
      "Total duration of a Zoekt task",
      "Assess overall indexing speed.",
      "gitlab.search_zoekt_task_duration_seconds_samples.count",
      "Samples",
      "search",
      "gitlab_search_zoekt_task_duration_seconds_count",
      "count",
      "Count",
      "gitlab.zoekt_node, gitlab.task_type",
      "",
      "gitlab_search_zoekt_task_duration_seconds"
    ],
    [
      "Search engineer",
      "Time a Zoekt task waits in the queue",
      "Identify insufficient worker capacity.",
      "gitlab.search_zoekt_task_queue_duration_seconds_sum.count",
      "Sum",
      "search",
      "gitlab_search_zoekt_task_queue_duration_seconds_sum",
      "count",
      "Unspecified",
      "gitlab.zoekt_node, gitlab.task_type",
      "",
      "gitlab_search_zoekt_task_queue_duration_seconds"
    ],
    [
      "Search engineer",
      "Time a Zoekt task waits in the queue",
      "Identify insufficient worker capacity.",
      "gitlab.search_zoekt_task_queue_duration_seconds_samples.count",
      "Samples",
      "search",
      "gitlab_search_zoekt_task_queue_duration_seconds_count",
      "count",
      "Count",
      "gitlab.zoekt_node, gitlab.task_type",
      "",
      "gitlab_search_zoekt_task_queue_duration_seconds"
    ],
    [
      "Search engineer",
      "Time actively processing a Zoekt task",
      "Investigate slower indexing per task.",
      "gitlab.search_zoekt_task_processing_duration_seconds_sum.count",
      "Sum",
      "search",
      "gitlab_search_zoekt_task_processing_duration_seconds_sum",
      "count",
      "Unspecified",
      "gitlab.zoekt_node, gitlab.task_type",
      "",
      "gitlab_search_zoekt_task_processing_duration_seconds"
    ],
    [
      "Search engineer",
      "Time actively processing a Zoekt task",
      "Investigate slower indexing per task.",
      "gitlab.search_zoekt_task_processing_duration_seconds_samples.count",
      "Samples",
      "search",
      "gitlab_search_zoekt_task_processing_duration_seconds_count",
      "count",
      "Count",
      "gitlab.zoekt_node, gitlab.task_type",
      "",
      "gitlab_search_zoekt_task_processing_duration_seconds"
    ],
    [
      "Search engineer",
      "Namespaces for which replica placement failed",
      "Review available node capacity.",
      "gitlab.search_zoekt_rollout_planning_failures.count",
      "Count",
      "search",
      "search_zoekt_rollout_planning_failures_total",
      "count",
      "Count",
      "None",
      "",
      "search_zoekt_rollout_planning_failures_total"
    ],
    [
      "Search engineer",
      "Elasticsearch request duration",
      "Isolate slow advanced search calls.",
      "gitlab.http_elasticsearch_requests_duration_seconds_sum.count",
      "Sum",
      "search_detailed",
      "http_elasticsearch_requests_duration_seconds_sum",
      "count",
      "Unspecified",
      "gitlab.controller, gitlab.action, gitlab.endpoint_id",
      "Detailed labels can increase series count.",
      "http_elasticsearch_requests_duration_seconds"
    ],
    [
      "Search engineer",
      "Elasticsearch request duration",
      "Isolate slow advanced search calls.",
      "gitlab.http_elasticsearch_requests_duration_seconds_samples.count",
      "Samples",
      "search_detailed",
      "http_elasticsearch_requests_duration_seconds_count",
      "count",
      "Count",
      "gitlab.controller, gitlab.action, gitlab.endpoint_id",
      "Detailed labels can increase series count.",
      "http_elasticsearch_requests_duration_seconds"
    ],
    [
      "Search engineer",
      "Elasticsearch request volume",
      "Compare backend load before and after routing changes.",
      "gitlab.http_elasticsearch_requests.count",
      "Count",
      "search_detailed",
      "http_elasticsearch_requests_total",
      "count",
      "Count",
      "gitlab.controller, gitlab.action, gitlab.endpoint_id",
      "Detailed labels can increase series count.",
      "http_elasticsearch_requests_total"
    ],
    [
      "Search engineer",
      "Zoekt HTTP call duration",
      "Check code search backend latency.",
      "gitlab.http_zoekt_requests_duration_seconds_sum.count",
      "Sum",
      "search_detailed",
      "http_zoekt_requests_duration_seconds_sum",
      "count",
      "Unspecified",
      "gitlab.controller, gitlab.action, gitlab.feature_category, gitlab.endpoint_id",
      "Detailed labels can increase series count.",
      "http_zoekt_requests_duration_seconds"
    ],
    [
      "Search engineer",
      "Zoekt HTTP call duration",
      "Check code search backend latency.",
      "gitlab.http_zoekt_requests_duration_seconds_samples.count",
      "Samples",
      "search_detailed",
      "http_zoekt_requests_duration_seconds_count",
      "count",
      "Count",
      "gitlab.controller, gitlab.action, gitlab.feature_category, gitlab.endpoint_id",
      "Detailed labels can increase series count.",
      "http_zoekt_requests_duration_seconds"
    ],
    [
      "Search engineer",
      "Zoekt HTTP request volume",
      "Track traffic as code search rolls out.",
      "gitlab.http_zoekt_requests.count",
      "Count",
      "search_detailed",
      "http_zoekt_requests_total",
      "count",
      "Count",
      "gitlab.controller, gitlab.action, gitlab.feature_category, gitlab.endpoint_id",
      "Detailed labels can increase series count.",
      "http_zoekt_requests_total"
    ],
    [
      "Search engineer",
      "Age of the oldest pending indexing task",
      "Investigate stale results despite a small queue.",
      "gitlab.search_zoekt_indexing_lag_seconds",
      "Gauge",
      "search_detailed",
      "search_zoekt_indexing_lag_seconds",
      "gauge",
      "Second",
      "gitlab.zoekt_node_id, gitlab.zoekt_node_name, gitlab.pid",
      "Detailed labels can increase series count.",
      "search_zoekt_indexing_lag_seconds"
    ],
    [
      "Search engineer",
      "Zoekt searches meeting the service target",
      "Measure timely search success.",
      "gitlab.sli_global_search_apdex_success.count",
      "Count",
      "search_detailed",
      "gitlab_sli_global_search_apdex_success_total",
      "count",
      "Count",
      "gitlab.search_type, gitlab.search_level, gitlab.search_scope, gitlab.endpoint_id",
      "Detailed labels can increase series count.",
      "gitlab_sli_global_search_apdex_success_total"
    ],
    [
      "Search engineer",
      "Zoekt searches evaluated for timeliness",
      "Check coverage of search performance targets.",
      "gitlab.sli_global_search_apdex.count",
      "Count",
      "search_detailed",
      "gitlab_sli_global_search_apdex_total",
      "count",
      "Count",
      "gitlab.search_type, gitlab.search_level, gitlab.search_scope, gitlab.endpoint_id",
      "Detailed labels can increase series count.",
      "gitlab_sli_global_search_apdex_total"
    ],
    [
      "Search engineer",
      "Zoekt search errors",
      "Compare with search volume during incidents.",
      "gitlab.sli_global_search_error.count",
      "Count",
      "search_detailed",
      "gitlab_sli_global_search_error_total",
      "count",
      "Count",
      "gitlab.search_type, gitlab.search_level, gitlab.search_scope, gitlab.endpoint_id",
      "Detailed labels can increase series count.",
      "gitlab_sli_global_search_error_total"
    ],
    [
      "Search engineer",
      "Global searches in the reliability measure",
      "Calculate error share for matching traffic.",
      "gitlab.sli_global_search.count",
      "Count",
      "search_detailed",
      "gitlab_sli_global_search_total",
      "count",
      "Count",
      "gitlab.search_type, gitlab.search_level, gitlab.search_scope, gitlab.endpoint_id",
      "Detailed labels can increase series count.",
      "gitlab_sli_global_search_total"
    ],
    [
      "DevSecOps engineer",
      "OpenBao request duration",
      "Investigate delays retrieving secrets.",
      "gitlab.openbao_request_duration_seconds_sum.count",
      "Sum",
      "security",
      "gitlab_openbao_request_duration_seconds_sum",
      "count",
      "Unspecified",
      "gitlab.operation, gitlab.outcome",
      "",
      "gitlab_openbao_request_duration_seconds"
    ],
    [
      "DevSecOps engineer",
      "OpenBao request duration",
      "Investigate delays retrieving secrets.",
      "gitlab.openbao_request_duration_seconds_samples.count",
      "Samples",
      "security",
      "gitlab_openbao_request_duration_seconds_count",
      "count",
      "Count",
      "gitlab.operation, gitlab.outcome",
      "",
      "gitlab_openbao_request_duration_seconds"
    ],
    [
      "DevSecOps engineer",
      "OpenBao request errors",
      "Identify failed secret operations.",
      "gitlab.openbao_request_errors.count",
      "Count",
      "security",
      "gitlab_openbao_request_errors_total",
      "count",
      "Count",
      "gitlab.operation, gitlab.error_type",
      "",
      "gitlab_openbao_request_errors_total"
    ],
    [
      "DevSecOps engineer",
      "OpenBao requests",
      "Normalize failures by secrets traffic.",
      "gitlab.openbao_requests.count",
      "Count",
      "security",
      "gitlab_openbao_requests_total",
      "count",
      "Count",
      "gitlab.operation, gitlab.method, gitlab.outcome",
      "",
      "gitlab_openbao_requests_total"
    ],
    [
      "DevSecOps engineer",
      "Secrets Manager entitlement decisions",
      "Check feature availability after license changes.",
      "gitlab.secrets_manager_entitlement_resolutions.count",
      "Count",
      "security",
      "gitlab_secrets_manager_entitlement_resolutions_total",
      "count",
      "Count",
      "gitlab.source",
      "",
      "gitlab_secrets_manager_entitlement_resolutions_total"
    ],
    [
      "DevSecOps engineer",
      "Time to evaluate policy approvals",
      "Investigate slow merge approval checks.",
      "gitlab.security_policies_approval_evaluation_latency_seconds_sum.count",
      "Sum",
      "security",
      "gitlab_security_policies_approval_evaluation_latency_seconds_sum",
      "count",
      "Second",
      "gitlab.result",
      "",
      "gitlab_security_policies_approval_evaluation_latency_seconds"
    ],
    [
      "DevSecOps engineer",
      "Time to evaluate policy approvals",
      "Investigate slow merge approval checks.",
      "gitlab.security_policies_approval_evaluation_latency_seconds_samples.count",
      "Samples",
      "security",
      "gitlab_security_policies_approval_evaluation_latency_seconds_count",
      "count",
      "Count",
      "gitlab.result",
      "",
      "gitlab_security_policies_approval_evaluation_latency_seconds"
    ],
    [
      "DevSecOps engineer",
      "Skipped approval evaluations",
      "Review why expected checks did not run.",
      "gitlab.security_policies_approval_evaluation_skipped.count",
      "Count",
      "security",
      "gitlab_security_policies_approval_evaluation_skipped_total",
      "count",
      "Count",
      "gitlab.report_type, gitlab.ingestion_pending",
      "",
      "gitlab_security_policies_approval_evaluation_skipped_total"
    ],
    [
      "DevSecOps engineer",
      "Time to create security policies",
      "Check delays when onboarding groups.",
      "gitlab.security_policies_policy_creation_duration_seconds_sum.count",
      "Sum",
      "security",
      "gitlab_security_policies_policy_creation_duration_seconds_sum",
      "count",
      "Unspecified",
      "None",
      "",
      "gitlab_security_policies_policy_creation_duration_seconds"
    ],
    [
      "DevSecOps engineer",
      "Time to create security policies",
      "Check delays when onboarding groups.",
      "gitlab.security_policies_policy_creation_duration_seconds_samples.count",
      "Samples",
      "security",
      "gitlab_security_policies_policy_creation_duration_seconds_count",
      "count",
      "Count",
      "None",
      "",
      "gitlab_security_policies_policy_creation_duration_seconds"
    ],
    [
      "DevSecOps engineer",
      "Time to delete policies",
      "Investigate slow policy removal.",
      "gitlab.security_policies_policy_deletion_duration_seconds_sum.count",
      "Sum",
      "security",
      "gitlab_security_policies_policy_deletion_duration_seconds_sum",
      "count",
      "Unspecified",
      "None",
      "",
      "gitlab_security_policies_policy_deletion_duration_seconds"
    ],
    [
      "DevSecOps engineer",
      "Time to delete policies",
      "Investigate slow policy removal.",
      "gitlab.security_policies_policy_deletion_duration_seconds_samples.count",
      "Samples",
      "security",
      "gitlab_security_policies_policy_deletion_duration_seconds_count",
      "count",
      "Count",
      "None",
      "",
      "gitlab_security_policies_policy_deletion_duration_seconds"
    ],
    [
      "DevSecOps engineer",
      "Time to synchronize policies",
      "Assess propagation delay after changes.",
      "gitlab.security_policies_policy_sync_duration_seconds_sum.count",
      "Sum",
      "security",
      "gitlab_security_policies_policy_sync_duration_seconds_sum",
      "count",
      "Unspecified",
      "None",
      "",
      "gitlab_security_policies_policy_sync_duration_seconds"
    ],
    [
      "DevSecOps engineer",
      "Time to synchronize policies",
      "Assess propagation delay after changes.",
      "gitlab.security_policies_policy_sync_duration_seconds_samples.count",
      "Samples",
      "security",
      "gitlab_security_policies_policy_sync_duration_seconds_count",
      "count",
      "Count",
      "None",
      "",
      "gitlab_security_policies_policy_sync_duration_seconds"
    ],
    [
      "DevSecOps engineer",
      "Time to render scan execution configuration",
      "Check whether policy rendering delays pipeline setup.",
      "gitlab.security_policies_scan_execution_configuration_rendering_seconds_sum.count",
      "Sum",
      "security",
      "gitlab_security_policies_scan_execution_configuration_rendering_seconds_sum",
      "count",
      "Unspecified",
      "None",
      "",
      "gitlab_security_policies_scan_execution_configuration_rendering_seconds"
    ],
    [
      "DevSecOps engineer",
      "Time to render scan execution configuration",
      "Check whether policy rendering delays pipeline setup.",
      "gitlab.security_policies_scan_execution_configuration_rendering_seconds_samples.count",
      "Samples",
      "security",
      "gitlab_security_policies_scan_execution_configuration_rendering_seconds_count",
      "count",
      "Count",
      "None",
      "",
      "gitlab_security_policies_scan_execution_configuration_rendering_seconds"
    ],
    [
      "DevSecOps engineer",
      "Time to process scan results",
      "Investigate late security decisions.",
      "gitlab.security_policies_scan_result_process_duration_seconds_sum.count",
      "Sum",
      "security",
      "gitlab_security_policies_scan_result_process_duration_seconds_sum",
      "count",
      "Unspecified",
      "None",
      "",
      "gitlab_security_policies_scan_result_process_duration_seconds"
    ],
    [
      "DevSecOps engineer",
      "Time to process scan results",
      "Investigate late security decisions.",
      "gitlab.security_policies_scan_result_process_duration_seconds_samples.count",
      "Samples",
      "security",
      "gitlab_security_policies_scan_result_process_duration_seconds_count",
      "count",
      "Count",
      "None",
      "",
      "gitlab_security_policies_scan_result_process_duration_seconds"
    ],
    [
      "DevSecOps engineer",
      "Projects queued for policy synchronization",
      "Estimate workload after a group policy change.",
      "gitlab.security_policies_sync_fanout_projects.count",
      "Count",
      "security",
      "gitlab_security_policies_sync_fanout_projects_total",
      "count",
      "Count",
      "gitlab.trigger",
      "",
      "gitlab_security_policies_sync_fanout_projects_total"
    ],
    [
      "DevSecOps engineer",
      "Time to synchronize open merge requests",
      "Check how quickly existing reviews reflect new rules.",
      "gitlab.security_policies_sync_opened_merge_requests_duration_seconds_sum.count",
      "Sum",
      "security",
      "gitlab_security_policies_sync_opened_merge_requests_duration_seconds_sum",
      "count",
      "Unspecified",
      "None",
      "",
      "gitlab_security_policies_sync_opened_merge_requests_duration_seconds"
    ],
    [
      "DevSecOps engineer",
      "Time to synchronize open merge requests",
      "Check how quickly existing reviews reflect new rules.",
      "gitlab.security_policies_sync_opened_merge_requests_duration_seconds_samples.count",
      "Samples",
      "security",
      "gitlab_security_policies_sync_opened_merge_requests_duration_seconds_count",
      "count",
      "Count",
      "None",
      "",
      "gitlab_security_policies_sync_opened_merge_requests_duration_seconds"
    ],
    [
      "DevSecOps engineer",
      "Time to update policy configuration",
      "Identify slow configuration changes.",
      "gitlab.security_policies_update_configuration_duration_seconds_sum.count",
      "Sum",
      "security",
      "gitlab_security_policies_update_configuration_duration_seconds_sum",
      "count",
      "Unspecified",
      "None",
      "",
      "gitlab_security_policies_update_configuration_duration_seconds"
    ],
    [
      "DevSecOps engineer",
      "Time to update policy configuration",
      "Identify slow configuration changes.",
      "gitlab.security_policies_update_configuration_duration_seconds_samples.count",
      "Samples",
      "security",
      "gitlab_security_policies_update_configuration_duration_seconds_count",
      "count",
      "Count",
      "None",
      "",
      "gitlab_security_policies_update_configuration_duration_seconds"
    ],
    [
      "DevSecOps engineer",
      "OpenBao client calls marked as errors",
      "Measure reliability using matching client calls.",
      "gitlab.sli_openbao_client_calls_error.count",
      "Count",
      "security",
      "gitlab_sli_openbao_client_calls_error_total",
      "count",
      "Count",
      "gitlab.operation",
      "",
      "gitlab_sli_openbao_client_calls_error_total"
    ],
    [
      "DevSecOps engineer",
      "OpenBao client calls in the service indicator",
      "Check coverage before interpreting the error share.",
      "gitlab.sli_openbao_client_calls.count",
      "Count",
      "security",
      "gitlab_sli_openbao_client_calls_total",
      "count",
      "Count",
      "gitlab.operation",
      "",
      "gitlab_sli_openbao_client_calls_total"
    ],
    [
      "DevSecOps engineer",
      "Secret validity check outcomes",
      "Distinguish abandoned checks from completed validations.",
      "gitlab.validity_check_outcomes.count",
      "Count",
      "security",
      "validity_check_outcomes_total",
      "count",
      "Count",
      "gitlab.token_type, gitlab.verifier, gitlab.trigger, gitlab.outcome, gitlab.reason",
      "",
      "validity_check_outcomes_total"
    ],
    [
      "DevSecOps engineer",
      "Partner API response time for secret checks",
      "Identify a slow validation provider.",
      "gitlab.validity_check_partner_api_duration_seconds_sum.count",
      "Sum",
      "security",
      "validity_check_partner_api_duration_seconds_sum",
      "count",
      "Unspecified",
      "gitlab.partner",
      "",
      "validity_check_partner_api_duration_seconds"
    ],
    [
      "DevSecOps engineer",
      "Partner API response time for secret checks",
      "Identify a slow validation provider.",
      "gitlab.validity_check_partner_api_duration_seconds_samples.count",
      "Samples",
      "security",
      "validity_check_partner_api_duration_seconds_count",
      "count",
      "Count",
      "gitlab.partner",
      "",
      "validity_check_partner_api_duration_seconds"
    ],
    [
      "DevSecOps engineer",
      "Partner API requests for secret checks",
      "Estimate external validation demand.",
      "gitlab.validity_check_partner_api_requests.count",
      "Count",
      "security",
      "validity_check_partner_api_requests_total",
      "count",
      "Count",
      "gitlab.partner, gitlab.status, gitlab.error_type",
      "",
      "validity_check_partner_api_requests_total"
    ],
    [
      "DevSecOps engineer",
      "Rate limits encountered during secret checks",
      "Check whether quotas restrict validation.",
      "gitlab.validity_check_rate_limit_hits.count",
      "Count",
      "security",
      "validity_check_rate_limit_hits_total",
      "count",
      "Count",
      "gitlab.limit_type",
      "",
      "validity_check_rate_limit_hits_total"
    ],
    [
      "DevSecOps engineer",
      "Policy synchronization failures",
      "Investigate projects missing the latest rules.",
      "gitlab.security_policies_sync_failures.count",
      "Count",
      "security_detailed",
      "gitlab_security_policies_sync_failures_total",
      "count",
      "Count",
      "gitlab.error_class",
      "Detailed labels can increase series count.",
      "gitlab_security_policies_sync_failures_total"
    ],
    [
      "DevSecOps engineer",
      "Network errors during secret checks",
      "Investigate reachability before interpreting validation results.",
      "gitlab.validity_check_network_errors.count",
      "Count",
      "security_detailed",
      "validity_check_network_errors_total",
      "count",
      "Count",
      "gitlab.partner, gitlab.error_class",
      "Detailed labels can increase series count.",
      "validity_check_network_errors_total"
    ],
    [
      "Platform engineer",
      "CPU seconds consumed per Sidekiq job",
      "Identify compute-intensive background jobs.",
      "gitlab.sidekiq_jobs_cpu_seconds_sum.count",
      "Sum",
      "sidekiq",
      "sidekiq_jobs_cpu_seconds_sum",
      "count",
      "Second",
      "gitlab.queue, gitlab.feature_category, gitlab.urgency",
      "The YAML author flags this mapping for endpoint verification.",
      "sidekiq_jobs_cpu_seconds"
    ],
    [
      "Platform engineer",
      "CPU seconds consumed per Sidekiq job",
      "Identify compute-intensive background jobs.",
      "gitlab.sidekiq_jobs_cpu_seconds_samples.count",
      "Samples",
      "sidekiq",
      "sidekiq_jobs_cpu_seconds_count",
      "count",
      "Count",
      "gitlab.queue, gitlab.feature_category, gitlab.urgency",
      "The YAML author flags this mapping for endpoint verification.",
      "sidekiq_jobs_cpu_seconds"
    ],
    [
      "Platform engineer",
      "Time to complete a Sidekiq job",
      "Compare elapsed and CPU time to identify waiting.",
      "gitlab.sidekiq_jobs_completion_seconds_sum.count",
      "Sum",
      "sidekiq",
      "sidekiq_jobs_completion_seconds_sum",
      "count",
      "Second",
      "gitlab.queue, gitlab.feature_category, gitlab.urgency, gitlab.job_status",
      "The YAML author flags this mapping for endpoint verification.",
      "sidekiq_jobs_completion_seconds"
    ],
    [
      "Platform engineer",
      "Time to complete a Sidekiq job",
      "Compare elapsed and CPU time to identify waiting.",
      "gitlab.sidekiq_jobs_completion_seconds_samples.count",
      "Samples",
      "sidekiq",
      "sidekiq_jobs_completion_seconds_count",
      "count",
      "Count",
      "gitlab.queue, gitlab.feature_category, gitlab.urgency, gitlab.job_status",
      "The YAML author flags this mapping for endpoint verification.",
      "sidekiq_jobs_completion_seconds"
    ],
    [
      "Platform engineer",
      "Time in the Sidekiq queue before execution",
      "Distinguish worker scarcity from slow execution.",
      "gitlab.sidekiq_jobs_queue_duration_seconds_sum.count",
      "Sum",
      "sidekiq",
      "sidekiq_jobs_queue_duration_seconds_sum",
      "count",
      "Unspecified",
      "gitlab.queue, gitlab.feature_category, gitlab.urgency",
      "The YAML author flags this mapping for endpoint verification.",
      "sidekiq_jobs_queue_duration_seconds"
    ],
    [
      "Platform engineer",
      "Time in the Sidekiq queue before execution",
      "Distinguish worker scarcity from slow execution.",
      "gitlab.sidekiq_jobs_queue_duration_seconds_samples.count",
      "Samples",
      "sidekiq",
      "sidekiq_jobs_queue_duration_seconds_count",
      "count",
      "Count",
      "gitlab.queue, gitlab.feature_category, gitlab.urgency",
      "The YAML author flags this mapping for endpoint verification.",
      "sidekiq_jobs_queue_duration_seconds"
    ],
    [
      "Platform engineer",
      "Failed Sidekiq jobs",
      "Investigate recurring background failures.",
      "gitlab.sidekiq_jobs_failed.count",
      "Count",
      "sidekiq",
      "sidekiq_jobs_failed_total",
      "count",
      "Count",
      "gitlab.queue, gitlab.feature_category, gitlab.urgency",
      "The YAML author flags this mapping for endpoint verification.",
      "sidekiq_jobs_failed_total"
    ],
    [
      "Platform engineer",
      "Retried Sidekiq jobs",
      "Check whether retries amplify workload.",
      "gitlab.sidekiq_jobs_retried.count",
      "Count",
      "sidekiq",
      "sidekiq_jobs_retried_total",
      "count",
      "Count",
      "gitlab.queue, gitlab.feature_category, gitlab.urgency",
      "The YAML author flags this mapping for endpoint verification.",
      "sidekiq_jobs_retried_total"
    ],
    [
      "Platform engineer",
      "Jobs running in Sidekiq",
      "Assess current worker occupancy.",
      "gitlab.sidekiq_running_jobs",
      "Gauge",
      "sidekiq",
      "sidekiq_running_jobs",
      "gauge",
      "Count",
      "gitlab.queue, gitlab.feature_category, gitlab.urgency",
      "The YAML author flags this mapping for endpoint verification.",
      "sidekiq_running_jobs"
    ],
    [
      "Platform engineer",
      "Sidekiq concurrency capacity",
      "Compare running jobs with capacity before scaling.",
      "gitlab.sidekiq_concurrency",
      "Gauge",
      "sidekiq",
      "sidekiq_concurrency",
      "gauge",
      "Count",
      "None",
      "The YAML author flags this mapping for endpoint verification.",
      "sidekiq_concurrency"
    ],
    [
      "Search engineer",
      "Zoekt processing queue length",
      "Check whether indexing work is accumulating.",
      "gitlab.search_zoekt_task_processing_queue_size",
      "Gauge",
      "zoekt_exporter",
      "search_zoekt_task_processing_queue_size",
      "gauge",
      "Count",
      "gitlab.node_name, gitlab.node_id",
      "",
      "search_zoekt_task_processing_queue_size"
    ],
    [
      "Search engineer",
      "Repositories by index schema version",
      "Monitor progress of a schema migration.",
      "gitlab.search_zoekt_repositories_schema_version_count",
      "Gauge",
      "zoekt_exporter",
      "search_zoekt_repositories_schema_version_count",
      "gauge",
      "Count",
      "gitlab.target_schema_version, gitlab.zoekt_node_id, gitlab.zoekt_node_name",
      "",
      "search_zoekt_repositories_schema_version_count"
    ],
    [
      "Search engineer",
      "Zoekt nodes by status",
      "Identify loss of healthy search capacity.",
      "gitlab.search_zoekt_nodes_status",
      "Gauge",
      "zoekt_exporter",
      "search_zoekt_nodes_status",
      "gauge",
      "Unspecified",
      "gitlab.zoekt_node_id, gitlab.zoekt_node_name",
      "",
      "search_zoekt_nodes_status"
    ],
    [
      "Search engineer",
      "Unclaimed storage per node",
      "Review placement capacity before adding replicas.",
      "gitlab.search_zoekt_node_unclaimed_storage_bytes",
      "Gauge",
      "zoekt_exporter",
      "search_zoekt_node_unclaimed_storage_bytes",
      "gauge",
      "Byte",
      "gitlab.zoekt_node_id, gitlab.zoekt_node_name",
      "",
      "search_zoekt_node_unclaimed_storage_bytes"
    ],
    [
      "Search engineer",
      "Percentage of node storage used",
      "Identify nodes nearing storage limits.",
      "gitlab.search_zoekt_node_storage_percent_used",
      "Gauge",
      "zoekt_exporter",
      "search_zoekt_node_storage_percent_used",
      "gauge",
      "Ratio",
      "gitlab.zoekt_node_id, gitlab.zoekt_node_name",
      "",
      "search_zoekt_node_storage_percent_used"
    ],
    [
      "Search engineer",
      "Repositories by indexing state",
      "Find repositories stuck in transitional states.",
      "gitlab.search_zoekt_repositories_states_total",
      "Gauge",
      "zoekt_exporter",
      "search_zoekt_repositories_states_total",
      "gauge",
      "Count",
      "gitlab.state",
      "",
      "search_zoekt_repositories_states_total"
    ],
    [
      "Search engineer",
      "Indexes by state",
      "Check recovery after a node outage.",
      "gitlab.search_zoekt_indices_states",
      "Gauge",
      "zoekt_exporter",
      "search_zoekt_indices_states",
      "gauge",
      "Count",
      "gitlab.state",
      "",
      "search_zoekt_indices_states"
    ],
    [
      "Search engineer",
      "Indexes by storage watermark level",
      "Identify storage pressure before placement fails.",
      "gitlab.search_zoekt_indices_watermark_levels",
      "Gauge",
      "zoekt_exporter",
      "search_zoekt_indices_watermark_levels",
      "gauge",
      "Count",
      "gitlab.watermark_level",
      "",
      "search_zoekt_indices_watermark_levels"
    ],
    [
      "Search engineer",
      "Enabled namespaces per node",
      "Check distribution after a rollout.",
      "gitlab.search_zoekt_node_enabled_namespaces",
      "Gauge",
      "zoekt_exporter",
      "search_zoekt_node_enabled_namespaces",
      "gauge",
      "Count",
      "gitlab.node_id, gitlab.node_name",
      "",
      "search_zoekt_node_enabled_namespaces"
    ],
    [
      "Search engineer",
      "Indexing tasks per node by state",
      "Identify uneven assignment or stuck tasks.",
      "gitlab.search_zoekt_node_tasks",
      "Gauge",
      "zoekt_exporter",
      "search_zoekt_node_tasks",
      "gauge",
      "Count",
      "gitlab.node_id, gitlab.node_name, gitlab.state",
      "",
      "search_zoekt_node_tasks"
    ],
    [
      "Search engineer",
      "Indexes with outdated storage readings",
      "Check reporting freshness before sizing disks.",
      "gitlab.search_zoekt_indices_with_stale_used_storage_bytes",
      "Gauge",
      "zoekt_exporter",
      "search_zoekt_indices_with_stale_used_storage_bytes",
      "gauge",
      "Byte",
      "None",
      "This is a count of indexes despite the bytes suffix.",
      "search_zoekt_indices_with_stale_used_storage_bytes"
    ],
    [
      "Search engineer",
      "Storage reserved for indexes",
      "Compare reservations with actual storage usage.",
      "gitlab.search_zoekt_indices_reserved_storage_bytes",
      "Gauge",
      "zoekt_exporter_detailed",
      "search_zoekt_indices_reserved_storage_bytes",
      "gauge",
      "Byte",
      "gitlab.zoekt_index_id, gitlab.zoekt_node_name",
      "Detailed labels can increase series count.",
      "search_zoekt_indices_reserved_storage_bytes"
    ],
    [
      "Search engineer",
      "Storage occupied by indexes",
      "Plan disk capacity using historical growth.",
      "gitlab.search_zoekt_indices_used_storage_bytes",
      "Gauge",
      "zoekt_exporter_detailed",
      "search_zoekt_indices_used_storage_bytes",
      "gauge",
      "Byte",
      "gitlab.zoekt_index_id, gitlab.zoekt_node_name",
      "Detailed labels can increase series count.",
      "search_zoekt_indices_used_storage_bytes"
    ]
  ],
  "cases": [
    {
      "title": "CI jobs are stuck",
      "ids": [
        57,
        67,
        68,
        69,
        70,
        71,
        72,
        73,
        77,
        78,
        79,
        35,
        170,
        171,
        172,
        189
      ],
      "why": "Developers are waiting for a runner. Find out whether runners can connect and claim work before adding capacity.",
      "done": "A previously pending job starts, the queue drains toward its usual range and authentication failures subside.",
      "steps": [
        {
          "p": [
            57
          ],
          "t": "Is the queue growing?",
          "d": "Plot the queue every minute. A sustained rise means jobs are arriving faster than they leave. A brief spike that drains may be a normal build burst."
        },
        {
          "p": [
            72,
            73
          ],
          "t": "Can runners authenticate?",
          "d": "If failures rise while successes fall, check runner logs and recent credential changes. If both go quiet, check runner connectivity and collection gaps."
        },
        {
          "p": [
            172,
            170,
            78,
            79
          ],
          "t": "Can runners claim jobs?",
          "d": "Frequent empty polls alongside queued jobs suggest a mismatch. Check tags, protected branches and runner scope on a pending job. If matches continue, check busy slots and job duration before scaling."
        }
      ],
      "example": "The queue grows from 40 to 120 jobs. Authentication failures jump after a credential rotation. Check the runner credentials first. Adding more runners with the same credentials would leave jobs waiting."
    },
    {
      "title": "Pipelines finish late",
      "ids": [
        51,
        52,
        53,
        61,
        62,
        63,
        64,
        65,
        66,
        80,
        81,
        82,
        83,
        84
      ],
      "why": "Separate slow setup from time spent running jobs so the right team can shorten feedback time.",
      "done": "Comparable successful pipelines finish near baseline with similar job counts.",
      "steps": [
        {
          "p": [
            66,
            84
          ],
          "t": "Which pipelines slowed down?",
          "d": "Compare mean completion time by source and status. Check finished volume because running pipelines are absent from the mean."
        },
        {
          "p": [
            62,
            61,
            64
          ],
          "t": "Is creation the bottleneck?",
          "d": "If creation time increased, compare variable assembly and policy processing. Review recent configuration changes in the affected pipeline."
        },
        {
          "p": [
            65,
            81,
            52
          ],
          "t": "Did the work change?",
          "d": "If jobs per pipeline or dependency density rose, inspect the longest chain in the pipeline graph. If report parsing rose, inspect report sizes."
        }
      ],
      "example": "Mean completion rises from 8 to 15 minutes while creation stays at 10 seconds. Look for a longer dependency chain or slower jobs. Restoring the previous duration would save 7 minutes per affected run."
    },
    {
      "title": "Builds fail or logs disappear",
      "ids": [
        49,
        50,
        54,
        55,
        56,
        57,
        58,
        59,
        60,
        74,
        75,
        76
      ],
      "why": "Decide whether a failed release needs a code fix, an access change or a runner investigation.",
      "done": "A representative job completes with a readable log and the affected failure reason returns to baseline.",
      "steps": [
        {
          "p": [
            58,
            63
          ],
          "t": "Which failures dominate?",
          "d": "Split job failures by reason and runner type. Compare with pipeline failures and inspect one failed job before assigning ownership."
        },
        {
          "p": [
            59,
            60,
            54
          ],
          "t": "Is access blocked?",
          "d": "If token denials rise, verify project permissions and registry credentials for that job. Check inbound volume for a traffic surge."
        },
        {
          "p": [
            56,
            74,
            75
          ],
          "t": "Is the log incomplete?",
          "d": "Trace errors or longer finalization with high byte volume suggest log handling trouble. Check runner output and storage before rerunning a costly build."
        }
      ],
      "example": "Several jobs report missing output, but their exit codes show success. A spike in trace errors points to the log path. Recovering logs may avoid unnecessary reruns."
    },
    {
      "title": "GitLab pages are slow",
      "ids": [
        149,
        150,
        151,
        152,
        153,
        154,
        155,
        156,
        157,
        167,
        183,
        191,
        192,
        193,
        201,
        202,
        203,
        204,
        205
      ],
      "why": "Locate the delay between the web server, Rails and downstream services.",
      "done": "The affected page loads normally and latency and 5xx share recover at comparable traffic.",
      "steps": [
        {
          "p": [
            191,
            192
          ],
          "t": "Who is affected?",
          "d": "Compare mean HTTP duration by method and request volume by status. A rise in 5xx responses warrants checking failed request traces first."
        },
        {
          "p": [
            167,
            153,
            155
          ],
          "t": "Are requests waiting for threads?",
          "d": "Higher Rails queue time with queued connections and little spare Puma capacity suggests saturation. Check worker health and blocked calls."
        },
        {
          "p": [
            204,
            91,
            159
          ],
          "t": "Where is time spent?",
          "d": "If queues are short, compare transaction, SQL and external call durations. Open a slow trace to confirm the dependency before escalating."
        }
      ],
      "example": "HTTP time rises from 400 ms to 2 seconds while Puma’s spare capacity falls to zero. Inspect busy threads before tuning the database."
    },
    {
      "title": "Database requests stall",
      "ids": [
        85,
        86,
        87,
        88,
        89,
        90,
        91,
        92,
        93,
        94,
        95,
        96,
        97,
        98,
        99,
        100,
        101,
        102,
        103,
        104,
        105,
        106,
        107,
        108,
        148
      ],
      "why": "Separate connection starvation from expensive SQL and lock contention.",
      "done": "Waiting threads clear and SQL duration recovers without increasing database saturation.",
      "steps": [
        {
          "p": [
            97,
            94,
            92
          ],
          "t": "Is the pool exhausted?",
          "d": "Waiting threads with busy connections near the configured size suggest pool pressure. Compare within the same pool and inspect long-held connections."
        },
        {
          "p": [
            89,
            90,
            91
          ],
          "t": "Which read or write path slowed?",
          "d": "Compare primary and replica times where available. Inspect slow queries on the affected path and verify routing."
        },
        {
          "p": [
            85,
            108,
            88
          ],
          "t": "Are writes blocking work?",
          "d": "Compare write activity with transaction time. This deadlock counter covers namespace updates only. Check database lock evidence for other operations."
        }
      ],
      "example": "All 20 connections are busy and 8 threads are waiting. If SQL time is flat, inspect long-held connections before increasing the pool."
    },
    {
      "title": "Background jobs fall behind",
      "ids": [
        187,
        269,
        270,
        271,
        272,
        273,
        274,
        275
      ],
      "why": "Identify whether workers are busy, blocked or repeatedly retrying failed work.",
      "done": "Queue wait returns to normal and retries fall while fresh jobs continue to complete.",
      "steps": [
        {
          "p": [
            271,
            274,
            275
          ],
          "t": "Is work waiting?",
          "d": "Rising wait time with running jobs near concurrency points to worker pressure. Check the affected queue in Sidekiq."
        },
        {
          "p": [
            269,
            270
          ],
          "t": "Is execution CPU intensive?",
          "d": "Compare CPU and elapsed time for the same job class. If elapsed time alone rises, inspect dependency waits in traces."
        },
        {
          "p": [
            272,
            273,
            187
          ],
          "t": "Are retries adding load?",
          "d": "If failures precede retries, inspect the recurring exception and resolve its cause before increasing concurrency."
        }
      ],
      "example": "Jobs take 3 seconds to run but wait 4 minutes to start. Investigate worker availability before optimizing job code."
    },
    {
      "title": "Workers restart or run hot",
      "ids": [
        208,
        209,
        210,
        211,
        212,
        213,
        214,
        215,
        216,
        217,
        218,
        219,
        220,
        221
      ],
      "why": "Identify resource pressure that can interrupt requests and background processing.",
      "done": "Workers stay up through a comparable load cycle and resource use stabilizes.",
      "steps": [
        {
          "p": [
            220,
            211,
            210
          ],
          "t": "Did workers restart?",
          "d": "Newer start timestamps alongside memory violations suggest recycling. Confirm the reason in process logs."
        },
        {
          "p": [
            214,
            215,
            216
          ],
          "t": "Is memory growing?",
          "d": "Compare private and resident memory over a process lifetime. Repeated private growth under similar traffic warrants a heap investigation."
        },
        {
          "p": [
            217,
            219,
            218
          ],
          "t": "Is another resource constrained?",
          "d": "Check CPU trends after confirming the exporter type. Compare open descriptors with the limit and investigate sustained growth."
        }
      ],
      "example": "Memory climbs before every restart and falls immediately afterward. Compare affected workers with stable ones to narrow a possible leak."
    },
    {
      "title": "Merge requests load slowly",
      "ids": [
        42,
        43,
        44,
        109,
        110,
        111,
        112,
        113,
        114,
        115,
        128,
        181,
        206,
        207
      ],
      "why": "Find out which part of opening a code review is slow.",
      "done": "The same merge request renders and expands normally with expected file coverage.",
      "steps": [
        {
          "p": [
            109,
            110
          ],
          "t": "Is Git comparison slow?",
          "d": "If collection or comparison rises, compare a large change with a small one and inspect repository calls."
        },
        {
          "p": [
            112,
            42,
            43
          ],
          "t": "Is display work expensive?",
          "d": "If rendering rises while comparison is stable, compare first and repeat views for cache overhead."
        },
        {
          "p": [
            111,
            181,
            114
          ],
          "t": "Is the change unusually large?",
          "d": "Check patch limits and large files when diffs are missing or expanding slowly. Review generated files separately."
        }
      ],
      "example": "Comparisons still take 1 second, but rendering has risen to 6 seconds. Start with templates and highlighting to restore review speed."
    },
    {
      "title": "Cache misses spike",
      "ids": [
        31,
        32,
        33,
        34,
        36,
        37,
        38,
        39,
        40,
        41,
        45,
        46,
        47,
        48,
        175,
        176,
        177,
        178,
        190
      ],
      "why": "Estimate whether lost cache reuse is increasing application and database work.",
      "done": "Miss share, SQL work per request and user response times recover together.",
      "steps": [
        {
          "p": [
            45,
            46
          ],
          "t": "Did reuse drop?",
          "d": "Calculate misses divided by hits plus misses. Compare equal windows before and after a rollout."
        },
        {
          "p": [
            39,
            47,
            190
          ],
          "t": "Is Redis under pressure?",
          "d": "If cache operations slow and new connections spike, inspect Redis latency and connection reuse."
        },
        {
          "p": [
            107,
            191
          ],
          "t": "Does it affect users?",
          "d": "Compare SQL calls per request with HTTP latency. Check traces for repeated reads before changing expiry settings."
        }
      ],
      "example": "Misses rise from 5 to 30 per 100 reads after a release. Check cache keys and expiry if database traffic also increases."
    },
    {
      "title": "Git operations fail",
      "ids": [
        116,
        117,
        122,
        131,
        132,
        173,
        174,
        179,
        180,
        182,
        184,
        185,
        186,
        188
      ],
      "why": "Separate repository service disruption from import or branch activity.",
      "done": "An affected user can complete the original operation and the circuit remains stable.",
      "steps": [
        {
          "p": [
            116,
            117
          ],
          "t": "Is Gitaly rejecting work?",
          "d": "Check circuit changes alongside request outcomes. Inspect Gitaly health and storage latency if failures cluster."
        },
        {
          "p": [
            182,
            174,
            179
          ],
          "t": "Did traffic change?",
          "d": "Compare pushes, repository creation and forks with the onset. Verify a failing Git operation in server logs."
        },
        {
          "p": [
            180,
            188
          ],
          "t": "Are imports affected?",
          "d": "If stalled jobs rise with imports, inspect import worker errors and source connectivity."
        }
      ],
      "example": "Push failures coincide with circuit changes while imports remain stable. Check Gitaly and its storage before restarting import workers."
    },
    {
      "title": "Live updates stop",
      "ids": [
        0,
        1,
        2,
        3,
        4,
        5,
        6,
        7,
        8,
        9,
        10,
        11
      ],
      "why": "Find why users must refresh a page to see new activity.",
      "done": "A test notification arrives without refresh and pending work drains.",
      "steps": [
        {
          "p": [
            0,
            9,
            10
          ],
          "t": "Are clients connected?",
          "d": "A connection drop with rejected subscriptions points to session or permission problems. Inspect a WebSocket handshake."
        },
        {
          "p": [
            6,
            2,
            4
          ],
          "t": "Is the pool saturated?",
          "d": "Growing pending work at the pool ceiling warrants checking blocked threads."
        },
        {
          "p": [
            1,
            8,
            11
          ],
          "t": "Are updates being sent?",
          "d": "Compare broadcasts and outgoing bytes with expected activity. If sends continue, inspect proxy and client delivery."
        }
      ],
      "example": "Users see changes only after refreshing. Rising subscription rejections with stable pool capacity point to session or permission checks."
    },
    {
      "title": "Sign-in or API access fails",
      "ids": [
        158,
        162,
        163,
        164,
        165,
        166,
        168,
        169,
        194,
        195,
        196,
        121
      ],
      "why": "Distinguish login trouble from throttling and authorization changes.",
      "done": "A legitimate user succeeds through the original route and unexpected blocking subsides.",
      "steps": [
        {
          "p": [
            195,
            162,
            158,
            194
          ],
          "t": "Where do logins stop?",
          "d": "Compare session activity with provider login events and CAPTCHA outcomes. Check identity provider errors for the affected flow."
        },
        {
          "p": [
            164,
            165,
            166,
            196,
            192
          ],
          "t": "Is a limit being hit?",
          "d": "Compare protection events with the configured allowance and window for the same rule. Verify HTTP 429 responses."
        },
        {
          "p": [
            169,
            121
          ],
          "t": "Is the failure specific to Git or access rights?",
          "d": "For Git authentication inspect ban events. For missing project access inspect membership changes and authorization refreshes."
        }
      ],
      "example": "Login volume is steady, but API clients report 429 responses. Match the affected rule to its window before asking users to reset passwords."
    },
    {
      "title": "Search is slow or stale",
      "ids": [
        12,
        222,
        223,
        224,
        225,
        226,
        227,
        228,
        229,
        230,
        231,
        232,
        233,
        234,
        235,
        236,
        237,
        238,
        239,
        240,
        241,
        242,
        243,
        244,
        245,
        246,
        276,
        277,
        278,
        279,
        280,
        281,
        282,
        283,
        284,
        285,
        286,
        287,
        288
      ],
      "why": "Distinguish slow queries from missing index updates and storage pressure.",
      "done": "A recent commit appears in search and query time and indexing lag recover.",
      "steps": [
        {
          "p": [
            222,
            238,
            240
          ],
          "t": "Which backend is slow?",
          "d": "Compare global search with Elasticsearch and Zoekt durations. Reproduce with the same search type."
        },
        {
          "p": [
            242,
            235,
            236
          ],
          "t": "Are commits missing?",
          "d": "If the oldest pending task ages while processing time stays flat, inspect worker assignment. Long processing suggests expensive indexing."
        },
        {
          "p": [
            280,
            283,
            286
          ],
          "t": "Is placement blocked?",
          "d": "Check storage pressure and stale readings per node before planning capacity or moving indexes."
        }
      ],
      "example": "Search still responds in 300 ms, but the oldest indexing task is 45 minutes old. Investigate indexing to restore fresh results."
    },
    {
      "title": "Audit events are missing",
      "ids": [
        13,
        14,
        15,
        16,
        17,
        18,
        19,
        20,
        21,
        22,
        23,
        24,
        25,
        26,
        27,
        28,
        29,
        30
      ],
      "why": "Locate gaps between publication, dispatch and the receiving audit system.",
      "done": "Confirm a new event at the receiver and account for the events in the affected interval.",
      "steps": [
        {
          "p": [
            25,
            24,
            19
          ],
          "t": "Can events enter the broker?",
          "d": "If fallback increases, inspect NATS connectivity and Sidekiq. Fallback alone does not prove loss."
        },
        {
          "p": [
            17,
            18,
            21
          ],
          "t": "Are retries hiding a backlog?",
          "d": "Compare message age at fetch with dispatch lag. Check exhausted retries even if dispatched messages look fresh."
        },
        {
          "p": [
            15,
            14,
            13,
            22
          ],
          "t": "Which destination is affected?",
          "d": "Split deliveries by outcome and destination category. Investigate receiver responses and reconcile missing event IDs before replay."
        }
      ],
      "example": "Dispatch latency looks healthy, yet messages are exhausting retries. Reconcile the receiver’s records to find missing audit evidence."
    },
    {
      "title": "Security checks block merges",
      "ids": [
        64,
        143,
        144,
        251,
        252,
        253,
        254,
        255,
        256,
        257,
        258,
        259,
        260,
        267
      ],
      "why": "Separate slow policy propagation from delayed scan results or skipped reviews.",
      "done": "The intended policy and approvals apply to a test merge request and results arrive on time.",
      "steps": [
        {
          "p": [
            255,
            258,
            267
          ],
          "t": "Did the policy reach projects?",
          "d": "Compare sync time and failures with project volume. Verify the expected policy revision on an affected project."
        },
        {
          "p": [
            256,
            257,
            64
          ],
          "t": "Which stage is slow?",
          "d": "Compare configuration rendering with result processing and pipeline policy time. Inspect the matching job and scan artifact."
        },
        {
          "p": [
            251,
            252,
            259
          ],
          "t": "Were approvals evaluated?",
          "d": "Check evaluation time and skips. Verify the rule scope and existing merge request state before treating a skip as a failure."
        }
      ],
      "example": "Approval time is flat, but policy sync failures began after a group update. Confirm the policy version before rerunning scans."
    },
    {
      "title": "Secrets cannot be verified",
      "ids": [
        247,
        248,
        249,
        250,
        261,
        262,
        263,
        264,
        265,
        266,
        268
      ],
      "why": "Distinguish secret retrieval problems from validation service failures.",
      "done": "An authorized test succeeds and the expected verification outcome is recorded.",
      "steps": [
        {
          "p": [
            247,
            248,
            249
          ],
          "t": "Is OpenBao responding?",
          "d": "Compare errors per request with mean duration. Check availability and permissions for the failing operation."
        },
        {
          "p": [
            250,
            261,
            262
          ],
          "t": "Is the caller eligible?",
          "d": "Review entitlement outcomes and client error share. Verify access configuration without exposing secret values."
        },
        {
          "p": [
            263,
            264,
            266,
            268
          ],
          "t": "Is external validation delayed?",
          "d": "Compare abandoned checks with partner latency, network errors and quota hits. An incomplete check leaves validity unknown."
        }
      ],
      "example": "OpenBao calls succeed while partner quota hits rise. Investigate validation limits and keep incomplete checks separate from invalid secrets."
    },
    {
      "title": "Reports show missing data",
      "ids": [
        118,
        120,
        123,
        124,
        127,
        129,
        130,
        133,
        134,
        135,
        136,
        137,
        138,
        139,
        140,
        141
      ],
      "why": "Distinguish slow reports from failed data collection.",
      "done": "A sample report matches its source and refreshes successfully.",
      "steps": [
        {
          "p": [
            120,
            135,
            136
          ],
          "t": "Do report queries fail?",
          "d": "Compare query time and error share. Investigate the affected aggregation and its underlying data source."
        },
        {
          "p": [
            129,
            130,
            127
          ],
          "t": "Are counts unavailable?",
          "d": "Review fast count failures and group size limits. Confirm actual records before interpreting a blank count as zero."
        },
        {
          "p": [
            139,
            140,
            141,
            137,
            138
          ],
          "t": "Is incoming data incomplete?",
          "d": "For analytics check event failures. For packages review metadata synchronization. Reconcile with the source system."
        }
      ],
      "example": "Report queries are fast, but analytics delivery failures rose during the gap. Reconcile the missing interval before interpreting the drop as lower usage."
    },
    {
      "title": "Integrations or email fail",
      "ids": [
        119,
        125,
        126,
        142,
        145,
        146,
        147,
        159,
        160,
        161,
        197,
        198,
        199,
        200
      ],
      "why": "Identify upstream delays, routing changes or missing files behind incomplete workflows.",
      "done": "A test transaction reaches its destination with expected content and error rates normalize.",
      "steps": [
        {
          "p": [
            159,
            160,
            197
          ],
          "t": "Are outgoing calls failing?",
          "d": "Compare exceptions per call and mean latency. Inspect the failing dependency in a trace and verify route changes."
        },
        {
          "p": [
            119,
            145,
            146,
            142
          ],
          "t": "Is email processing interrupted?",
          "d": "Check inbound errors, spam check delay and notification activity. Confirm delivery independently with the mail provider."
        },
        {
          "p": [
            147,
            198,
            200
          ],
          "t": "Is content missing?",
          "d": "Check file availability for attachments, schema conflicts for GraphQL and page limits for list requests. Reproduce the exact failing request."
        }
      ],
      "example": "A customer email arrives but no acknowledgement follows. Check notification generation and mail delivery separately to locate the break."
    },
    {
      "title": "Runners lose job claims",
      "why": "Determine why eligible runners keep polling even though GitLab finds work.",
      "example": "Two runners request the same job. One succeeds while the other receives an invalid match. An occasional conflict is expected, but sustained failures warrant investigation.",
      "done": "A pending job registers once and reports progress. Registration failures return to their usual share.",
      "steps": [
        {
          "p": [
            171,
            170,
            172
          ],
          "t": "Are matches invalidated?",
          "d": "Invalid matches rise while runners still find jobs. Compare invalid results with found and empty results over the same window."
        },
        {
          "p": [
            78,
            79,
            73
          ],
          "t": "Is registration affected?",
          "d": "Registration failures rise despite successful authentication. Check a failed runner request for a concurrent claim before changing credentials."
        },
        {
          "p": [
            57,
            189
          ],
          "t": "Does work actually stall?",
          "d": "Check whether waiting jobs start and report updates. If the queue drains, isolated conflicts may have little user impact."
        }
      ],
      "ids": [
        171,
        170,
        172,
        78,
        79,
        73,
        57,
        189
      ]
    },
    {
      "title": "Runner polling is slow",
      "why": "Separate slow job selection inside GitLab from too few runners.",
      "example": "A runner takes eight seconds to get an assignment. Queue retrieval takes seven of those seconds in the matching trace.",
      "done": "Retrieval time returns to baseline and a matching job starts promptly under similar load.",
      "steps": [
        {
          "p": [
            77,
            70
          ],
          "t": "Where is the delay?",
          "d": "Job request handling slows even though runners are online. Compare request handling and retrieval means, then confirm the overlap in a trace."
        },
        {
          "p": [
            68,
            67,
            71
          ],
          "t": "Is scheduling scanning more work?",
          "d": "Queue iterations slow as observed depth grows. Check whether restrictive job tags leave most jobs ineligible for the polling runners."
        },
        {
          "p": [
            69,
            35,
            172
          ],
          "t": "Are empty polls driving load?",
          "d": "Compare queue operations with empty and cached responses. Inspect runner polling settings if requests surge without new builds."
        }
      ],
      "ids": [
        77,
        70,
        68,
        67,
        71,
        69,
        35,
        172
      ]
    },
    {
      "title": "Auto DevOps deployments fail",
      "why": "Check whether a rollout affected Auto DevOps pipelines or a wider set of jobs.",
      "example": "After a template update, failed Auto DevOps completions increase while regular pipelines still finish. Check the first failing stage in an affected run.",
      "done": "A representative Auto DevOps deployment succeeds and the failed share falls across comparable runs.",
      "steps": [
        {
          "p": [
            51,
            84
          ],
          "t": "Which pipelines fail?",
          "d": "Failed Auto DevOps completions rise. Split by status and compare with overall completions. Check pipeline history for the affected projects."
        },
        {
          "p": [
            58,
            63
          ],
          "t": "Is the failure shared?",
          "d": "Job failures cluster around one runner type. Inspect the failure reason and the first failed job log to distinguish infrastructure from script errors."
        },
        {
          "p": [
            62,
            65,
            66
          ],
          "t": "Did the template change the workload?",
          "d": "Compare jobs per pipeline and setup time with the previous template. Confirm which stage failed in GitLab before attributing it to deployment."
        }
      ],
      "ids": [
        51,
        84,
        58,
        63,
        62,
        65,
        66
      ]
    },
    {
      "title": "Registry pulls are denied",
      "why": "Determine whether a job received Artifact Central credentials before investigating the image registry.",
      "example": "A new job fails before its script runs. The job log shows a denied image pull and credential issuance changed at the same time.",
      "done": "The same job pulls its intended image using authorized credentials and reaches the first script step.",
      "steps": [
        {
          "p": [
            54,
            58
          ],
          "t": "Did the job receive credentials?",
          "d": "Credential skips coincide with image pull failures. Confirm the job uses Artifact Central and inspect the runner error without recording secrets."
        },
        {
          "p": [
            49,
            50
          ],
          "t": "Did entitlement checks change?",
          "d": "The billing driver reports unclassified responses. Check the verdict and service status. An unknown response alone does not prove denial."
        },
        {
          "p": [
            59,
            60
          ],
          "t": "Is cross-project access involved?",
          "d": "For job-token pulls, compare denials with inbound access and check the target project’s allowlist. Verify the image path and tag separately."
        }
      ],
      "ids": [
        54,
        58,
        49,
        50,
        59,
        60
      ]
    },
    {
      "title": "HTTP 500 errors after a release",
      "why": "Identify the failing endpoint and whether the request reached application code.",
      "example": "A release changes one endpoint. Overall response time looks healthy because failed requests return quickly.",
      "done": "The affected request succeeds, the 5xx share normalizes and timely success recovers at comparable volume.",
      "steps": [
        {
          "p": [
            192,
            193
          ],
          "t": "Are server errors increasing?",
          "d": "HTTP 5xx responses rise after deployment. Split by method and status, then compare with unhandled Rack errors and release timestamps."
        },
        {
          "p": [
            203,
            183,
            161
          ],
          "t": "Which code path failed?",
          "d": "One endpoint reports more error-labelled requests. Filter by the error dimension and inspect a failed trace for a Rails exception or routing change."
        },
        {
          "p": [
            201,
            202,
            191
          ],
          "t": "How widespread is the impact?",
          "d": "Divide timely successes by eligible requests for matching urgency and endpoint groups. Compare with overall latency so fast failures are visible."
        }
      ],
      "ids": [
        192,
        193,
        203,
        183,
        161,
        201,
        202,
        191
      ]
    },
    {
      "title": "Puma workers fail to return",
      "why": "Check whether a rolling restart left the web tier short of serving capacity.",
      "example": "Eight workers are configured, but only five are running after the usual startup window. More traffic is waiting on fewer threads.",
      "done": "Running workers match the intended configuration and connections stop queuing under normal traffic.",
      "steps": [
        {
          "p": [
            150,
            149,
            151
          ],
          "t": "Did the expected workers start?",
          "d": "Running workers stay below the configured count. Check stale workers and compare like-for-like processes during the rollout."
        },
        {
          "p": [
            211,
            208,
            220
          ],
          "t": "Is startup unusually slow?",
          "d": "Rails startup takes longer after the release. Review compilation cache events and process start times against startup logs."
        },
        {
          "p": [
            153,
            157,
            154,
            156
          ],
          "t": "Does the gap affect requests?",
          "d": "Compare waiting connections with idle and active threads. Check the affected worker before assuming a fleet-wide shortage."
        }
      ],
      "ids": [
        150,
        149,
        151,
        211,
        208,
        220,
        153,
        157,
        154,
        156
      ]
    },
    {
      "title": "Read traffic shifts to primary",
      "why": "Find out whether a routing change increased pressure on the primary database.",
      "example": "Replica SQL calls drop after maintenance while primary calls climb and write volume remains steady. Check whether reads still follow the intended route.",
      "done": "Eligible reads use the intended replicas again and primary latency recovers without a loss of completed writes.",
      "steps": [
        {
          "p": [
            100,
            101,
            108
          ],
          "t": "Did the read mix change?",
          "d": "Primary calls increase while replica calls fall. Compare writes and request volume before attributing the change to read routing."
        },
        {
          "p": [
            89,
            90,
            91
          ],
          "t": "Is the primary slowing down?",
          "d": "Primary SQL time rises while replica traffic falls. Confirm the database destination in request traces and inspect replica health."
        },
        {
          "p": [
            104,
            105,
            98,
            99
          ],
          "t": "Could lookup activity explain the change?",
          "d": "Review replication position lookups and cache activity. These counters cannot measure replica lag. Verify lag and routing policy on the database side."
        }
      ],
      "ids": [
        100,
        101,
        108,
        89,
        90,
        91,
        104,
        105,
        98,
        99
      ]
    },
    {
      "title": "Namespace moves hit deadlocks",
      "why": "Investigate competing hierarchy updates during a group move or rename.",
      "example": "Two overlapping group changes fail close together. Check the namespace synchronization counter and database lock logs for matching transactions.",
      "done": "The move completes once, expected access is preserved and the namespace deadlock counter stops increasing.",
      "steps": [
        {
          "p": [
            85,
            88
          ],
          "t": "Is this a namespace lock conflict?",
          "d": "The namespace synchronization deadlock counter increments. Match its timestamp with the move and inspect the recorded source. Other deadlocks need database logs."
        },
        {
          "p": [
            108,
            97
          ],
          "t": "Are multiple changes competing?",
          "d": "Concurrent writes overlap the failed move. Check lock owners and transaction history before retrying the operation."
        },
        {
          "p": [
            121,
            183
          ],
          "t": "Did the move leave access errors?",
          "d": "Check authorization refresh changes and application exceptions. Verify the actual hierarchy and intended membership with an authorized account."
        }
      ],
      "ids": [
        85,
        88,
        108,
        97,
        121,
        183
      ]
    },
    {
      "title": "Processes run out of file handles",
      "why": "Recognize file descriptor pressure before it prevents new connections or file access.",
      "example": "Open descriptors climb toward the process limit during stable traffic. A restart lowers the count briefly, then the trend resumes.",
      "done": "Open descriptors stabilize below the limit across a normal peak and previously failing requests succeed.",
      "steps": [
        {
          "p": [
            219,
            218
          ],
          "t": "How close is the process to its limit?",
          "d": "Open descriptors approach the process limit. Compare readings for the same process and confirm an open-file error in the logs."
        },
        {
          "p": [
            190,
            192,
            154
          ],
          "t": "Is the growth tied to demand?",
          "d": "New Redis connections grow while HTTP load stays flat. Inspect socket ownership and connection reuse. Connection counts alone cannot prove a leak."
        },
        {
          "p": [
            220,
            214
          ],
          "t": "Does the problem return after restart?",
          "d": "Compare growth across process lifetimes. Inspect file and socket types if descriptors keep rising after traffic falls."
        }
      ],
      "ids": [
        219,
        218,
        190,
        192,
        154,
        220,
        214
      ]
    },
    {
      "title": "Repository imports stall",
      "why": "Separate a source connection failure from an overloaded import worker.",
      "example": "Several imports start, but one repository never finishes. Other background jobs run on time.",
      "done": "The intended repository finishes importing and its expected branches and files are available.",
      "steps": [
        {
          "p": [
            188,
            180
          ],
          "t": "Is the backlog growing?",
          "d": "Stuck import events increase after new imports begin. Check individual import status because these events do not count unique stalled projects."
        },
        {
          "p": [
            159,
            160,
            197
          ],
          "t": "Is the source responding?",
          "d": "Outbound calls slow down or fail. Inspect an import trace to identify the remote host and check source availability and permissions."
        },
        {
          "p": [
            271,
            272,
            273
          ],
          "t": "Is the worker retrying?",
          "d": "Compare queue delay and retries for import work. Review the last failure and existing project state before restarting an import."
        }
      ],
      "ids": [
        188,
        180,
        159,
        160,
        197,
        271,
        272,
        273
      ]
    },
    {
      "title": "Repeated requests bypass cache",
      "why": "Find why clients repeatedly download unchanged content instead of reusing a validated response.",
      "example": "After a proxy change, clients request the same resource repeatedly. More requests lack a conditional header and full responses increase.",
      "done": "An unchanged resource returns the expected conditional response and repeated rendering work falls.",
      "steps": [
        {
          "p": [
            36,
            177,
            192
          ],
          "t": "Did response reuse decline?",
          "d": "ETag hits drop while middleware activity stays steady. Compare HTTP 304 and 200 counts on equivalent requests."
        },
        {
          "p": [
            175,
            176
          ],
          "t": "Is the validator reaching GitLab?",
          "d": "Missing conditional headers rise. Compare the request at the client and proxy. If headers arrive, investigate missing cache keys instead."
        },
        {
          "p": [
            178,
            44,
            207
          ],
          "t": "Did the resource actually change?",
          "d": "Check content-change events before treating fresh responses as waste. Compare uncached rendering time with a repeat request."
        }
      ],
      "ids": [
        36,
        177,
        192,
        175,
        176,
        178,
        44,
        207
      ]
    },
    {
      "title": "Attachments fail to load",
      "why": "Distinguish a missing uploaded file from an unauthorized or unsupported embedded repository file.",
      "example": "A migration completes and older issue attachments return 404. New uploads are still readable.",
      "done": "An authorized user can open the original file and a newly uploaded file, and missing-file events subside.",
      "steps": [
        {
          "p": [
            147,
            192
          ],
          "t": "Is GitLab reporting missing files?",
          "d": "Missing upload events rise alongside failed requests. Match a specific attachment request with storage logs and its expected object path."
        },
        {
          "p": [
            122,
            121
          ],
          "t": "Is the resource an embedded file?",
          "d": "Embedded file outcomes indicate whether rendering was refused. For repository embeds, verify access and file type separately from uploaded attachments."
        },
        {
          "p": [
            160,
            159
          ],
          "t": "Can the application reach storage?",
          "d": "Check an affected trace for a remote fetch failure. Outbound HTTP errors are shared across integrations, so confirm the storage destination."
        }
      ],
      "ids": [
        147,
        192,
        122,
        121,
        160,
        159
      ]
    },
    {
      "title": "Search indexes run out of space",
      "why": "Find why a new namespace cannot be assigned to a search node even when existing searches work.",
      "example": "Free space appears adequate on one node, but it is already reserved for other indexes. New replica placement fails.",
      "done": "Replica placement succeeds for the affected namespace and its repository becomes searchable.",
      "steps": [
        {
          "p": [
            237,
            278,
            284
          ],
          "t": "Is placement failing?",
          "d": "Replica planning failures rise while existing searches still work. Check node status and the distribution of enabled namespaces."
        },
        {
          "p": [
            279,
            280,
            283
          ],
          "t": "Where is usable space low?",
          "d": "An eligible node has little unclaimed storage. Compare utilization and watermark levels across eligible nodes before planning additional capacity."
        },
        {
          "p": [
            287,
            288,
            286
          ],
          "t": "Are reservations or stale readings misleading?",
          "d": "Compare reserved and used bytes at the same node scope. Refresh outdated readings before drawing conclusions about free space."
        }
      ],
      "ids": [
        237,
        278,
        284,
        279,
        280,
        283,
        287,
        288,
        286
      ]
    },
    {
      "title": "Search fails after an upgrade",
      "why": "Distinguish a version rollout issue from an ordinary indexing backlog.",
      "example": "After an upgrade, older repositories fail searches while new repositories work. Check whether failures follow a particular index schema.",
      "done": "Previously affected repositories return expected results and task errors return to baseline.",
      "steps": [
        {
          "p": [
            245,
            246,
            243,
            244
          ],
          "t": "Who is affected?",
          "d": "Zoekt errors rise for a specific search scope. Match search type and scope in both counters and compare timely results."
        },
        {
          "p": [
            277,
            228,
            281,
            282
          ],
          "t": "Are schema versions mixed?",
          "d": "Multiple schema versions remain during rollout. Compare the expected version with actual node versions and inspect affected index states. Mixed versions alone can be normal."
        },
        {
          "p": [
            231,
            232,
            229,
            230
          ],
          "t": "Are upgrade tasks completing?",
          "d": "Compare indexing error share and timely completion. Inspect one failed task for a migration error before considering an index repair."
        }
      ],
      "ids": [
        245,
        246,
        243,
        244,
        277,
        228,
        281,
        282,
        231,
        232,
        229,
        230
      ]
    },
    {
      "title": "Audit deliveries arrive late",
      "why": "Identify whether delayed evidence is waiting in the broker or at the destination, even when nothing is lost.",
      "example": "All events arrive, but some appear ten minutes late. Publishing remains fast and the receiver responds promptly once it receives a batch.",
      "done": "New events arrive within the agreed time and old batches drain without unexplained gaps.",
      "steps": [
        {
          "p": [
            27,
            28,
            18
          ],
          "t": "Are batches missing the time target?",
          "d": "Fewer batches meet the dispatch target. Divide timely batches by evaluated batches and compare with mean dispatch lag."
        },
        {
          "p": [
            23,
            17,
            24
          ],
          "t": "Does delay begin before dispatch?",
          "d": "Publication stays fast but messages are already old at fetch. Inspect consumer availability, retries and fallback activity."
        },
        {
          "p": [
            16,
            15,
            29,
            30
          ],
          "t": "Is the receiver slowing delivery?",
          "d": "Compare delivery duration by destination with dispatch errors. Reconcile event timestamps at the receiver to verify end-to-end delay."
        }
      ],
      "ids": [
        27,
        28,
        18,
        23,
        17,
        24,
        16,
        15,
        29,
        30
      ]
    },
    {
      "title": "Vulnerability reports take too long",
      "why": "Separate expensive branch comparison from dependency lookup and reporting delays.",
      "example": "A comparison takes 40 seconds but consumes only two seconds of CPU. Look for time spent waiting before adding compute.",
      "done": "The same branch comparison returns complete findings within its usual duration.",
      "steps": [
        {
          "p": [
            144,
            143
          ],
          "t": "Is comparison CPU intensive?",
          "d": "Elapsed comparison time rises faster than CPU time. Compare the same workload and inspect traces for waits or scheduling delays."
        },
        {
          "p": [
            124,
            123,
            118
          ],
          "t": "Did dependency work grow?",
          "d": "Dependency lookup takes longer as more ancestor paths are found. Confirm a dependency lookup appears in the affected workflow before assigning it blame."
        },
        {
          "p": [
            120,
            148,
            257
          ],
          "t": "Is the delay later in the report?",
          "d": "Compare scan processing and reporting queries. Use the endpoint and operation on ClickHouse metrics to isolate relevant reads where available."
        }
      ],
      "ids": [
        144,
        143,
        124,
        123,
        118,
        120,
        148,
        257
      ]
    },
    {
      "title": "Policy changes do not appear",
      "why": "Locate a delay between saving a policy and seeing it on an existing merge request.",
      "example": "An edit appears in the policy project immediately, but open merge requests still show the old rule.",
      "done": "Both existing and new merge requests show the intended rule and approval requirements.",
      "steps": [
        {
          "p": [
            260,
            253,
            254
          ],
          "t": "Did the change save?",
          "d": "Configuration updates take longer than usual. Compare creation, edit and deletion paths separately and verify the saved policy revision."
        },
        {
          "p": [
            258,
            255,
            267
          ],
          "t": "Did affected projects synchronize?",
          "d": "A large number of projects entered synchronization. Compare duration with failures and check the target project revision."
        },
        {
          "p": [
            259,
            252
          ],
          "t": "Were open reviews refreshed?",
          "d": "Compare open merge request refresh time with skipped evaluations. Verify rule scope on an existing review and a newly opened one."
        }
      ],
      "ids": [
        260,
        253,
        254,
        258,
        255,
        267,
        259,
        252
      ]
    },
    {
      "title": "Deleted-user migration stalls",
      "why": "Determine whether historical records are waiting for reassignment to the GitLab ghost user.",
      "example": "The oldest waiting record ages by an hour during an hour of monitoring while the scheduled record count barely changes.",
      "done": "The oldest waiting record advances, the backlog drains and a sample record has the expected ownership.",
      "steps": [
        {
          "p": [
            125,
            126
          ],
          "t": "Is the oldest item advancing?",
          "d": "The oldest record keeps aging and the backlog is flat. Check whether a particular record is repeatedly deferred."
        },
        {
          "p": [
            271,
            274,
            275
          ],
          "t": "Are workers available?",
          "d": "Queue delay increases while workers are busy. Verify that the relevant migration queue is served and check its scheduling policy."
        },
        {
          "p": [
            272,
            273,
            108
          ],
          "t": "Are records repeatedly retried?",
          "d": "Check worker errors and database activity against one migration job. Other Sidekiq failures can raise these totals, so confirm the job identity."
        }
      ],
      "ids": [
        125,
        126,
        271,
        274,
        275,
        272,
        273,
        108
      ]
    }
  ]
};
