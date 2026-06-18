/**
 * Verification script for Tasks 10, 11, and 12
 * Verifies visual design, icon loading, and responsive layout
 */

const fs = require('fs');
const path = require('path');

console.log('='.repeat(80));
console.log('SKILLS SECTION VERIFICATION - Tasks 10, 11, 12');
console.log('='.repeat(80));
console.log();

// Color codes for terminal output
const colors = {
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  reset: '\x1b[0m',
  bold: '\x1b[1m'
};

function pass(message) {
  console.log(`${colors.green}✓ PASS${colors.reset} - ${message}`);
}

function fail(message) {
  console.log(`${colors.red}✗ FAIL${colors.reset} - ${message}`);
}

function info(message) {
  console.log(`${colors.blue}ℹ${colors.reset} ${message}`);
}

function section(title) {
  console.log();
  console.log(`${colors.bold}${colors.blue}${title}${colors.reset}`);
  console.log('-'.repeat(80));
}

// Expected skills data
const expectedSkills = {
  BACKEND_ENGINEERING: ['go.svg', 'python.svg', 'java.svg', 'kotlin.svg', 'nodejs.svg', 'typescript.svg', 'fastapi.svg', 'spring-boot.svg', 'express.svg', 'rest-api.svg', 'grpc.svg', 'microservices.svg', 'system-design.svg'],
  DISTRIBUTED_SYSTEMS: ['kafka.svg', 'rabbitmq.svg', 'nats.svg', 'event-driven.svg', 'high-load.svg', 'distributed-computing.svg', 'async-processing.svg', 'cqrs.svg'],
  DATABASES_STORAGE: ['postgresql.svg', 'mongodb.svg', 'mysql.svg', 'redis.svg', 'clickhouse.svg', 'db-optimization.svg', 'data-modeling.svg', 'query-tuning.svg'],
  CLOUD_DEVOPS: ['kubernetes.svg', 'docker.png', 'aws.svg', 'gcp.svg', 'gitlab-ci.svg', 'github-actions.svg', 'jenkins.svg', 'infrastructure-automation.svg'],
  OBSERVABILITY_RELIABILITY: ['prometheus.svg', 'grafana.svg', 'opentelemetry.svg', 'elk-stack.svg', 'monitoring.svg', 'alerting.svg', 'performance-profiling.svg'],
  AI_DATA_ENGINEERING: ['llm-integration.svg', 'vector-search.svg', 'rag-pipelines.svg', 'etl-pipelines.svg', 'recommendation-systems.svg', 'ai-workflow.svg']
};

const allExpectedIcons = Object.values(expectedSkills).flat();

// Task 10: Verify visual design and animations
section('TASK 10: VISUAL DESIGN AND ANIMATIONS');

let task10Passed = true;

// Check skills.tsx file
const skillsPath = path.join(__dirname, 'components', 'main', 'skills.tsx');
const skillsContent = fs.readFileSync(skillsPath, 'utf8');

// Check 1: "My Skills" h1 heading has gradient text styling
if (skillsContent.includes('bg-gradient-to-r') && 
    skillsContent.includes('from-purple-500') && 
    skillsContent.includes('to-cyan-500') &&
    skillsContent.includes('bg-clip-text') &&
    skillsContent.includes('text-transparent')) {
  pass('H1 heading maintains gradient text styling (purple to cyan)');
} else {
  fail('H1 heading gradient text styling not found');
  task10Passed = false;
}

// Check 2: Responsive spacing classes
if (skillsContent.includes('gap-') && 
    skillsContent.includes('sm:gap-') &&
    skillsContent.includes('md:gap-')) {
  pass('Responsive spacing classes (gap) are present');
} else {
  fail('Responsive spacing classes not found');
  task10Passed = false;
}

// Check 3: Flex layout with centering and wrapping
if (skillsContent.includes('flex') && 
    skillsContent.includes('flex-wrap') &&
    skillsContent.includes('justify-center') &&
    skillsContent.includes('items-center')) {
  pass('Flex layout with centered alignment and wrapping behavior is present');
} else {
  fail('Flex layout configuration not found');
  task10Passed = false;
}

// Check 4: SkillDataProvider animations
const providerPath = path.join(__dirname, 'components', 'sub', 'skill-data-provider.tsx');
const providerContent = fs.readFileSync(providerPath, 'utf8');

if (providerContent.includes('useInView') &&
    providerContent.includes('hidden') &&
    providerContent.includes('visible') &&
    providerContent.includes('opacity')) {
  pass('SkillDataProvider animations (opacity transition with intersection observer) work correctly');
} else {
  fail('SkillDataProvider animations not configured correctly');
  task10Passed = false;
}

// Check 5: Hover scale effect
if (providerContent.includes('group-hover:scale-110') || providerContent.includes('hover:scale')) {
  pass('Hover scale effect (scale-110 transform) is present');
} else {
  fail('Hover scale effect not found');
  task10Passed = false;
}

// Check 6: Skill names display (mobile labels vs desktop tooltips)
if (providerContent.includes('md:hidden') && providerContent.includes('hidden md:block')) {
  pass('Skill names display as labels on mobile and tooltips on desktop');
} else {
  fail('Responsive skill name display not configured correctly');
  task10Passed = false;
}

console.log();
if (task10Passed) {
  console.log(`${colors.green}${colors.bold}✓ TASK 10: PASSED${colors.reset}`);
} else {
  console.log(`${colors.red}${colors.bold}✗ TASK 10: FAILED${colors.reset}`);
}

// Task 11: Test icon loading
section('TASK 11: ICON LOADING AND PATH RESOLUTION');

let task11Passed = true;
const skillsDir = path.join(__dirname, 'public', 'skills');

// Check if all expected icons exist
let missingIcons = [];
let presentIcons = [];

allExpectedIcons.forEach(icon => {
  const iconPath = path.join(skillsDir, icon);
  if (fs.existsSync(iconPath)) {
    presentIcons.push(icon);
  } else {
    missingIcons.push(icon);
    task11Passed = false;
  }
});

info(`Checking ${allExpectedIcons.length} expected icons...`);
pass(`${presentIcons.length}/${allExpectedIcons.length} icons are present`);

if (missingIcons.length > 0) {
  fail(`${missingIcons.length} icons are missing:`);
  missingIcons.forEach(icon => {
    console.log(`  - ${icon}`);
  });
}

// Check path resolution in SkillDataProvider
if (providerContent.includes("src.startsWith('http')") && 
    providerContent.includes("/skills/")) {
  pass('Local filenames are correctly resolved to /skills/{filename} paths');
} else {
  fail('Path resolution logic not found or incorrect');
  task11Passed = false;
}

// Check alt attributes
if (providerContent.includes('alt={name}')) {
  pass('Alt attributes are set to skill_name for accessibility');
} else {
  fail('Alt attributes not properly configured');
  task11Passed = false;
}

console.log();
if (task11Passed) {
  console.log(`${colors.green}${colors.bold}✓ TASK 11: PASSED${colors.reset}`);
} else {
  console.log(`${colors.red}${colors.bold}✗ TASK 11: FAILED${colors.reset}`);
}

// Task 12: Test responsive layout
section('TASK 12: RESPONSIVE LAYOUT');

let task12Passed = true;

// Check mobile viewport handling (skill names as labels)
if (providerContent.includes('md:hidden') && providerContent.includes('block md:hidden')) {
  pass('Mobile viewport: skill names display as labels above icons');
} else {
  fail('Mobile viewport configuration not found');
  task12Passed = false;
}

// Check responsive gaps
if (skillsContent.includes('gap-2') && 
    skillsContent.includes('sm:gap-3') &&
    skillsContent.includes('md:gap-4') &&
    skillsContent.includes('lg:gap-5')) {
  pass('Responsive gaps are configured correctly');
} else {
  fail('Responsive gap classes not found');
  task12Passed = false;
}

// Check flex-wrap
if (skillsContent.includes('flex-wrap')) {
  pass('Flex-wrap ensures skills wrap to multiple rows on smaller screens');
} else {
  fail('Flex-wrap not configured');
  task12Passed = false;
}

// Check max-width containers
if (skillsContent.includes('max-w-')) {
  pass('Max-width containers prevent excessive horizontal expansion');
} else {
  fail('Max-width constraint not found');
  task12Passed = false;
}

// Check desktop tooltips
if (providerContent.includes('hidden md:block') && providerContent.includes('group-hover:opacity-100')) {
  pass('Desktop viewport: tooltips appear on hover');
} else {
  fail('Desktop tooltip configuration not found');
  task12Passed = false;
}

console.log();
if (task12Passed) {
  console.log(`${colors.green}${colors.bold}✓ TASK 12: PASSED${colors.reset}`);
} else {
  console.log(`${colors.red}${colors.bold}✗ TASK 12: FAILED${colors.reset}`);
}

// Overall summary
section('OVERALL SUMMARY');

const allPassed = task10Passed && task11Passed && task12Passed;

console.log(`Task 10 (Visual Design & Animations): ${task10Passed ? colors.green + 'PASSED' : colors.red + 'FAILED'}${colors.reset}`);
console.log(`Task 11 (Icon Loading): ${task11Passed ? colors.green + 'PASSED' : colors.red + 'FAILED'}${colors.reset}`);
console.log(`Task 12 (Responsive Layout): ${task12Passed ? colors.green + 'PASSED' : colors.red + 'FAILED'}${colors.reset}`);

console.log();
if (allPassed) {
  console.log(`${colors.green}${colors.bold}✓✓✓ ALL VERIFICATION TASKS PASSED ✓✓✓${colors.reset}`);
} else {
  console.log(`${colors.red}${colors.bold}✗✗✗ SOME VERIFICATION TASKS FAILED ✗✗✗${colors.reset}`);
}

console.log();
console.log('='.repeat(80));
console.log('MANUAL VERIFICATION STEPS:');
console.log('='.repeat(80));
console.log('1. Open http://localhost:3001 in your browser');
console.log('2. Navigate to the Skills section');
console.log('3. Open DevTools and check:');
console.log('   - Console for any 404 errors on icon loading');
console.log('   - Network tab to verify all icons load successfully');
console.log('4. Test responsive behavior:');
console.log('   - Mobile (375px): Verify skill names appear above icons');
console.log('   - Tablet (768px): Verify layout wraps correctly');
console.log('   - Desktop (1440px): Verify tooltips appear on hover');
console.log('5. Test animations:');
console.log('   - Scroll to Skills section and verify fade-in animations');
console.log('   - Hover over skill icons to verify scale effect');
console.log('='.repeat(80));
console.log();

process.exit(allPassed ? 0 : 1);
