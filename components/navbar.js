/**
 * SiteNav Web Component (<site-nav></site-nav>)
 * SEN 431: Data Mining Study Core
 *
 * Encapsulates the collapsible navigation sidebar, telemetry, lecture list,
 * active page detection, strata bars, and portal links.
 * 100% vanilla JavaScript with zero external dependencies.
 */

(function () {
  'use strict';

  var WEEKS_DATA = [
    {
      week: 1,
      badge: 'W01',
      title: 'Orientation, AI Dilemma & Foundations',
      meta: '106.7 m &middot; 01:46:44',
      colors: ['#A9825A', '#D0814F', '#E0B04A', '#3FB5A5', '#6F9ADB', '#A98BD6', '#8FBF7A', '#D9607A'],
      sublist: [
        { href: '#part-a', marker: 'A', label: 'Orientation, Ethics, and the Digital Lab' },
        { href: '#part-b', marker: 'B', label: 'Industry 4.0 and Smart Autonomous Systems' },
        { href: '#part-c', marker: 'C', label: 'Data as the New Oil and the Carbon Cost' },
        { href: '#part-d', marker: 'D', label: 'Decision Support Systems and Machine Learning' },
        { href: '#part-e', marker: 'E', label: 'The Illusion of Trust and AI Hallucinations' },
        { href: '#part-f', marker: 'F', label: 'The Art of the Prompt and Cambridge Curricula' },
        { href: '#part-g', marker: 'G', label: 'The Billion-Dollar Prompt: 5 Models Tested' },
        { href: '#part-h', marker: 'H', label: 'The 1986 Calculator Panic and the Lab Rats' },
        { href: '#errata', marker: '&para;', label: 'Speech Errata' },
        { href: '#video-lab', marker: '&#9654;', label: 'Curated Video Lab' }
      ]
    },
    {
      week: 2,
      badge: 'W02',
      title: 'KDD Process, DIKW Hierarchy & Taxonomy',
      meta: '128.5 m &middot; 02:08:32',
      colors: ['#A9825A', '#D0814F', '#E0B04A', '#3FB5A5', '#6F9ADB', '#A98BD6', '#8FBF7A', '#D9607A'],
      sublist: [
        { href: '#part-a', marker: 'A', label: 'Why Data Mining? Evolution from File Cabinets' },
        { href: '#part-b', marker: 'B', label: 'The KDD Process: Fayyad\u2019s 5-Stage Architecture' },
        { href: '#part-c', marker: 'C', label: 'The Data Mining Task Taxonomy: 4 Pillars' },
        { href: '#part-d', marker: 'D', label: 'The DIKW Pyramid & Epistemology of Knowledge' },
        { href: '#part-e', marker: 'E', label: 'Association vs. Causation: Simpson\u2019s Paradox' },
        { href: '#part-f', marker: 'F', label: 'Business & Real-World Use Cases: Churn & Fraud' },
        { href: '#part-g', marker: 'G', label: 'Data Mining Architecture: DB, DW & Engine' },
        { href: '#part-h', marker: 'H', label: 'Emerging Challenges & Synthesis: Scalability' },
        { href: '#errata', marker: '&para;', label: 'Speech Errata' },
        { href: '#video-lab', marker: '&#9654;', label: 'Curated Video Lab' }
      ]
    },
    {
      week: 3,
      badge: 'W03',
      title: 'Data Types, Dirty Data & Normalization',
      meta: '106.6 m &middot; 01:46:36',
      colors: ['#A9825A', '#D0814F', '#E0B04A', '#3FB5A5', '#6F9ADB', '#A98BD6', '#8FBF7A', '#D9607A'],
      sublist: [
        { href: '#part-a', marker: 'A', label: 'Week 2 Review &amp; KDD Bridge' },
        { href: '#part-b', marker: 'B', label: 'Matrices, Terminology, and Play Tennis' },
        { href: '#part-c', marker: 'C', label: 'Density, Sparsity, and Class Imbalance' },
        { href: '#part-d', marker: 'D', label: 'Benchmark Repositories: UCI vs. Kaggle' },
        { href: '#part-e', marker: 'E', label: 'Dataset File Formats: CSV, ARFF, and Weka' },
        { href: '#part-f', marker: 'F', label: 'Data Quality: Missing Values, Noise & Outliers' },
        { href: '#part-g', marker: 'G', label: 'GIGO and Occam\u2019s Razor' },
        { href: '#part-h', marker: 'H', label: 'Feature Normalization: Min\u2013Max vs. Z-Score' },
        { href: '#errata', marker: '&para;', label: 'Speech Errata' },
        { href: '#video-lab', marker: '&#9654;', label: 'Curated Video Lab' }
      ]
    },
    {
      week: 4,
      badge: 'W04',
      title: 'Classification, Lazy vs Eager, ZeroR &amp; OneR',
      meta: '115.7 m &middot; 01:55:40',
      colors: ['#A9825A', '#D0814F', '#E0B04A', '#3FB5A5', '#6F9ADB', '#A98BD6', '#8FBF7A', '#D9607A'],
      sublist: [
        { href: '#part-a', marker: 'A', label: 'From Data Preparation to the Four Core Tasks' },
        { href: '#part-b', marker: 'B', label: 'Classifiers vs. Regressors &amp; Learning Paradigms' },
        { href: '#part-c', marker: 'C', label: 'Lazy vs. Eager Learners and the Two Phases' },
        { href: '#part-d', marker: 'D', label: 'Decision Boundaries in 2D, 3D, and Hyperplanes' },
        { href: '#part-e', marker: 'E', label: 'White-Box Transparency vs. Black-Box Power' },
        { href: '#part-f', marker: 'F', label: 'The Baseline Benchmark: Zero Rule (ZeroR)' },
        { href: '#part-g', marker: 'G', label: 'One Rule (OneR) and Single-Feature Testing' },
        { href: '#part-h', marker: 'H', label: 'Resampling, Bootstrap, and Quantization' },
        { href: '#errata', marker: '&para;', label: 'Speech Errata' },
        { href: '#video-lab', marker: '&#9654;', label: 'Curated Video Lab' }
      ]
    },
    {
      week: 5,
      badge: 'W05',
      title: 'Distance Metrics, k-NN &amp; Voronoi',
      meta: '102.6 m &middot; 01:42:33',
      colors: ['#A9825A', '#D0814F', '#E0B04A', '#3FB5A5', '#6F9ADB', '#A98BD6', '#8FBF7A', '#D9607A'],
      sublist: [
        { href: '#part-a', marker: 'A', label: 'The Geometry of Distance and Euclidean Metric' },
        { href: '#part-b', marker: 'B', label: 'Manhattan, City-Blocks, and Grid Navigation' },
        { href: '#part-c', marker: 'C', label: 'Minkowski, Chebyshev, and Mahalanobis Spaces' },
        { href: '#part-d', marker: 'D', label: 'k-Nearest Neighbors (k-NN) Foundations' },
        { href: '#part-e', marker: 'E', label: 'Categorical k-NN &amp; Play Tennis Walkthrough' },
        { href: '#part-f', marker: 'F', label: 'The Voting Mechanism: Odd k &amp; Bias\u2013Variance' },
        { href: '#part-g', marker: 'G', label: 'Voronoi Diagrams: 1-NN &amp; Dirichlet Cells' },
        { href: '#part-h', marker: 'H', label: 'Linear Regression, OLS, and Exam Practice' },
        { href: '#errata', marker: '&para;', label: 'Speech Errata' },
        { href: '#video-lab', marker: '&#9654;', label: 'Curated Video Lab' }
      ]
    },
    {
      week: 6,
      badge: 'W06',
      title: 'Decision Trees, Purity, CART &amp; SVM',
      meta: '103.3 m &middot; 01:43:17',
      colors: ['#A9825A', '#D0814F', '#E0B04A', '#3FB5A5', '#6F9ADB', '#A98BD6', '#8FBF7A', '#D9607A'],
      sublist: [
        { href: '#part-a', marker: 'A', label: 'Week 5 Retrospective &amp; Exam Boundaries' },
        { href: '#part-b', marker: 'B', label: 'Foundations &amp; The Learner Triad' },
        { href: '#part-c', marker: 'C', label: 'Recursive Partitioning &amp; Node Purity' },
        { href: '#part-d', marker: 'D', label: 'Shannon Entropy &amp; Hand Calculations' },
        { href: '#part-e', marker: 'E', label: 'Information Gain &amp; ID3 Induction' },
        { href: '#part-f', marker: 'F', label: 'Gini Impurity, CART &amp; Hybrid Models' },
        { href: '#part-g', marker: 'G', label: 'Tree Depth, Overfitting &amp; Pruning' },
        { href: '#part-h', marker: 'H', label: 'Alternative Classifiers &amp; Interview Defense' },
        { href: '#errata', marker: '&para;', label: 'Speech Errata' },
        { href: '#video-lab', marker: '&#9654;', label: 'Curated Video Lab' }
      ]
    },
    {
      week: 7,
      badge: 'W07',
      title: 'Performance Evaluation &amp; Confusion Matrix',
      meta: '105.5 m &middot; 01:45:30',
      colors: ['#A9825A', '#D0814F', '#E0B04A', '#3FB5A5', '#6F9ADB', '#A98BD6', '#8FBF7A', '#D9607A'],
      sublist: [
        { href: '#part-a', marker: 'A', label: 'Midterm Architecture &amp; Review' },
        { href: '#part-b', marker: 'B', label: 'Evaluation Philosophy &amp; Ground Truth' },
        { href: '#part-c', marker: 'C', label: 'Confusion Matrix &amp; 4 Outcomes' },
        { href: '#part-d', marker: 'D', label: '2x2 Contingency &amp; Core Metrics' },
        { href: '#part-e', marker: 'E', label: 'Live Board 8-Patient COVID Benchmark' },
        { href: '#part-f', marker: 'F', label: 'Multiclass 3x3 Animal Matrix' },
        { href: '#part-g', marker: 'G', label: 'Lion One-vs-Rest &amp; F1 Proof' },
        { href: '#part-h', marker: 'H', label: 'CIFAR-10 Diagnostics &amp; Synthesis' },
        { href: '#video-lab', marker: '&#9654;', label: 'Curated Video Lab' },
        { href: '#terms', marker: '&sect;', label: 'Key Terms' },
        { href: '#errata', marker: '&para;', label: 'Speech Errata' }
      ]
    }
  ,
    {
      week: 8,
      badge: 'W08',
      title: 'Regression, Model Validation &amp; Cross-Validation',
      meta: '135.1 m &middot; 02:15:08',
      colors: ['#A9825A', '#D0814F', '#E0B04A', '#3FB5A5', '#6F9ADB', '#A98BD6'],
      sublist: [
        { href: '#part-a', marker: 'A', label: 'Week 7 Retrospective: Evaluation &amp; ROC-AUC' },
        { href: '#part-b', marker: 'B', label: 'Regression Foundations: Targets &amp; kNN' },
        { href: '#part-c', marker: 'C', label: 'Metrics: MAE, MSE, RMSE &amp; MAPE' },
        { href: '#part-d', marker: 'D', label: 'Generalisation, Overfitting &amp; Splits' },
        { href: '#part-e', marker: 'E', label: 'Cross-Validation &amp; 10-Fold Benchmark' },
        { href: '#part-f', marker: 'F', label: 'Midterm &amp; Off-Topic: Exam Q&amp;A' },
        { href: '#video-lab', marker: '&#9654;', label: 'Curated Video Lab' },
        { href: '#terms', marker: '&sect;', label: 'Key Terms' },
        { href: '#errata', marker: '&para;', label: 'Speech Errata' }
      ]
    },
    {
      week: 9,
      badge: 'W09',
      title: 'Clustering, Association Rules &amp; WEKA',
      meta: '111.1 m &middot; 01:51:04',
      colors: ['#A9825A', '#D0814F', '#E0B04A', '#3FB5A5', '#6F9ADB', '#A98BD6', '#8FBF7A'],
      sublist: [
        { href: '#part-a', marker: 'A', label: 'Post-Midterm Updates &amp; Unsupervised Foundations' },
        { href: '#part-b', marker: 'B', label: 'K-Means: Centroids, Iterations &amp; Distance Metrics' },
        { href: '#part-c', marker: 'C', label: 'Hierarchical Dendrograms &amp; Density Clustering' },
        { href: '#part-d', marker: 'D', label: 'UAV Swarm Paper &amp; Soft Clustering Replay' },
        { href: '#part-e', marker: 'E', label: 'Association Rule Mining, Metrics &amp; Apriori' },
        { href: '#part-f', marker: 'F', label: 'WEKA Workbench, Explorer Tabs &amp; Installer Block' },
        { href: '#part-g', marker: 'G', label: 'Audio Rescue, Extra Credit &amp; Next Lab Preview' },
        { href: '#video-lab', marker: '&#9654;', label: 'Curated Video Lab' },
        { href: '#terms', marker: '&sect;', label: 'Key Terms' },
        { href: '#errata', marker: '&para;', label: 'Speech Errata' }
      ]
    },
    {
      week: 10,
      badge: 'W10',
      title: 'Hands-On WEKA Lab &amp; Live Polls',
      meta: '117.3 m &middot; 01:57:19',
      colors: ['#A9825A', '#D0814F', '#E0B04A', '#3FB5A5', '#6F9ADB', '#A98BD6', '#8FBF7A', '#D9607A'],
      sublist: [
        { href: '#part-a', marker: 'A', label: 'IT Policy Visit, Unsupervised Recap &amp; Poll 1' },
        { href: '#part-b', marker: 'B', label: 'Centroid Math Poll 2, Density &amp; DBSCAN Poll 3' },
        { href: '#part-c', marker: 'C', label: 'Market Basket Math, Formats &amp; WEKA Classifier Map' },
        { href: '#part-d', marker: 'D', label: 'Remote Home PC Lab &amp; Weather Preprocess Filters' },
        { href: '#part-e', marker: 'E', label: 'Play Tennis Classify: ZeroR, IBk &amp; Matrix' },
        { href: '#part-f', marker: 'F', label: 'Fisher Iris Lab: Normalize, IBk, J48 Tree &amp; OneR' },
        { href: '#part-g', marker: 'G', label: 'WEKA Cluster Tab: SimpleKMeans &amp; Visuals' },
        { href: '#part-h', marker: 'H', label: 'Calendar Shock, Cumulative Final &amp; Grades' },
        { href: '#video-lab', marker: '&#9654;', label: 'Curated Video Lab' },
        { href: '#terms', marker: '&sect;', label: 'Key Terms' },
        { href: '#errata', marker: '&para;', label: 'Speech Errata' }
      ]
    },
    {
      week: 11,
      badge: 'W11',
      title: 'The Last Lecture: WEKA Lab, UCI &amp; Final Prep',
      meta: '129.8 m &middot; 02:09:50',
      colors: ['#A9825A', '#D0814F', '#E0B04A', '#3FB5A5', '#6F9ADB', '#A98BD6', '#8FBF7A', '#D9607A'],
      sublist: [
        { href: '#part-a', marker: 'A', label: 'Iris Preprocess &amp; 7-Classifier Benchmark' },
        { href: '#part-b', marker: 'B', label: 'Unlabelled Iris Clustering: K-Means, EM &amp; Trees' },
        { href: '#part-c', marker: 'C', label: 'Breast Cancer Dataset &amp; Apriori Rules' },
        { href: '#part-d', marker: 'D', label: 'Feature Selection, Benchmark Term &amp; Visualize' },
        { href: '#part-e', marker: 'E', label: 'UCI ML Repository, Kaggle &amp; Tabular vs. Temporal' },
        { href: '#part-f', marker: 'F', label: 'AI/ML Libraries Ecosystem &amp; LEGO Paradigm' },
        { href: '#part-g', marker: 'G', label: 'The Last Lecture: Polls 1&ndash;3, Perceptron &amp; Venn' },
        { href: '#part-h', marker: 'H', label: 'Midterm Praise, Final Exam Blueprint &amp; Polls 10&ndash;12' },
        { href: '#video-lab', marker: '&#9654;', label: 'Curated Video Lab' },
        { href: '#terms', marker: '&sect;', label: 'Key Terms' },
        { href: '#errata', marker: '&para;', label: 'Speech Errata' }
      ]
    }];

  var FINAL_EXAM_DATA = {
    badge: 'WFE',
    title: 'Final Exam Roadmap &amp; Vault',
    meta: '60% Weight &middot; Cumulative W01&ndash;W11',
    sublist: [
      { href: '#blueprint', marker: '!', label: 'Official Exam Blueprint' },
      { href: '#scope-roadmap', marker: '1-4', label: '4-Phase Study Roadmap' },
      { href: '#write-this-down', marker: '*', label: '&ldquo;Write This Down&rdquo; Vault (34)' },
      { href: '#calculations', marker: '&Sigma;', label: 'No-Calc Formula Playbook' },
      { href: '#weka-lab', marker: 'W', label: 'WEKA &amp; Ecosystem Traps' },
      { href: '#excluded', marker: 'X', label: 'Excluded Boundaries' },
      { href: '#master-checklist', marker: '&check;', label: 'Readiness Checklist (14)' }
    ]
  };

  function ensureWfeStyles() {
    if (document.getElementById('wfe-nav-styles')) return;
    var st = document.createElement('style');
    st.id = 'wfe-nav-styles';
    st.textContent =
      '.sb-nav-lbl.sb-exam-lbl{color:#FB7185;margin-top:0.1rem}' +
      '.sb-list.sb-exam-list{margin-bottom:0.75rem}' +
      '.sb-item.sb-exam-special{background:linear-gradient(135deg,rgba(225,29,72,.22),rgba(159,18,57,.12));border:1px solid rgba(244,63,94,.55);box-shadow:0 2px 10px rgba(225,29,72,.14)}' +
      '.sb-item.sb-exam-special:hover{background:linear-gradient(135deg,rgba(225,29,72,.34),rgba(159,18,57,.20));border-color:#FB7185}' +
      '.sb-item.sb-exam-special.active{background:linear-gradient(135deg,rgba(225,29,72,.38),rgba(159,18,57,.22));border-color:#FDA4AF;box-shadow:0 0 0 1px rgba(251,113,133,.35),0 4px 14px rgba(225,29,72,.24)}' +
      '.sb-item.sb-exam-special .sb-wk-badge{background:#E11D48;color:#fff;border-color:#FB7185}' +
      '.sb-item.sb-exam-special .sb-wk-title{color:#FFE4E6}' +
      '.sb-item.sb-exam-special.active .sb-wk-title{color:#fff}' +
      '.sb-item.sb-exam-special .sb-wk-meta{color:#FDA4AF}' +
      '.sb-item.sb-exam-special .sb-sublist{border-top-color:rgba(251,113,133,.25)}' +
      '.sb-item.sb-exam-special .sb-marker{color:#FB7185}' +
      ':root[data-theme="light"] .sb-nav-lbl.sb-exam-lbl{color:#9F1239!important}' +
      ':root[data-theme="light"] .sb-item.sb-exam-special{background:linear-gradient(135deg,rgba(179,32,46,.12),rgba(159,18,57,.05))!important;border-color:rgba(179,32,46,.45)!important;box-shadow:0 2px 8px rgba(179,32,46,.08)!important}' +
      ':root[data-theme="light"] .sb-item.sb-exam-special:hover{background:linear-gradient(135deg,rgba(179,32,46,.20),rgba(159,18,57,.10))!important;border-color:#B3202E!important}' +
      ':root[data-theme="light"] .sb-item.sb-exam-special.active{background:linear-gradient(135deg,rgba(179,32,46,.24),rgba(159,18,57,.12))!important;border-color:#9F1239!important}' +
      ':root[data-theme="light"] .sb-item.sb-exam-special .sb-wk-badge{background:#B3202E!important;color:#fff!important;border-color:#9F1239!important}' +
      ':root[data-theme="light"] .sb-item.sb-exam-special .sb-wk-title{color:#881337!important}' +
      ':root[data-theme="light"] .sb-item.sb-exam-special .sb-wk-meta{color:#9F1239!important}' +
      ':root[data-theme="light"] .sb-item.sb-exam-special .sb-marker{color:#B3202E!important}';
    document.head.appendChild(st);
  }

  class SiteNav extends HTMLElement {
    constructor() {
      super();
    }

    connectedCallback() {
      ensureWfeStyles();
      this.render();
      this.bindInteractions();
    }

    detectPage() {
      var rawPath = window.location.pathname || '';
      var decoded = '';
      try {
        decoded = decodeURIComponent(rawPath);
      } catch (e) {
        decoded = rawPath;
      }
      var filename = decoded.split('/').pop().toLowerCase();

      var isShortNaming = /week-(?:0?\d+|fe)/i.test(filename);
      var wkMatch = filename.match(/week[\s_-]*0?(\d+)/i);
      var activeWeek = wkMatch ? parseInt(wkMatch[1], 10) : null;
      var isFinalExam = /final[\s_-]*exam|week-fe/i.test(filename);
      var isIndex = !activeWeek && !isFinalExam && (!filename || filename === 'index.html' || filename === 'index' || filename.endsWith('/'));

      return {
        activeWeek: activeWeek,
        isFinalExam: isFinalExam,
        isShortNaming: isShortNaming,
        isIndex: isIndex,
        filename: filename
      };
    }

    render() {
      var info = this.detectPage();
      var activeWeek = info.activeWeek;
      var isFinalExam = info.isFinalExam;
      var isShort = info.isShortNaming;
      var isIndex = info.isIndex;

      var wfeHref = isShort ? 'week-fe.html' : 'Data Mining Final Exam Roadmap.html';
      var wfeSublistHtml = '';
      if (isFinalExam && FINAL_EXAM_DATA.sublist.length > 0) {
        wfeSublistHtml = '<ul class="sb-sublist">\n' + FINAL_EXAM_DATA.sublist.map(function (s) {
          return '    <li><a class="sb-sublink" href="' + s.href + '"><span class="sb-marker">' + s.marker + '</span><span>' + s.label + '</span></a></li>';
        }).join('\n') + '\n  </ul>';
      }
      var wfeItemHtml =
        '  <li class="sb-item sb-exam-special' + (isFinalExam ? ' active' : '') + '">\n' +
        '    <a class="sb-link' + (isFinalExam ? ' active' : '') + '" data-special="wfe" href="' + wfeHref + '">\n' +
        '      <span class="sb-wk-badge">' + FINAL_EXAM_DATA.badge + '</span>\n' +
        '      <div class="sb-wk-body">\n' +
        '        <span class="sb-wk-title">' + FINAL_EXAM_DATA.title + '</span>\n' +
        '        <span class="sb-wk-meta">' + FINAL_EXAM_DATA.meta + '</span>\n' +
        '        <div class="sb-strata-bar"><span class="sb-seg" style="background:#FB7185"></span></div>\n' +
        '      </div>\n' +
        '    </a>\n' +
        (wfeSublistHtml ? '  ' + wfeSublistHtml + '\n' : '') +
        '  </li>';

      var itemsHtml = WEEKS_DATA.map(function (w) {
        var isActive = (activeWeek === w.week);
        var href = isShort ? ((w.week < 10 ? 'week-0' : 'week-') + w.week + '.html') : ('Data Mining Week ' + w.week + ' Log.html');

        var strataHtml = w.colors.map(function (c) {
          return '<span class="sb-seg" style="background:' + c + '"></span>';
        }).join('');

        var sublistHtml = '';
        if (isActive && w.sublist && w.sublist.length > 0) {
          sublistHtml = '<ul class="sb-sublist">\n' + w.sublist.map(function (s) {
            return '    <li><a class="sb-sublink" href="' + s.href + '"><span class="sb-marker">' + s.marker + '</span><span>' + s.label + '</span></a></li>';
          }).join('\n') + '\n  </ul>';
        }

        var itemClass = isActive ? 'sb-item active' : 'sb-item';
        var linkClass = isActive ? 'sb-link active' : 'sb-link';

        return '  <li class="' + itemClass + '">\n' +
          '    <a class="' + linkClass + '" data-week="' + w.week + '" href="' + href + '">\n' +
          '      <span class="sb-wk-badge">' + w.badge + '</span>\n' +
          '      <div class="sb-wk-body">\n' +
          '        <span class="sb-wk-title">' + w.title + '</span>\n' +
          '        <span class="sb-wk-meta">' + w.meta + '</span>\n' +
          '        <div class="sb-strata-bar">' + strataHtml + '</div>\n' +
          '      </div>\n' +
          '    </a>\n' +
          (sublistHtml ? '  ' + sublistHtml + '\n' : '') +
          '  </li>';
      }).join('\n');

      var portalClass = isIndex ? 'sb-portal-link active' : 'sb-portal-link';

      this.innerHTML =
        '<aside aria-label="Course Lecture Archive" id="core-sidebar">\n' +
        '  <div class="sb-head">\n' +
        '    <a class="sb-brand" href="index.html">\n' +
        '      <span class="sb-drill-icon">&#x2BD0;</span>\n' +
        '      <div class="sb-brand-meta">\n' +
        '        <span class="sb-brand-sub">SEN 431 &middot; IAU</span>\n' +
        '        <span class="sb-brand-title">Study Core Log</span>\n' +
        '      </div>\n' +
        '    </a>\n' +
        '    <button aria-label="Close Navigation" class="sb-close-btn" id="sidebar-close-btn" type="button">&times;</button>\n' +
        '  </div>\n\n' +
        '  <div class="sb-telemetry">\n' +
        '    <div class="sb-tele-col">\n' +
        '      <span class="sb-tele-lbl">CORE DRILLED</span>\n' +
        '      <span class="sb-tele-val">1262.2 m</span>\n' +
        '    </div>\n' +
        '    <div class="sb-tele-col">\n' +
        '      <span class="sb-tele-lbl">STRATA INDEXED</span>\n' +
        '      <span class="sb-tele-val">85 Layers</span>\n' +
        '    </div>\n' +
        '  </div>\n\n' +
        '  <nav class="sb-scroll" aria-label="Course Lecture Archive">\n' +
        '    <div class="sb-nav-lbl sb-exam-lbl">\n' +
        '      <span>EXAM COMMAND</span>\n' +
        '      <span>FINAL PREP</span>\n' +
        '    </div>\n' +
        '    <ul class="sb-list sb-exam-list">\n' +
        wfeItemHtml + '\n' +
        '    </ul>\n' +
        '    <div class="sb-nav-lbl">\n' +
        '      <span>LECTURE ARCHIVE</span>\n' +
        '      <span>11 / 14 WKS</span>\n' +
        '    </div>\n' +
        '    <ul class="sb-list">\n' +
        itemsHtml + '\n' +
        '    </ul>\n' +
        '  </nav>\n\n' +
        '  <div class="sb-footer">\n' +
        '    <a class="' + portalClass + '" href="index.html">\n' +
        '      <span>&#x25C7;</span> Master Portal Index\n' +
        '    </a>\n' +
        '    <button class="sb-theme-toggle" id="sb-theme-toggle" title="Toggle Light / Dark Mode (Shortcut: T)" type="button">\n' +
        '      <span class="theme-icon">&#x25D1;</span>\n' +
        '      <span class="theme-text">Theme: Dark</span>\n' +
        '    </button>\n' +
        '    <div class="sb-keyhint">\n' +
        '      Shortcut: Press <kbd>[</kbd> to toggle &middot; <kbd>T</kbd> for theme\n' +
        '    </div>\n' +
        '  </div>\n' +
        '</aside>\n' +
        '<div id="sidebar-backdrop"></div>';
    }

    bindInteractions() {
      // Sync theme icon and text to current document theme
      var curTheme = document.documentElement.getAttribute('data-theme');
      if (!curTheme) {
        try { curTheme = localStorage.getItem('sen431_theme'); } catch (e) {}
      }
      if (!curTheme) curTheme = 'dark';

      var themeBtn = this.querySelector('#sb-theme-toggle');
      if (themeBtn) {
        var icon = themeBtn.querySelector('.theme-icon');
        var text = themeBtn.querySelector('.theme-text');
        if (curTheme === 'dark') {
          if (icon) icon.innerHTML = '&#x25D1;';
          if (text) text.textContent = 'Theme: Dark';
        } else {
          if (icon) icon.innerHTML = '&#x25D0;';
          if (text) text.textContent = 'Theme: Light';
        }
      }

      // Close button handler (backup if main.js hasn't bound yet)
      var closeBtn = this.querySelector('#sidebar-close-btn');
      if (closeBtn) {
        closeBtn.addEventListener('click', function () {
          document.body.classList.remove('sidebar-open');
          try { localStorage.setItem('sen431_core_sidebar_open', '0'); } catch (e) {}
        });
      }

      // Backdrop handler (backup if main.js hasn't bound yet)
      var backdrop = this.querySelector('#sidebar-backdrop');
      if (backdrop) {
        backdrop.addEventListener('click', function () {
          document.body.classList.remove('sidebar-open');
          try { localStorage.setItem('sen431_core_sidebar_open', '0'); } catch (e) {}
        });
      }

      // Auto-close on handheld when sublink clicked
      var subLinks = this.querySelectorAll('.sb-sublist a');
      subLinks.forEach(function (link) {
        link.addEventListener('click', function () {
          if (window.innerWidth < 1200) {
            document.body.classList.remove('sidebar-open');
          }
        });
      });
    }
  }

  // Register Custom Element
  if (!customElements.get('site-nav')) {
    customElements.define('site-nav', SiteNav);
  }
})();
