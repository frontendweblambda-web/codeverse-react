import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useNavigate } from "react-router";
import Footer from "./auth/footer";

export default function HomePage() {
  const navigate = useNavigate();
  return (
    <main className="container mx-auto px-6 py-12 space-y-12">
      {/* Hero Section */}
      <section className="text-center space-y-4">
        <h1 className="text-4xl font-bold">Welcome to DevHub</h1>
        <p className="text-lg text-muted-foreground max-w-xl mx-auto">
          Build, deploy, and manage your applications seamlessly with our
          developer platform.
        </p>
        <div className="space-x-4">
          <Button onClick={() => navigate("/auth")} variant="default" size="lg">
            Login
          </Button>
          <Button
            onClick={() => navigate("/auth/signup")}
            variant="outline"
            size="lg"
          >
            Sign up
          </Button>
        </div>
      </section>

      {/* Features Section */}
      <section className="grid md:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Fast Deployment</CardTitle>
            <CardDescription>
              Deploy your apps in seconds, with zero configuration.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p>Focus on coding, we handle the infrastructure.</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Developer Tools</CardTitle>
            <CardDescription>
              A suite of tools for debugging, monitoring, and scaling apps.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p>Everything you need to ship production-ready apps.</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Collaboration</CardTitle>
            <CardDescription>
              Work with your team efficiently with shared environments.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p>Manage permissions, projects, and feedback easily.</p>
          </CardContent>
        </Card>
      </section>

      {/* Newsletter / Signup Section */}
      <section className="bg-accent p-8 rounded-lg text-center space-y-4">
        <h2 className="text-2xl font-bold">Join our community</h2>
        <p className="text-muted-foreground">
          Get updates, tutorials, and early access to features.
        </p>
        <div className="flex justify-center items-center gap-2 max-w-md mx-auto">
          <div className="flex-1">
            <Label htmlFor="email" className="sr-only">
              Email
            </Label>
            <Input id="email" type="email" placeholder="Your email" />
          </div>
          <Button>Subscribe</Button>
        </div>
      </section>
      <Footer />
    </main>
  );
}
