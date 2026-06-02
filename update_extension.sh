cat << 'DIFF' > patch.diff
--- vscode-extension/openclaude-vscode/src/extension.js
+++ vscode-extension/openclaude-vscode/src/extension.js
@@ -739,6 +739,12 @@
       transform: translateY(-1px);
       background-color: rgba(240, 148, 100, 0.1);
     }
+    .action-button.secondary:active:enabled,
+    .action-button.primary:active:enabled,
+    .refresh-button:active {
+      transform: translateY(0);
+      background-color: rgba(240, 148, 100, 0.16);
+    }
     .action-button:disabled {
       cursor: not-allowed;
       opacity: 0.58;
@@ -772,6 +778,12 @@
       cursor: pointer;
       text-align: left;
     }
+    .support-link:hover {
+      background-color: rgba(255, 255, 255, 0.04);
+    }
+    .support-link:active {
+      background-color: rgba(255, 255, 255, 0.08);
+    }
     .support-link:first-of-type {
       border-top: 0;
       padding-top: 0;
@@ -1012,6 +1024,12 @@
       padding: 8px 10px;
       cursor: pointer;
     }
+    button:hover {
+      background: var(--vscode-button-hoverBackground);
+    }
+    button:active {
+      opacity: 0.8;
+    }
   </style>
 </head>
 <body>
DIFF
patch -p0 < patch.diff
