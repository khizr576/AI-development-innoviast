export const MOCK_CODE_SAMPLES = [
  {
    id: 'py-sqli-secrets',
    title: 'Python: User Auth & Database Query (SQLi + Secret Leak)',
    language: 'python',
    filename: 'auth_service.py',
    code: `import sqlite3
import jwt
import time

AWS_SECRET_KEY = "AKIAIOSFODNN7EXAMPLE_SECRET_DO_NOT_COMMIT"
DB_PATH = "users.db"

def authenticate_user(username, password_input):
    # DANGER: Dynamic SQL Construction vulnerability (CWE-89 / OWASP A03:2021)
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    
    query = "SELECT id, username, role FROM users WHERE username = '" + username + "' AND password = '" + password_input + "'"
    cursor.execute(query)
    user = cursor.fetchone()
    
    if user:
        # PII Leakage & Weak Secret JWT sign
        token = jwt.encode({"user_id": user[0], "username": user[1], "role": user[2], "aws_key": AWS_SECRET_KEY}, "secret_key_123", algorithm="HS256")
        return {"status": "success", "token": token}
    
    return {"status": "error", "message": "Invalid credentials"}

def fetch_user_profile(user_id):
    # Technical Debt: Direct DB connections opened on every request without pooling or context management
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    cursor.execute(f"SELECT * FROM profiles WHERE user_id = {user_id}")
    return cursor.fetchone()
`,
    vulnerabilities: [
      {
        id: 'vuln-1',
        title: 'SQL Injection via String Concatenation',
        severity: 'CRITICAL',
        cwe: 'CWE-89',
        owasp: 'A03:2021 - Injection',
        line: 14,
        description: 'User input is concatenated directly into an SQL query string, enabling attackers to bypass authentication or execute arbitrary database commands.',
        recommendation: 'Use parameterized queries / prepared statements with placeholder binding.',
        originalCode: 'query = "SELECT id, username, role FROM users WHERE username = \'" + username + "\' AND password = \'" + password_input + "\'"\ncursor.execute(query)',
        fixedCode: 'query = "SELECT id, username, role FROM users WHERE username = ? AND password = ?"\ncursor.execute(query, (username, password_input))'
      },
      {
        id: 'vuln-2',
        title: 'Hardcoded Secret / AWS Credential Leak',
        severity: 'CRITICAL',
        cwe: 'CWE-798',
        owasp: 'A07:2021 - Identification & Auth Failures',
        line: 5,
        description: 'High-entropy plaintext secret key embedded directly in source code. Highly susceptible to exposure in version control.',
        recommendation: 'Extract secrets into environment variables managed by an Enterprise Secret Vault (e.g. AWS Secrets Manager / HashiCorp Vault).',
        originalCode: 'AWS_SECRET_KEY = "AKIAIOSFODNN7EXAMPLE_SECRET_DO_NOT_COMMIT"',
        fixedCode: 'import os\nAWS_SECRET_KEY = os.getenv("AWS_SECRET_KEY")'
      },
      {
        id: 'vuln-3',
        title: 'Insecure JWT Token Signature & Sensitive Data Exposure',
        severity: 'HIGH',
        cwe: 'CWE-312',
        owasp: 'A02:2021 - Cryptographic Failures',
        line: 19,
        description: 'Weak hardcoded HMAC signing key and inclusion of sensitive credentials inside unencrypted JWT payload.',
        recommendation: 'Use asymmetric RS256 algorithm or strong env key, and remove sensitive API keys from payload.',
        originalCode: 'token = jwt.encode({"user_id": user[0], "username": user[1], "role": user[2], "aws_key": AWS_SECRET_KEY}, "secret_key_123", algorithm="HS256")',
        fixedCode: 'token = jwt.encode({"user_id": user[0], "role": user[2]}, os.getenv("JWT_SECRET"), algorithm="HS256")'
      },
      {
        id: 'techdebt-1',
        title: 'Missing Database Connection Pooling & Resource Leak',
        severity: 'TECH_DEBT',
        cwe: 'CWE-400',
        owasp: 'A05:2021 - Security Misconfiguration',
        line: 25,
        description: 'Opening unmanaged SQLite connections per invocation without connection pooling or context managers risks database file locking and memory leaks.',
        recommendation: 'Wrap connection in context managers (`with sqlite3.connect(...) as conn:`) or use SQLAlchemy connection pooling.',
        originalCode: 'conn = sqlite3.connect(DB_PATH)\ncursor = conn.cursor()\ncursor.execute(f"SELECT * FROM profiles WHERE user_id = {user_id}")\nreturn cursor.fetchone()',
        fixedCode: 'with sqlite3.connect(DB_PATH) as conn:\n    cursor = conn.cursor()\n    cursor.execute("SELECT * FROM profiles WHERE user_id = ?", (user_id,))\n    return cursor.fetchone()'
      }
    ],
    techDebtMetrics: {
      maintainabilityIndex: '54/100 (Poor)',
      cyclomaticComplexity: 7,
      securityScore: 32,
      estimatedRefactorTime: '45 mins'
    }
  },
  {
    id: 'js-jwt-rce',
    title: 'JavaScript / Node.js: Express API Endpoint (RCE + XSS)',
    language: 'javascript',
    filename: 'serverController.js',
    code: `const express = require('express');
const { exec } = require('child_process');
const router = express.Router();

// DANGER: Unchecked command execution from request query
router.get('/api/system-diag', (req, res) => {
    const targetHost = req.query.host;
    
    // Command Injection vulnerability (CWE-78)
    exec(\`ping -c 3 \${targetHost}\`, (error, stdout, stderr) => {
        if (error) {
            return res.status(500).send(\`<div style="color:red">Error: \${error.message}</div>\`);
        }
        // Reflected XSS vulnerability (CWE-79)
        res.send(\`<h2>Diagnostic Output for \${targetHost}</h2><pre>\${stdout}</pre>\`);
    });
});

module.exports = router;
`,
    vulnerabilities: [
      {
        id: 'vuln-js-1',
        title: 'Remote Command Injection (OS Command Execution)',
        severity: 'CRITICAL',
        cwe: 'CWE-78',
        owasp: 'A03:2021 - Injection',
        line: 10,
        description: 'User input from query parameters is concatenated directly into system shell invocation without sanitization.',
        recommendation: 'Avoid shell execution. Use `child_process.execFile` with argument arrays or dedicated network diagnostic libraries.',
        originalCode: 'exec(`ping -c 3 ${targetHost}`, (error, stdout, stderr) => {',
        fixedCode: 'const { execFile } = require(\'child_process\');\nexecFile(\'ping\', [\'-c\', \'3\', targetHost], (error, stdout) => {'
      },
      {
        id: 'vuln-js-2',
        title: 'Reflected Cross-Site Scripting (XSS)',
        severity: 'HIGH',
        cwe: 'CWE-79',
        owasp: 'A03:2021 - Injection',
        line: 14,
        description: 'Untrusted user input `targetHost` is rendered directly into HTML response body without encoding.',
        recommendation: 'Sanitize HTML output using `DOMPurify` or return structured JSON payloads instead of raw HTML fragments.',
        originalCode: 'res.send(`<h2>Diagnostic Output for ${targetHost}</h2><pre>${stdout}</pre>`);',
        fixedCode: 'res.json({ host: targetHost, output: stdout });'
      }
    ],
    techDebtMetrics: {
      maintainabilityIndex: '48/100 (High Risk)',
      cyclomaticComplexity: 5,
      securityScore: 24,
      estimatedRefactorTime: '30 mins'
    }
  },
  {
    id: 'go-concurrency-race',
    title: 'Go: Shared State Concurrency Race & Insecure TLS',
    language: 'go',
    filename: 'cache_worker.go',
    code: `package main

import (
	"crypto/tls"
	"fmt"
	"net/http"
	"sync"
)

type GlobalCache struct {
	data map[string]string // Race condition: map accessed concurrently without sync.Mutex
}

var cache = GlobalCache{data: make(map[string]string)}

func FetchRemoteConfig(url string, wg *sync.WaitGroup) {
	defer wg.Done()

	// Insecure TLS Skip Verify (CWE-295)
	tr := &http.Transport{
		TLSClientConfig: &tls.Config{InsecureSkipVerify: true},
	}
	client := &http.Client{Transport: tr}

	resp, err := client.Get(url)
	if err != nil {
		return
	}
	defer resp.Body.Close()

	// Data race bug on map write
	cache.data[url] = resp.Status
	fmt.Printf("Updated cache for %s\\n", url)
}
`,
    vulnerabilities: [
      {
        id: 'vuln-go-1',
        title: 'Insecure TLS Certificate Verification Disabled',
        severity: 'HIGH',
        cwe: 'CWE-295',
        owasp: 'A07:2021 - Identification & Auth Failures',
        line: 20,
        description: '`InsecureSkipVerify: true` disables TLS certificate validation, exposing network traffic to Man-in-the-Middle (MitM) attacks.',
        recommendation: 'Enforce standard TLS certificate validation with root CA certificate validation.',
        originalCode: 'TLSClientConfig: &tls.Config{InsecureSkipVerify: true}',
        fixedCode: 'TLSClientConfig: &tls.Config{MinVersion: tls.VersionTLS13}'
      },
      {
        id: 'techdebt-go-1',
        title: 'Concurrent Map Read/Write Data Race',
        severity: 'HIGH',
        cwe: 'CWE-362',
        owasp: 'A04:2021 - Insecure Design',
        line: 29,
        description: 'Go maps are not thread-safe. Concurrent writes across goroutines cause fatal runtime panics.',
        recommendation: 'Protect map operations with `sync.RWMutex` or `sync.Map`.',
        originalCode: 'cache.data[url] = resp.Status',
        fixedCode: 'cache.mu.Lock()\ncache.data[url] = resp.Status\ncache.mu.Unlock()'
      }
    ],
    techDebtMetrics: {
      maintainabilityIndex: '62/100 (Moderate)',
      cyclomaticComplexity: 4,
      securityScore: 40,
      estimatedRefactorTime: '20 mins'
    }
  }
];
