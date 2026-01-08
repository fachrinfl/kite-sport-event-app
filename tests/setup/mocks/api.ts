

export const mockApiResponse = <T>(data: T, status = 200) => ({
  data,
  status,
  statusText: status === 200 ? 'OK' : 'Error',
  headers: {},
  config: {},
});

export const mockApiError = (message: string, status = 500) => ({
  response: {
    data: { message },
    status,
    statusText: 'Error',
    headers: {},
  },
  message,
  isAxiosError: true,
});
