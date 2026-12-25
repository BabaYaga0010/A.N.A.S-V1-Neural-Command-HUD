name: Bug Report
description: File a bug report for Baba Yaga v3
title: "[Bug] "
labels: ["bug", "triage"]
body:
  - type: textarea
    attributes:
      label: Description
      description: What happened, and what did you expect to happen?
    validations:
      required: true
  - type: textarea
    attributes:
      label: Steps to reproduce
    validations:
      required: true
  - type: checkboxes
    attributes:
      label: Pre-submission checks
      options:
        - label: I ran `node --check` and `npm run build` and both passed
          required: true
        - label: I searched existing issues to avoid duplicates
          required: true
