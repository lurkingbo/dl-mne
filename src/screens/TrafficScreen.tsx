import { useEffect, useState } from "react";
import { Button, Card, Flex, Image, Space, Tag, Typography } from "antd";

import { Screen } from "../components/Screen";
import { useQuestionStore } from "../stores/questionStore";

import questions from "../data/topic-2.json";
import type { Lang } from "../stores/langStore";
import { useLangStore } from "../stores/langStore";

const { Title } = Typography;

export function TrafficScreen() {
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

  const lang = useLangStore.getState().lang;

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
      <Title level={3}>Traffic Rules ({totalCount} questions)</Title>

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
                <Flex vertical>
                  <div>{currentQuestion.question[lang as Lang]}</div>
                  <Image src={`/${currentQuestion.id}.jpg`} width={100} />
                </Flex>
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
                {opt[lang as Lang]}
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
