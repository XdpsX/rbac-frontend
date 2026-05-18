import { Card, CardContent, CardHeader, CardTitle } from '~/components/ui';

export default function Home() {
  return (
    <div className="bg-background text-foreground flex min-h-screen flex-col items-center justify-center p-8">
      <div className="w-full max-w-2xl space-y-8">
        <div className="text-center">
          <h1 className="text-4xl font-bold tracking-tight">
            RBAC & Security Learning App
          </h1>
          <p className="text-muted-foreground mt-2">
            A specialized environment for mastering OAuth2, OIDC, and Role-Based
            Access Control.
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Welcome to the Lab</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-muted-foreground">
              Your development environment is ready. Next steps in your learning
              path:
            </p>
            <ul className="list-inside list-disc space-y-2 text-sm">
              <li>Implement JWT Authentication with HttpOnly Cookies</li>
              <li>Setup OAuth2 flows with Social Login</li>
              <li>Design a granular RBAC Database Schema</li>
              <li>Configure MFA and Audit Logs</li>
            </ul>
          </CardContent>
        </Card>

        <div className="text-muted-foreground text-center text-xs">
          Ready to secure the world, one token at a time.
        </div>
      </div>
    </div>
  );
}
