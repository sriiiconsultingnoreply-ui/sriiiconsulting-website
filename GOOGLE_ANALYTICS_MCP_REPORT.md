# Google Analytics MCP Installation Report

## Installation

- Official Google Analytics MCP repository package was installed through `uvx`.
- Python 3.12 is used for MCP client verification.
- Google Cloud CLI is installed.
- VS Code native `mcpServers` configuration was updated without removing existing settings.
- MCP arguments contain no `--allow-write`.

## Authentication

- Service account:
  `id-sriiiconsulting-no-reply-gm@decent-essence-455412-v9.iam.gserviceaccount.com`
- Google Cloud project:
  `decent-essence-455412-v9`
- Project number:
  `368611057779`
- Credential JSON remains outside the Git repository.
- The account has confirmed Viewer access to the SriiiConsulting property.
- Google Analytics Admin API and Google Analytics Data API were enabled.

## Verified GA4 property

- GA4 account: `SriiiConsulting`
- GA4 account ID: `195323445`
- GA4 property: `www.sriiiconsulting.org - GA4`
- GA4 property ID: `325907782`
- Property timezone: `America/Los_Angeles`
- Currency: `USD`
- Service level: `GOOGLE_ANALYTICS_STANDARD`

## Measurement stream verification

Two Sriii web streams exist:

- `https://www.sriiiconsulting.org`, stream ID `3879363168`, measurement ID `G-MJWC3SCFZM`
- `https://sriiiconsulting.org`, stream ID `4767101488`, measurement ID `G-P1DNDGG9YP`

The previously used measurement ID `G-00RB9ZSJYB` is not associated with either discovered stream.

The application browser implementation now uses verified production stream ID `G-P1DNDGG9YP`.

## MCP tools verified

The server exposed:

- `get_account_summaries`
- `get_property_details`
- `list_key_events`
- `run_report`
- `run_realtime_report`
- `run_funnel_report`
- `run_conversions_report`
- `get_custom_dimensions_and_metrics`
- `list_google_ads_links`
- `list_property_annotations`

The read-only property, key-event, standard-report and realtime-report calls succeeded.

## Report results

- 7-day report: accessible, with zero rows and no 7-day activity currently reported.
- Realtime report: accessible, with zero active users currently reported.
- Key events: only the default `purchase` key event was found.
- No custom Sriii CTA/contact/booking/assessment/download key events were found.
- The GA4 streams report no data received in the past 48 hours.

## Website tracking gap

Browser tracking is implemented, but the verified GA4 stream has no recent data. Confirm the deployed production site uses `G-P1DNDGG9YP`, deploy the latest build, grant analytics consent, and generate a test visit.

## Remaining actions

- Reload/refresh VS Code MCP servers to discover the new server in Copilot UI.
- Mark Sriii CTA and conversion events as key events in GA4 through the GA interface if desired.
- Inspect custom events after production visits begin reporting.
- The MCP connection is development-only; production CRM-to-GA4 reporting still requires separate GA4 Data API integration and deployment credentials.
