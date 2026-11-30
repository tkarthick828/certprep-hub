import React from 'react';

export default class QuizErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      hasError: false,
      errorMessage: '',
    };
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      errorMessage: error?.message || 'Unexpected rendering error during quiz.',
    };
  }

  componentDidCatch(error, errorInfo) {
    console.error('[QuizErrorBoundary]', error, errorInfo);
  }

  handleRetrySame = () => {
    this.setState({ hasError: false, errorMessage: '' });
  };

  handleSkipAndReset = () => {
    this.setState({ hasError: false, errorMessage: '' });
    if (typeof this.props.onSkipQuestion === 'function') {
      this.props.onSkipQuestion();
    }
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="max-w-2xl mx-auto my-8 p-6 rounded-2xl border border-amber-300 bg-amber-50 text-slate-900 shadow-sm">
          <div className="flex items-start gap-3">
            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-amber-200 text-amber-900 font-bold">
              !
            </span>
            <div className="space-y-2 flex-1">
              <h2 className="text-lg font-bold text-slate-900">
                We hit a snag displaying this question
              </h2>
              <p className="text-sm text-slate-700">
                Your progress in this session is safe. You can retry this question, skip to the next question, or return to the certification list.
              </p>
              {this.state.errorMessage && (
                <pre className="text-xs bg-white/80 border border-amber-200 rounded-lg p-2.5 text-amber-950 overflow-x-auto">
                  {this.state.errorMessage}
                </pre>
              )}
              <div className="pt-3 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={this.handleRetrySame}
                  className="px-4 py-2 rounded-xl text-sm font-semibold bg-emerald-700 hover:bg-emerald-800 text-white transition"
                >
                  Retry Question
                </button>
                {typeof this.props.onSkipQuestion === 'function' && (
                  <button
                    type="button"
                    onClick={this.handleSkipAndReset}
                    className="px-4 py-2 rounded-xl text-sm font-semibold bg-slate-900 hover:bg-slate-800 text-white transition"
                  >
                    Skip to Next Question
                  </button>
                )}
                {typeof this.props.onExitQuiz === 'function' && (
                  <button
                    type="button"
                    onClick={() => {
                      this.handleRetrySame();
                      this.props.onExitQuiz();
                    }}
                    className="px-4 py-2 rounded-xl text-sm font-semibold border border-slate-300 bg-white hover:bg-slate-100 text-slate-800 transition"
                  >
                    Back to Certifications
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
