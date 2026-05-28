<?php
declare(strict_types=1);
namespace App\AcmeDomain\Controller;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;
class BlogController extends AbstractController
{
    #[Route('/blog', name: 'blog', methods: ['GET'])]
    public function index(Request $request): Response
    {
        $page = max(1, (int) $request->query->get('page', 1));
        return $this->render('AcmeDomain/blog/index.html.twig', [
            'current_page' => $page,
        ]);
    }
    #[Route('/blog/{slug}', name: 'blog_post', methods: ['GET'])]
    public function show(string $slug): Response
    {
        return $this->render('AcmeDomain/blog/show.html.twig', [
            'slug' => $slug,
        ]);
    }
}
