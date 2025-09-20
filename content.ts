import { Industry } from './types';

type IndustryContent = {
  [key in Industry]: any;
};

export const content: IndustryContent = {
  supply_chain: {
    app: {
      header: {
        en: 'Supply Chain AI Agent VDS',
        ko: '공급망 관리 AI 에이전트 VDS',
      },
    },
    sidebar: {
      en: {
        title: 'VDS Development Plan',
        navItems: {
          step1: '1. Domain & Intent',
          step2: '2. Data Generation',
          step3: '3. Ontology Modeling',
          step4: '4. Agent Simulation',
        },
      },
      ko: {
        title: 'VDS 개발 계획',
        navItems: {
          step1: '1. 도메인 및 목적 정의',
          step2: '2. 데이터 생성',
          step3: '3. 온톨로지 모델링',
          step4: '4. 에이전트 시뮬레이션',
        },
      },
    },
    step1: {
      en: {
        title: 'Step 1: Supply Chain Domain & Intent',
        description: 'Define business goals for the AI agent and "Competency Questions" to validate its performance in Supply Chain Management.',
        objective: {
          title: 'A. Core Objective',
          p1: 'The primary business problem is to predict and mitigate supply chain disruptions.',
          list: ['Predict probability of part shortages.', 'Execute automated purchase orders.', 'Optimize inventory levels based on risk.'],
        },
        boundary: {
          title: 'B. Domain Boundary',
          p1: 'Defining the scope by identifying core entities and their relationships for the ontology.',
          tags: ['Parts', 'Suppliers', 'Orders', 'Shipments', 'Warehouses'],
        },
        cq: {
          title: 'C. Competency Questions (CQs)',
          p1: 'Critical questions the AI agent must answer, serving as verification guidelines.',
          questions: [
            { id: 'CQ1', text: `"If supplier X's lead time is delayed by 20%, what parts in next week's production plan will be affected?"` },
            { id: 'CQ2', text: `"Which purchase orders are at high risk of delay due to a storm forecast?"` },
            { id: 'CQ3', text: `"What is the optimal re-order quantity for part P-123?"` },
          ],
        },
      },
      ko: {
        title: '1단계: 공급망 도메인 및 목적 정의',
        description: '공급망 관리 AI 에이전트의 비즈니스 목표와 성능 검증에 사용될 핵심 "역량 질문"을 정의합니다.',
        objective: {
          title: 'A. 핵심 목표',
          p1: '핵심 비즈니스 문제는 공급망 중단을 예측하고 완화하는 것입니다.',
          list: ['부품 부족 확률 예측.', '자동 구매 발주 실행.', '위험 분석 기반 재고 수준 최적화.'],
        },
        boundary: {
          title: 'B. 도메인 경계',
          p1: '온톨로지를 위해 핵심 엔티티와 그 관계를 식별하여 시뮬레이션 범위를 정의합니다.',
          tags: ['부품', '공급업체', '주문', '운송', '창고'],
        },
        cq: {
          title: 'C. 역량 질문 (CQs)',
          p1: 'AI 에이전트가 반드시 답변해야 하는 핵심 질문으로, 시스템 검증 가이드라인 역할을 합니다.',
          questions: [
            { id: 'CQ1', text: `"만약 공급업체 X의 리드 타임이 20% 지연되면, 다음 주 생산 계획에 영향을 받는 부품은 무엇인가?"` },
            { id: 'CQ2', text: `"폭풍 예보로 인해 지연 위험이 높은 구매 주문은 무엇인가?"` },
            { id: 'CQ3', text: `"부품 P-123의 최적 재주문 수량은 얼마인가?"` },
          ],
        },
      },
    },
    step2: {
      en: {
        title: 'Step 2: Generate Supply Chain Data',
        description: 'Generate various types of virtual data that serve as "sensor" inputs for the AI agent, mimicking a real-world supply chain environment.',
        button: 'Generate',
        generating: 'Generating...',
        recordsLabel: 'Number of Records',
        cards: {
          structured: 'D. Structured Data (Parts, Suppliers)',
          unstructured: 'E. Unstructured Data (Emails)',
          relational: 'F. Relational Data (KG Edges)',
          feedback: 'G. Feedback Data (Performance Logs)',
        }
      },
      ko: {
        title: '2단계: 공급망 데이터 생성',
        description: 'AI 에이전트의 "센서" 입력 역할을 하는 다양한 형태의 가상 데이터를 생성하여 실제 공급망 환경을 모방합니다.',
        button: '생성',
        generating: '생성 중...',
        recordsLabel: '레코드 수',
        cards: {
          structured: 'D. 정형 데이터 (부품, 공급업체)',
          unstructured: 'E. 비정형 데이터 (이메일)',
          relational: 'F. 관계형 데이터 (지식그래프 엣지)',
          feedback: 'G. 피드백 데이터 (성능 로그)',
        }
      }
    },
    step3: {
      en: {
        title: 'Step 3: Supply Chain Ontology Modeling',
        description: 'This module defines the "blueprint" for the Knowledge Graph, enabling the agent to understand and reason about the supply chain domain.',
        class: {
          title: 'H. Class & Property Definition',
          p1: 'Defining the core entities (Classes) and their characteristics (Properties).',
          examples: [
            { name: 'Class: Part', props: ['Property: lead_time', 'Property: price'] },
            { name: 'Class: Supplier', props: ['Property: reliability_score', 'Property: location'] },
            { name: 'Class: Order', props: ['Property: quantity', 'Property: status'] },
          ]
        },
        relation: {
          title: 'I. Relation & Hierarchy Definition',
          p1: 'Defining connections between entities to enable complex analysis.',
          examples: [
            '<code class="bg-gray-900 text-cyan-300 px-2 py-1 rounded">supplied_by</code> (Part → Supplier)',
            'Hierarchy: <code class="bg-gray-900 text-cyan-300 px-2 py-1 rounded">FinishedGood</code> is a sub-class of <code class="bg-gray-900 text-cyan-300 px-2 py-1 rounded">Part</code>.'
          ],
        },
        axiom: {
          title: 'J. Logical Axioms & Constraints',
          p1: 'Defining rules and constraints to enable logical reasoning.',
          axiom_comment: '// Example Axiom',
          axiom_rule: "IF supplier.lead_time > 30\nTHEN supplier is_a 'HighRiskSupplier'",
          constraint_comment: '// Example Constraint',
          constraint_rule: 'CONSTRAINT: An Order must contain at least one Part.',
        }
      },
      ko: {
        title: '3단계: 공급망 온톨로지 모델링',
        description: '이 모듈은 지식 그래프의 "청사진"을 정의하여, 에이전트가 공급망 도메인을 이해하고 추론할 수 있게 합니다.',
        class: {
          title: 'H. 클래스 및 속성 정의',
          p1: '핵심 개체(클래스)와 그 특성(속성)을 정의합니다.',
          examples: [
            { name: '클래스: 부품', props: ['속성: 리드타임', '속성: 가격'] },
            { name: '클래스: 공급업체', props: ['속성: 신뢰도 점수', '속성: 위치'] },
            { name: '클래스: 주문', props: ['속성: 수량', '속성: 상태'] },
          ]
        },
        relation: {
          title: 'I. 관계 및 계층 정의',
          p1: '복잡한 연관 분석을 가능하게 하기 위해 개체 간의 연결을 정의합니다.',
          examples: [
            '<code class="bg-gray-900 text-cyan-300 px-2 py-1 rounded">supplied_by</code> (부품 → 공급업체)',
            '계층: <code class="bg-gray-900 text-cyan-300 px-2 py-1 rounded">완제품</code>은 <code class="bg-gray-900 text-cyan-300 px-2 py-1 rounded">부품</code>의 하위 클래스입니다.'
          ]
        },
        axiom: {
          title: 'J. 논리적 공리 및 제약',
          p1: '논리적 추론을 가능하게 하는 규칙과 제약 조건을 정의합니다.',
          axiom_comment: '// 예시 공리',
          axiom_rule: "IF 공급업체.리드타임 > 30\nTHEN 해당 공급업체는 '고위험공급업체'",
          constraint_comment: '// 예시 제약 조건',
          constraint_rule: '제약: 주문은 최소 하나 이상의 부품을 포함해야 함.',
        }
      }
    },
    step4: {
      en: {
        title: 'Step 4: Agent Simulation',
        description: 'The AI agent operates on the Knowledge Graph, using simulated tools and APIs to perform actions and answer Competency Questions.',
        input: {
          title: 'Agent Task Input',
          p1: 'Provide a task for the AI agent to solve using a ReAct-style framework.',
          placeholder: 'Enter a task for the agent...',
          button: 'Run Simulation',
          loading_button: 'Running...',
          error_empty: 'Prompt cannot be empty.',
        },
        log: {
          title: 'Simulation Log',
          placeholder: 'Simulation logs will appear here...',
        },
        prompt: "If supplier 'Global Chips' has a 20% lead time delay, what parts are affected and is there a risk to production?"
      },
      ko: {
        title: '4단계: 에이전트 시뮬레이션',
        description: 'AI 에이전트가 지식 그래프 위에서 시뮬레이션된 도구와 API를 사용해 동작을 수행하며 역량 질문에 답변합니다.',
        input: {
          title: '에이전트 작업 입력',
          p1: 'AI 에이전트가 ReAct 스타일 프레임워크를 사용해 해결할 작업을 제공하세요.',
          placeholder: '에이전트에게 작업을 입력하세요...',
          button: '시뮬레이션 실행',
          loading_button: '실행 중...',
          error_empty: '프롬프트는 비워둘 수 없습니다.',
        },
        log: {
          title: '시뮬레이션 로그',
          placeholder: '시뮬레이션 로그가 여기에 표시됩니다...',
        },
        prompt: "만약 'Global Chips' 공급업체의 리드 타임이 20% 지연된다면, 어떤 부품이 영향을 받으며 생산에 차질이 생길 위험이 있나요?"
      }
    }
  },
  healthcare: {
    app: {
      header: {
        en: 'Healthcare AI Agent VDS',
        ko: '헬스케어 AI 에이전트 VDS',
      },
    },
    sidebar: {
      en: {
        title: 'VDS Development Plan',
        navItems: {
          step1: '1. Domain & Intent',
          step2: '2. Data Generation',
          step3: '3. Ontology Modeling',
          step4: '4. Agent Simulation',
        },
      },
      ko: {
        title: 'VDS 개발 계획',
        navItems: {
          step1: '1. 도메인 및 목적 정의',
          step2: '2. 데이터 생성',
          step3: '3. 온톨로지 모델링',
          step4: '4. 에이전트 시뮬레이션',
        },
      },
    },
    step1: {
      en: {
        title: 'Step 1: Healthcare Domain & Intent',
        description: 'Define the goals for a clinical decision support agent, focusing on patient risk stratification and personalized care.',
        objective: {
          title: 'A. Core Objective',
          p1: 'The primary goal is to identify high-risk patients proactively for early intervention.',
          list: ['Predict 30-day hospital readmission risk.', 'Identify patients with undiagnosed conditions.', 'Recommend personalized treatment adjustments.'],
        },
        boundary: {
          title: 'B. Domain Boundary',
          p1: 'Defining core clinical entities for the patient knowledge graph.',
          tags: ['Patients', 'Conditions', 'Medications', 'Lab Results', 'Appointments'],
        },
        cq: {
          title: 'C. Competency Questions (CQs)',
          p1: 'Clinical questions the agent must answer to be considered effective.',
          questions: [
            { id: 'CQ1', text: `"Which diabetic patients are at high risk of readmission within 30 days based on their latest lab results and medications?"` },
            { id: 'CQ2', text: `"Does patient X's symptom profile suggest a high probability of an undiagnosed autoimmune disorder?"` },
            { id: 'CQ3', text: `"What is the optimal medication adjustment for a patient with hypertension and declining kidney function?"` },
          ],
        },
      },
      ko: {
        title: '1단계: 헬스케어 도메인 및 목적 정의',
        description: '환자 위험 계층화 및 개인 맞춤형 치료에 초점을 맞춘 임상 의사결정 지원 에이전트의 목표를 정의합니다.',
        objective: {
          title: 'A. 핵심 목표',
          p1: '핵심 목표는 선제적 개입을 위해 고위험 환자를 사전에 식별하는 것입니다.',
          list: ['30일 내 병원 재입원 위험 예측.', '진단되지 않은 질환을 가진 환자 식별.', '개인 맞춤형 치료법 조정 추천.'],
        },
        boundary: {
          title: 'B. 도메인 경계',
          p1: '환자 지식 그래프의 핵심 임상 엔티티를 정의합니다.',
          tags: ['환자', '질병', '약물', '검사 결과', '진료 예약'],
        },
        cq: {
          title: 'C. 역량 질문 (CQs)',
          p1: '에이전트가 효과적이라고 간주되기 위해 반드시 답변해야 하는 임상 질문입니다.',
          questions: [
            { id: 'CQ1', text: `"최신 검사 결과와 약물 처방을 기반으로 30일 내 재입원 위험이 높은 당뇨병 환자는 누구인가?"` },
            { id: 'CQ2', text: `"환자 X의 증상 프로필이 진단되지 않은 자가면역 질환의 높은 가능성을 시사하는가?"` },
            { id: 'CQ3', text: `"고혈압과 신장 기능 저하를 보이는 환자에게 최적의 약물 조정 방안은 무엇인가?"` },
          ],
        },
      },
    },
    step2: {
      en: {
        title: 'Step 2: Generate Clinical Data',
        description: 'Generate synthetic clinical data to populate the patient knowledge graph, including patient records, clinical notes, and lab results.',
        button: 'Generate',
        generating: 'Generating...',
        recordsLabel: 'Number of Records',
        cards: {
          structured: 'D. Structured Data (Patient Demographics)',
          unstructured: 'E. Unstructured Data (Clinical Notes)',
          relational: 'F. Relational Data (Patient-Medication Links)',
          feedback: 'G. Feedback Data (Clinician Feedback)',
        }
      },
      ko: {
        title: '2단계: 임상 데이터 생성',
        description: '환자 기록, 임상 노트, 검사 결과를 포함한 합성 임상 데이터를 생성하여 환자 지식 그래프를 구성합니다.',
        button: '생성',
        generating: '생성 중...',
        recordsLabel: '레코드 수',
        cards: {
          structured: 'D. 정형 데이터 (환자 인구통계)',
          unstructured: 'E. 비정형 데이터 (임상 노트)',
          relational: 'F. 관계형 데이터 (환자-약물 연결)',
          feedback: 'G. 피드백 데이터 (의료진 피드백)',
        }
      }
    },
     step3: {
      en: {
        title: 'Step 3: Clinical Ontology Modeling',
        description: 'Define the "blueprint" for the Patient Knowledge Graph, enabling the agent to reason about complex clinical relationships.',
        class: {
          title: 'H. Class & Property Definition',
          p1: 'Defining core clinical concepts (Classes) and their characteristics (Properties).',
          examples: [
            { name: 'Class: Patient', props: ['Property: age', 'Property: gender'] },
            { name: 'Class: Condition', props: ['Property: icd10_code', 'Property: onset_date'] },
            { name: 'Class: Medication', props: ['Property: dosage', 'Property: frequency'] },
          ]
        },
        relation: {
          title: 'I. Relation & Hierarchy Definition',
          p1: 'Defining connections between clinical entities.',
          examples: [
            '<code class="bg-gray-900 text-cyan-300 px-2 py-1 rounded">has_condition</code> (Patient → Condition)',
            '<code class="bg-gray-900 text-cyan-300 px-2 py-1 rounded">prescribes</code> (Doctor → Medication)',
            'Hierarchy: <code class="bg-gray-900 text-cyan-300 px-2 py-1 rounded">DiabetesMellitus</code> is a sub-class of <code class="bg-gray-900 text-cyan-300 px-2 py-1 rounded">EndocrineDisorder</code>.'
          ],
        },
        axiom: {
          title: 'J. Logical Axioms & Constraints',
          p1: 'Defining clinical rules to enable advanced reasoning.',
          axiom_comment: '// Example Axiom',
          axiom_rule: "IF patient.HbA1c > 8.0 AND has_condition('Hypertension')\nTHEN patient is_a 'HighRiskDiabeticPatient'",
          constraint_comment: '// Example Constraint',
          constraint_rule: 'CONSTRAINT: A prescription must be linked to a Patient.',
        }
      },
      ko: {
        title: '3단계: 임상 온톨로지 모델링',
        description: '에이전트가 복잡한 임상 관계를 추론할 수 있도록 환자 지식 그래프의 "청사진"을 정의합니다.',
        class: {
          title: 'H. 클래스 및 속성 정의',
          p1: '핵심 임상 개념(클래스)과 그 특성(속성)을 정의합니다.',
          examples: [
            { name: '클래스: 환자', props: ['속성: 나이', '속성: 성별'] },
            { name: '클래스: 질병', props: ['속성: ICD-10 코드', '속성: 발병일'] },
            { name: '클래스: 약물', props: ['속성: 복용량', '속성: 빈도'] },
          ]
        },
        relation: {
          title: 'I. 관계 및 계층 정의',
          p1: '임상 개체 간의 연결을 정의합니다.',
          examples: [
            '<code class="bg-gray-900 text-cyan-300 px-2 py-1 rounded">has_condition</code> (환자 → 질병)',
            '<code class="bg-gray-900 text-cyan-300 px-2 py-1 rounded">prescribes</code> (의사 → 약물)',
            '계층: <code class="bg-gray-900 text-cyan-300 px-2 py-1 rounded">당뇨병</code>은 <code class="bg-gray-900 text-cyan-300 px-2 py-1 rounded">내분비질환</code>의 하위 클래스입니다.'
          ]
        },
        axiom: {
          title: 'J. 논리적 공리 및 제약',
          p1: '고급 추론을 가능하게 하는 임상 규칙을 정의합니다.',
          axiom_comment: '// 예시 공리',
          axiom_rule: "IF 환자.당화혈색소 > 8.0 AND has_condition('고혈압')\nTHEN 해당 환자는 '고위험당뇨환자'",
          constraint_comment: '// 예시 제약 조건',
          constraint_rule: '제약: 처방전은 반드시 환자와 연결되어야 함.',
        }
      }
    },
    step4: {
        en: {
          title: 'Step 4: Agent Simulation',
          description: 'The AI agent uses the Patient KG to analyze patient data, predict risks, and suggest interventions.',
          input: {
            title: 'Agent Task Input',
            p1: 'Provide a clinical query for the agent to resolve.',
            placeholder: 'Enter a clinical query...',
            button: 'Run Simulation',
            loading_button: 'Analyzing...',
            error_empty: 'Prompt cannot be empty.',
          },
          log: {
            title: 'Simulation Log',
            placeholder: 'Clinical analysis logs will appear here...',
          },
          prompt: "Analyze patient ID 789's latest lab results and clinical notes to assess their 30-day hospital readmission risk."
        },
        ko: {
          title: '4단계: 에이전트 시뮬레이션',
          description: 'AI 에이전트는 환자 지식 그래프를 사용하여 환자 데이터를 분석하고 위험을 예측하며 개입을 제안합니다.',
          input: {
            title: '에이전트 작업 입력',
            p1: '에이전트가 해결할 임상 질문을 제공하세요.',
            placeholder: '임상 질문을 입력하세요...',
            button: '시뮬레이션 실행',
            loading_button: '분석 중...',
            error_empty: '프롬프트는 비워둘 수 없습니다.',
          },
          log: {
            title: '시뮬레이션 로그',
            placeholder: '임상 분석 로그가 여기에 표시됩니다...',
          },
          prompt: "환자 ID 789의 최신 검사 결과와 임상 노트를 분석하여 30일 내 병원 재입원 위험을 평가하라."
        }
    }
  },
  finance: {
    app: {
      header: {
        en: 'Financial Fraud Detection AI Agent VDS',
        ko: '금융 사기 탐지 AI 에이전트 VDS',
      },
    },
    sidebar: {
      en: {
        title: 'VDS Development Plan',
        navItems: {
          step1: '1. Domain & Intent',
          step2: '2. Data Generation',
          step3: '3. Ontology Modeling',
          step4: '4. Agent Simulation',
        },
      },
      ko: {
        title: 'VDS 개발 계획',
        navItems: {
          step1: '1. 도메인 및 목적 정의',
          step2: '2. 데이터 생성',
          step3: '3. 온톨로지 모델링',
          step4: '4. 에이전트 시뮬레이션',
        },
      },
    },
     step1: {
      en: {
        title: 'Step 1: Finance Domain & Intent',
        description: 'Define the goals for a fraud detection agent, focusing on real-time transaction monitoring and anomaly detection.',
        objective: {
          title: 'A. Core Objective',
          p1: 'The primary goal is to identify and block fraudulent transactions in real-time with high accuracy.',
          list: ['Detect anomalous transaction patterns.', 'Identify account takeover attempts.', 'Reduce false positive rates.'],
        },
        boundary: {
          title: 'B. Domain Boundary',
          p1: 'Defining core financial entities for the transaction knowledge graph.',
          tags: ['Customers', 'Accounts', 'Transactions', 'Merchants', 'Devices'],
        },
        cq: {
          title: 'C. Competency Questions (CQs)',
          p1: 'Financial queries the agent must resolve to prevent fraud.',
          questions: [
            { id: 'CQ1', text: `"Is a $2500 transaction from a new device in a different country for customer X anomalous compared to their history?"` },
            { id: 'CQ2', text: `"Are the rapid, small transactions from multiple online merchants for account Y indicative of card testing fraud?"` },
            { id: 'CQ3', text: `"Does the login from a new IP address followed by a large wire transfer request signify an account takeover?"` },
          ],
        },
      },
      ko: {
        title: '1단계: 금융 도메인 및 목적 정의',
        description: '실시간 거래 모니터링 및 이상 탐지에 초점을 맞춘 사기 탐지 에이전트의 목표를 정의합니다.',
        objective: {
          title: 'A. 핵심 목표',
          p1: '핵심 목표는 높은 정확도로 사기성 거래를 실시간으로 식별하고 차단하는 것입니다.',
          list: ['비정상적인 거래 패턴 탐지.', '계정 탈취 시도 식별.', '오탐지율 감소.'],
        },
        boundary: {
          title: 'B. 도메인 경계',
          p1: '거래 지식 그래프의 핵심 금융 엔티티를 정의합니다.',
          tags: ['고객', '계좌', '거래', '가맹점', '기기'],
        },
        cq: {
          title: 'C. 역량 질문 (CQs)',
          p1: '에이전트가 사기를 방지하기 위해 해결해야 하는 금융 관련 질문입니다.',
          questions: [
            { id: 'CQ1', text: `"고객 X의 이전 기록과 비교할 때, 다른 국가의 새 기기에서 발생한 $2500 거래는 비정상적인가?"` },
            { id: 'CQ2', text: `"계좌 Y에서 여러 온라인 가맹점을 통해 빠르게 발생하는 소액 거래들이 카드 테스팅 사기의 징후인가?"` },
            { id: 'CQ3', text: `"새로운 IP 주소에서의 로그인 직후 대규모 송금 요청은 계정 탈취를 의미하는가?"` },
          ],
        },
      },
    },
    step2: {
        en: {
          title: 'Step 2: Generate Transactional Data',
          description: 'Generate synthetic financial data, including transaction logs, customer profiles, and device information.',
          button: 'Generate',
          generating: 'Generating...',
          recordsLabel: 'Number of Records',
          cards: {
            structured: 'D. Structured Data (Transaction Logs)',
            unstructured: 'E. Unstructured Data (Customer Support Notes)',
            relational: 'F. Relational Data (Account-Device Links)',
            feedback: 'G. Feedback Data (Analyst Labels)',
          }
        },
        ko: {
          title: '2단계: 거래 데이터 생성',
          description: '거래 로그, 고객 프로필, 기기 정보를 포함한 합성 금융 데이터를 생성합니다.',
          button: '생성',
          generating: '생성 중...',
          recordsLabel: '레코드 수',
          cards: {
            structured: 'D. 정형 데이터 (거래 로그)',
            unstructured: 'E. 비정형 데이터 (고객 지원 노트)',
            relational: 'F. 관계형 데이터 (계정-기기 연결)',
            feedback: 'G. 피드백 데이터 (분석가 레이블)',
          }
        }
    },
     step3: {
      en: {
        title: 'Step 3: Financial Ontology Modeling',
        description: 'Define the "blueprint" for the Transaction Knowledge Graph to uncover complex fraud patterns.',
        class: {
          title: 'H. Class & Property Definition',
          p1: 'Defining core financial concepts (Classes) and their characteristics (Properties).',
          examples: [
            { name: 'Class: Transaction', props: ['Property: amount', 'Property: location', 'Property: mcc_code'] },
            { name: 'Class: Account', props: ['Property: balance', 'Property: created_date'] },
            { name: 'Class: Device', props: ['Property: device_id', 'Property: ip_address'] },
          ]
        },
        relation: {
          title: 'I. Relation & Hierarchy Definition',
          p1: 'Defining connections between financial entities to trace fund flows.',
          examples: [
            '<code class="bg-gray-900 text-cyan-300 px-2 py-1 rounded">initiated_by</code> (Transaction → Account)',
            '<code class="bg-gray-900 text-cyan-300 px-2 py-1 rounded">uses_device</code> (Transaction → Device)',
          ],
        },
        axiom: {
          title: 'J. Logical Axioms & Constraints',
          p1: 'Defining financial rules (red flags) to enable fraud detection.',
          axiom_comment: '// Example Axiom (Red Flag Rule)',
          axiom_rule: "IF transaction.amount > account.avg_txn_amount * 5 AND transaction.location is_foreign\nTHEN transaction has_risk_level 'High'",
          constraint_comment: '// Example Constraint',
          constraint_rule: 'CONSTRAINT: A transaction must originate from exactly one Account.',
        }
      },
      ko: {
        title: '3단계: 금융 온톨로지 모델링',
        description: '복잡한 사기 패턴을 발견하기 위해 거래 지식 그래프의 "청사진"을 정의합니다.',
        class: {
          title: 'H. 클래스 및 속성 정의',
          p1: '핵심 금융 개념(클래스)과 그 특성(속성)을 정의합니다.',
          examples: [
            { name: '클래스: 거래', props: ['속성: 금액', '속성: 위치', '속성: MCC 코드'] },
            { name: '클래스: 계좌', props: ['속성: 잔액', '속성: 생성일'] },
            { name: '클래스: 기기', props: ['속성: 기기 ID', '속성: IP 주소'] },
          ]
        },
        relation: {
          title: 'I. 관계 및 계층 정의',
          p1: '자금 흐름을 추적하기 위해 금융 개체 간의 연결을 정의합니다.',
          examples: [
            '<code class="bg-gray-900 text-cyan-300 px-2 py-1 rounded">initiated_by</code> (거래 → 계좌)',
            '<code class="bg-gray-900 text-cyan-300 px-2 py-1 rounded">uses_device</code> (거래 → 기기)',
          ]
        },
        axiom: {
          title: 'J. 논리적 공리 및 제약',
          p1: '사기 탐지를 가능하게 하는 금융 규칙(위험 신호)을 정의합니다.',
          axiom_comment: '// 예시 공리 (위험 신호 규칙)',
          axiom_rule: "IF 거래.금액 > 계좌.평균거래금액 * 5 AND 거래.위치 is 해외\nTHEN 해당 거래는 '고위험' 등급",
          constraint_comment: '// 예시 제약 조건',
          constraint_rule: '제약: 거래는 반드시 하나의 계좌에서 시작되어야 함.',
        }
      }
    },
    step4: {
        en: {
          title: 'Step 4: Agent Simulation',
          description: 'The AI agent monitors transactions in real-time, using the KG to assess risk and flag suspicious activity.',
          input: {
            title: 'Agent Task Input',
            p1: 'Provide a transaction scenario for the agent to analyze.',
            placeholder: 'Enter a transaction scenario...',
            button: 'Run Simulation',
            loading_button: 'Assessing...',
            error_empty: 'Prompt cannot be empty.',
          },
          log: {
            title: 'Simulation Log',
            placeholder: 'Fraud assessment logs will appear here...',
          },
          prompt: "A transaction of $2500 occurred in a different country for account 12345. Is this likely fraudulent?"
        },
        ko: {
          title: '4단계: 에이전트 시뮬레이션',
          description: 'AI 에이전트는 실시간으로 거래를 모니터링하고, 지식 그래프를 사용하여 위험을 평가하고 의심스러운 활동을 표시합니다.',
          input: {
            title: '에이전트 작업 입력',
            p1: '에이전트가 분석할 거래 시나리오를 제공하세요.',
            placeholder: '거래 시나리오를 입력하세요...',
            button: '시뮬레이션 실행',
            loading_button: '평가 중...',
            error_empty: '프롬프트는 비워둘 수 없습니다.',
          },
          log: {
            title: '시뮬레이션 로그',
            placeholder: '사기 평가 로그가 여기에 표시됩니다...',
          },
          prompt: "계좌 12345에서 다른 국가에서 $2500의 거래가 발생했습니다. 이것이 사기일 가능성이 있나요?"
        }
    }
  },
  smart_factory: {
     app: {
      header: {
        en: 'Smart Factory AI Agent VDS',
        ko: '스마트 팩토리 AI 에이전트 VDS',
      },
    },
    sidebar: {
      en: {
        title: 'VDS Development Plan',
        navItems: {
          step1: '1. Domain & Intent',
          step2: '2. Data Generation',
          step3: '3. Ontology Modeling',
          step4: '4. Agent Simulation',
        },
      },
      ko: {
        title: 'VDS 개발 계획',
        navItems: {
          step1: '1. 도메인 및 목적 정의',
          step2: '2. 데이터 생성',
          step3: '3. 온톨로지 모델링',
          step4: '4. 에이전트 시뮬레이션',
        },
      },
    },
     step1: {
      en: {
        title: 'Step 1: Smart Factory Domain & Intent',
        description: 'Define the goals for a predictive maintenance agent, focusing on machine health monitoring and operational efficiency.',
        objective: {
          title: 'A. Core Objective',
          p1: 'The primary goal is to predict machine failures before they occur to minimize unplanned downtime.',
          list: ['Predict remaining useful life (RUL) of components.', 'Identify root causes of production anomalies.', 'Optimize maintenance schedules.'],
        },
        boundary: {
          title: 'B. Domain Boundary',
          p1: 'Defining core factory entities for the digital twin knowledge graph.',
          tags: ['Machines', 'Sensors', 'Production Lines', 'Maintenance Logs', 'Work Orders'],
        },
        cq: {
          title: 'C. Competency Questions (CQs)',
          p1: 'Operational questions the agent must answer to improve factory output.',
          questions: [
            { id: 'CQ1', text: `"Which CNC machine is most likely to fail in the next 72 hours based on its vibration and temperature sensor data?"` },
            { id: 'CQ2', text: `"What is the root cause of the quality degradation in production line 3?"` },
            { id: 'CQ3', text: `"What is the optimal time to schedule maintenance for the robotic arms on the assembly line?"` },
          ],
        },
      },
      ko: {
        title: '1단계: 스마트 팩토리 도메인 및 목적 정의',
        description: '기계 건전성 모니터링 및 운영 효율성에 초점을 맞춘 예측 정비 에이전트의 목표를 정의합니다.',
        objective: {
          title: 'A. 핵심 목표',
          p1: '핵심 목표는 비계획적인 다운타임을 최소화하기 위해 기계 고장이 발생하기 전에 예측하는 것입니다.',
          list: ['부품의 잔여 유효 수명(RUL) 예측.', '생산 이상 현상의 근본 원인 식별.', '유지보수 일정 최적화.'],
        },
        boundary: {
          title: 'B. 도메인 경계',
          p1: '디지털 트윈 지식 그래프의 핵심 공장 엔티티를 정의합니다.',
          tags: ['기계', '센서', '생산 라인', '유지보수 로그', '작업 주문'],
        },
        cq: {
          title: 'C. 역량 질문 (CQs)',
          p1: '공장 생산량을 개선하기 위해 에이전트가 답변해야 하는 운영 관련 질문입니다.',
          questions: [
            { id: 'CQ1', text: `"진동 및 온도 센서 데이터를 기반으로 다음 72시간 내에 고장 날 가능성이 가장 높은 CNC 기계는 무엇인가?"` },
            { id: 'CQ2', text: `"생산 라인 3의 품질 저하의 근본 원인은 무엇인가?"` },
            { id: 'CQ3', text: `"조립 라인의 로봇 팔에 대한 유지보수를 예약하기에 가장 최적의 시간은 언제인가?"` },
          ],
        },
      },
    },
    step2: {
        en: {
          title: 'Step 2: Generate Sensor & Log Data',
          description: 'Generate synthetic factory data, including machine sensor readings, maintenance logs, and production schedules.',
          button: 'Generate',
          generating: 'Generating...',
          recordsLabel: 'Number of Records',
          cards: {
            structured: 'D. Structured Data (Sensor Readings)',
            unstructured: 'E. Unstructured Data (Maintenance Notes)',
            relational: 'F. Relational Data (Machine-Component Links)',
            feedback: 'G. Feedback Data (Engineer Validations)',
          }
        },
        ko: {
          title: '2단계: 센서 및 로그 데이터 생성',
          description: '기계 센서 판독값, 유지보수 로그, 생산 일정을 포함한 합성 공장 데이터를 생성합니다.',
          button: '생성',
          generating: '생성 중...',
          recordsLabel: '레코드 수',
          cards: {
            structured: 'D. 정형 데이터 (센서 판독값)',
            unstructured: 'E. 비정형 데이터 (유지보수 노트)',
            relational: 'F. 관계형 데이터 (기계-부품 연결)',
            feedback: 'G. 피드백 데이터 (엔지니어 검증)',
          }
        }
    },
     step3: {
      en: {
        title: 'Step 3: Factory Digital Twin Ontology',
        description: 'Define the "blueprint" for the Factory Digital Twin to model complex machine and process interactions.',
        class: {
          title: 'H. Class & Property Definition',
          p1: 'Defining core factory concepts (Classes) and their characteristics (Properties).',
          examples: [
            { name: 'Class: Machine', props: ['Property: status', 'Property: location'] },
            { name: 'Class: Sensor', props: ['Property: type', 'Property: reading_value'] },
            { name: 'Class: FailureMode', props: ['Property: description', 'Property: severity'] },
          ]
        },
        relation: {
          title: 'I. Relation & Hierarchy Definition',
          p1: 'Defining connections between factory assets and processes.',
          examples: [
            '<code class="bg-gray-900 text-cyan-300 px-2 py-1 rounded">has_component</code> (Machine → Machine)',
            '<code class="bg-gray-900 text-cyan-300 px-2 py-1 rounded">monitors</code> (Sensor → Machine)',
          ],
        },
        axiom: {
          title: 'J. Logical Axioms & Constraints',
          p1: 'Defining operational rules for predictive maintenance.',
          axiom_comment: '// Example Axiom (Failure Prediction)',
          axiom_rule: "IF sensor.vibration > threshold_X AND sensor.temperature > threshold_Y\nTHEN machine has_status 'FailureImminent'",
          constraint_comment: '// Example Constraint',
          constraint_rule: 'CONSTRAINT: A Sensor must be attached to exactly one Machine.',
        }
      },
      ko: {
        title: '3단계: 공장 디지털 트윈 온톨로지',
        description: '복잡한 기계 및 공정 상호 작용을 모델링하기 위해 공장 디지털 트윈의 "청사진"을 정의합니다.',
        class: {
          title: 'H. 클래스 및 속성 정의',
          p1: '핵심 공장 개념(클래스)과 그 특성(속성)을 정의합니다.',
          examples: [
            { name: '클래스: 기계', props: ['속성: 상태', '속성: 위치'] },
            { name: '클래스: 센서', props: ['속성: 유형', '속성: 판독값'] },
            { name: '클래스: 고장 모드', props: ['속성: 설명', '속성: 심각도'] },
          ]
        },
        relation: {
          title: 'I. 관계 및 계층 정의',
          p1: '공장 자산과 공정 간의 연결을 정의합니다.',
          examples: [
            '<code class="bg-gray-900 text-cyan-300 px-2 py-1 rounded">has_component</code> (기계 → 기계)',
            '<code class="bg-gray-900 text-cyan-300 px-2 py-1 rounded">monitors</code> (센서 → 기계)',
          ]
        },
        axiom: {
          title: 'J. 논리적 공리 및 제약',
          p1: '예측 정비를 위한 운영 규칙을 정의합니다.',
          axiom_comment: '// 예시 공리 (고장 예측)',
          axiom_rule: "IF 센서.진동 > 임계값_X AND 센서.온도 > 임계값_Y\nTHEN 기계 상태는 '고장 임박'",
          constraint_comment: '// 예시 제약 조건',
          constraint_rule: '제약: 센서는 반드시 하나의 기계에만 부착되어야 함.',
        }
      }
    },
    step4: {
        en: {
          title: 'Step 4: Agent Simulation',
          description: 'The AI agent monitors machine data from the KG, diagnoses faults, and recommends maintenance actions.',
          input: {
            title: 'Agent Task Input',
            p1: 'Provide a machine diagnostics scenario for the agent.',
            placeholder: 'Enter a machine diagnostics scenario...',
            button: 'Run Simulation',
            loading_button: 'Diagnosing...',
            error_empty: 'Prompt cannot be empty.',
          },
          log: {
            title: 'Simulation Log',
            placeholder: 'Machine diagnostics logs will appear here...',
          },
          prompt: "Machine M-007 is showing abnormal vibration and temperature readings. What is the root cause and recommended action?"
        },
        ko: {
          title: '4단계: 에이전트 시뮬레이션',
          description: 'AI 에이전트는 지식 그래프에서 기계 데이터를 모니터링하고 결함을 진단하며 유지보수 조치를 권장합니다.',
          input: {
            title: '에이전트 작업 입력',
            p1: '에이전트를 위한 기계 진단 시나리오를 제공하세요.',
            placeholder: '기계 진단 시나리오를 입력하세요...',
            button: '시뮬레이션 실행',
            loading_button: '진단 중...',
            error_empty: '프롬프트는 비워둘 수 없습니다.',
          },
          log: {
            title: '시뮬레이션 로그',
            placeholder: '기계 진단 로그가 여기에 표시됩니다...',
          },
          prompt: "기계 M-007에서 비정상적인 진동 및 온도 판독값이 감지되었습니다. 근본 원인과 권장 조치는 무엇입니까?"
        }
    }
  }
};
