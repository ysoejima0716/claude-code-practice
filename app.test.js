beforeEach(() => {
  document.body.innerHTML = `
    <button id="hello">クリックしてね</button>
    <button id="feedback">フィードバック</button>
  `;
  jest.resetModules();
  require('./app.js');
});

describe('hello button', () => {
  test('exists in the DOM', () => {
    expect(document.getElementById('hello')).not.toBeNull();
  });

  test('shows Hello! alert when clicked', () => {
    window.alert = jest.fn();
    document.getElementById('hello').click();
    expect(window.alert).toHaveBeenCalledWith('Hello!');
  });
});

describe('feedback button', () => {
  test('exists in the DOM', () => {
    expect(document.getElementById('feedback')).not.toBeNull();
  });

  test('shows thank-you alert when user submits feedback', () => {
    window.prompt = jest.fn().mockReturnValue('Great app!');
    window.alert = jest.fn();
    document.getElementById('feedback').click();
    expect(window.prompt).toHaveBeenCalledWith('フィードバックをどうぞ');
    expect(window.alert).toHaveBeenCalledWith('フィードバックありがとうございます！');
  });

  test('shows no alert when user cancels the prompt', () => {
    window.prompt = jest.fn().mockReturnValue(null);
    window.alert = jest.fn();
    document.getElementById('feedback').click();
    expect(window.alert).not.toHaveBeenCalled();
  });

  test('shows no alert when user submits empty feedback', () => {
    window.prompt = jest.fn().mockReturnValue('');
    window.alert = jest.fn();
    document.getElementById('feedback').click();
    expect(window.alert).not.toHaveBeenCalled();
  });
});
