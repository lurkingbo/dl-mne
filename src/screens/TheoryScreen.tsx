import { useEffect, useState } from "react";
import {
  Button,
  Card,
  Space,
  Tag,
  Typography,
} from "antd";

import { Screen } from "../components/Screen";
import { useQuestionStore } from "../stores/questionStore";

import questions from "../data/topic-1.json";

const { Title } = Typography;

export function TheoryScreen() {
  const [isStarted, setStarted] = useState<boolean>(false);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const {
    currentQuestion,
    loadQuestions,
    submitAnswer,
    correctCount,
    answeredCount,
    totalCount,
  } = useQuestionStore();

  console.log({ currentQuestion });

  const handleAnswer = () => {
    if (selectedIndex === null) {
      return;
    }

    submitAnswer(selectedIndex);
    setSelectedIndex(null);
  };

  useEffect(() => {
    loadQuestions(questions);
  }, []);

  if (!currentQuestion) {
    return <h2>✅ Completed!</h2>;
  }

  return (
    <Screen>
      <Title level={3}>Theory ({totalCount} questions)</Title>

      {isStarted ? (
        <>
          <Tag color='success' style={{ fontSize: 14 }}>
            Correct: {correctCount}
          </Tag>
          <Tag color='geekblue' style={{ fontSize: 14 }}>
            Total: {answeredCount}/{totalCount}
          </Tag>
          <Card
            title={
              <Space style={{ width: "100%" }}>
                <div>{currentQuestion.question.me}</div>
              </Space>
            }
            style={{ marginTop: 24 }}
          >
            {currentQuestion.options.map((opt, idx) => (
              <div
                key={idx}
                role='button'
                tabIndex={0}
                onClick={() => setSelectedIndex(idx)}
                onKeyDown={(e) => e.key === "Enter" && setSelectedIndex(idx)}
                style={{
                  padding: 12,
                  marginBottom: 10,
                  borderRadius: 6,
                  border:
                    selectedIndex === idx
                      ? "1px solid #1677ff"
                      : "1px solid #444",
                  background:
                    selectedIndex === idx
                      ? "rgba(22,119,255,0.15)"
                      : "transparent",
                  cursor: "pointer",
                  userSelect: "none",
                }}
              >
                {opt.me}
              </div>
            ))}

            <Button
              type='primary'
              disabled={selectedIndex === null}
              onClick={handleAnswer}
            >
              Answer
            </Button>
          </Card>
        </>
      ) : (
        <Button onClick={() => setStarted(true)}>Start</Button>
      )}
    </Screen>
  );
}
