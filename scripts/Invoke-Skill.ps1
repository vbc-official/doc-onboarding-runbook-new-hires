<#
.SYNOPSIS
PowerShell runner for standalone skill repository doc-onboarding-runbook-new-hires.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/doc-onboarding-runbook-new-hires'
)

$ErrorActionPreference = 'Stop'
$SkillId = '409'
$SkillSlug = 'doc-onboarding-runbook-new-hires'
$RepoUrl = 'https://github.com/vbc-official/doc-onboarding-runbook-new-hires.git'

$RequiredInputs = @(
    @{ Field = 'Role & Team Context'; Detail = 'Target role (e.g., Backend Engineer, SRE, CSM) and team domain.' },
    @{ Field = 'Access & Tooling List'; Detail = 'SSO apps, repos, cloud roles, Slack channels, and ticketing queues needed.' },
    @{ Field = 'Local Dev / Setup Steps'; Detail = 'Commands, scripts, or container setup required to run and test the stack locally.' },
    @{ Field = '30-60-90 Day Expectations'; Detail = 'Key milestones, starter tasks, and people/rituals the hire should join.' }
)
$Checklist = @(
    'Structured Onboarding Handbook with Day-1 Checklist, Environment Setup, System Map, Glossary, and 30-60-90 Plan.',
    'All internal acronyms defined and key contacts/channels listed.',
    'First-week starter milestone clearly specified.',
    'Built-in feedback/update step for new hires included.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Building Self-Serve Engineering and Team Onboarding Handbooks'
            Category = 'Technical & Business Writing'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
