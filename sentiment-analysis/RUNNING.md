# Run and deploy VADER Sentiment Analysis

1. From the project folder, run `cd hosted`, `python -m pip install -r requirements.txt uvicorn==0.40.0`, then `python -m uvicorn app:app`. Open `http://localhost:8000`.
2. Choose Positive and Negative. Their compound scores should have opposite signs. An unlisted sample ID should return HTTP 404.
3. Deploy the contents of the hosted folder as a dedicated Vercel project with the CLI. Run vercel --prod from the hosted directory.
4. Open the HTTPS production URL and repeat the same check before sharing the link.

[Current production demo](https://portfolio-vader-sentiment-analysis.vercel.app/)
